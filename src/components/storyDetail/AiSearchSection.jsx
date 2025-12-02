import { Typography, Box } from '@mui/material';
import Menu from '@mui/material/Menu';
import {
  CircleStop,
  Copy,
  Expand,
  ListPlus,
  Minimize,
  Settings2,
  Plus,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState, useRef } from 'react';
import { toast } from 'sonner';
import { endPoints } from '../../api/endpoints';
import { getApiCallSafe } from '../../api/methods';
import { useAITextGeneration } from '../../hooks/useAITextGeneration';
import { useHTMLSanitizer } from '../../hooks/useHTMLSanitizer';
import palette from '../../theme/palette';
import Images from '../../utils/images';
import {
  CustomButton,
  CustomIconButton,
  CustomImage,
  CustomInput,
} from '../ui';
import AiSettingsAccordian from './AiSettingsAccordian';

const AiSearchSection = ({ onInsertSuggestion, publicationId, story_id }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const chatContainerRef = useRef(null);

  const [actionButtonData, setActionButtonData] = useState(null);
  const { renderSafeHTML } = useHTMLSanitizer();
  const shouldAutoGenerateRef = useRef(false);

  const {
    prompt,
    setPrompt,
    currentResponse,
    responseHistory,
    isGenerating,
    isNewChat,
    lastSentPrompt,
    generateAIResponse,
    stopGenerating,
    startNewChat,
  } = useAITextGeneration({
    endpoint: endPoints.stories.storiesTextAI,
    additionalParams: publicationId ? { 
      channel_id: publicationId,
    } : {},
  });

  // Debug log to verify publicationId is being passed
  useEffect(() => {
    if (publicationId) {
      console.log('AiSearchSection: publicationId received:', publicationId);
    }
  }, [publicationId]);

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // Auto-scroll effect when responses update
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [responseHistory, currentResponse]);

  // Auto-generate when prompt is set from action button
  useEffect(() => {
    if (shouldAutoGenerateRef.current && prompt) {
      shouldAutoGenerateRef.current = false;
      generateAIResponse();
    }
  }, [prompt, generateAIResponse]);

  // Handle new chat with confirmation if there's existing content
  const handleNewChat = () => {
    if (responseHistory.length > 0 || currentResponse) {
      if (window.confirm('This will clear the current conversation. Are you sure?')) {
        startNewChat();
        toast.success('New chat started');
      }
    } else {
      startNewChat();
      toast.success('New chat started');
    }
  };

  const fetchAiActionButton = async () => {
    const response = await getApiCallSafe(endPoints.stories.aiActionButton, { story_id: story_id })
    if (response?.success) {
      setActionButtonData(response.data);
    } else {
      toast.error('Failed to fetch AI action button data');
    }
  }

  useEffect(() => {
    fetchAiActionButton();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [story_id])

  // Render response content with HTML support
  const renderResponseContent = (text) => {
    const content = renderSafeHTML(text);
    if (!content) return null;

    return content.map((item) => {
      if (item?.type === 'html') {
        return (
          <Box
            key={item.key}
            sx={{
              my: 1,
              p: 2,
              border: '1px solid',
              borderColor: palette.neutral[200],
              borderRadius: '4px',
              backgroundColor: palette.neutral[50],
              // Styling for common HTML elements
              '& h1, & h2, & h3, & h4, & h5, & h6': {
                margin: '0.5em 0',
                fontWeight: 'bold',
              },
              '& p': { margin: '0.5em 0' },
              '& ul, & ol': { paddingLeft: '1.5em', margin: '0.5em 0' },
              '& li': { margin: '0.2em 0' },
              '& code': {
                backgroundColor: palette.neutral[100],
                padding: '0.2em 0.4em',
                borderRadius: '3px',
                fontFamily: 'monospace',
              },
              '& pre': {
                backgroundColor: palette.neutral[100],
                padding: '1em',
                borderRadius: '4px',
                overflow: 'auto',
                fontFamily: 'monospace',
              },
              '& blockquote': {
                borderLeft: '3px solid',
                borderColor: palette.primary.main,
                paddingLeft: '1em',
                margin: '1em 0',
                fontStyle: 'italic',
              },
              '& table': { borderCollapse: 'collapse', width: '100%' },
              '& th, & td': {
                border: '1px solid',
                borderColor: palette.neutral[300],
                padding: '0.5em',
                textAlign: 'left',
              },
              '& th': {
                backgroundColor: palette.neutral[100],
                fontWeight: 'bold',
              },
            }}
            dangerouslySetInnerHTML={{ __html: item.content }}
          />
        );
      } else if (item?.type === 'text') {
        return <span key={item.key}>{item.content}</span>;
      }
      return item;
    });
  };

  const handleActionButton = async ({ id, title, prompt }) => {
    console.log(`Action Button Clicked: ${id}, Title: ${title}, Prompt: ${prompt}`);
    
    const editorManager = window.editorManager;
    
    if (!editorManager || !editorManager.editor) {
      toast.error('Editor is not available');
      return;
    }
    try {
      const editorData = await editorManager.editor.save();
      
      // all paragraph text from blocks
      const paragraphTexts = editorData.blocks
        .filter(block => block.type === 'paragraph')
        .map(block => block.data.text)
        .filter(text => text && text.trim() !== '');
      
      const customEditorData = paragraphTexts.join(' ');
    
      const formattedPrompt = `${prompt}: ${customEditorData}`;
      
      console.log('Formatted Prompt:', formattedPrompt);
      
      shouldAutoGenerateRef.current = true;
      
      setPrompt(formattedPrompt);
      
    } catch (error) {
      console.error('Error getting editor data:', error);
      toast.error('Failed to get editor content');
    }
  }

  return (
    <>
      <Box
        sx={{
          maxWidth: '1200px',
          margin: '0 auto 20px',
        }}
      >
        <Box
          className="card-bg"
          mb={3}
          borderRadius="4px"
          sx={{
            padding: '0px',
          }}
        >
          <Box className="">
            {/* Chat Header with New Chat Button */}
            {!isNewChat && (responseHistory.length > 0 || currentResponse) && (
              <Box
                sx={{
                  padding: '10px 24px',
                  borderBottom: '1px solid',
                  borderColor: palette.neutral[200],
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="subtitle2" color={palette.neutral[600]}>
                  Current Conversation
                </Typography>
                <CustomButton
                  variant="outlined"
                  color="primary"
                  size="small"
                  startIcon={<Plus size={16} />}
                  onClick={handleNewChat}
                  disabled={isGenerating}
                >
                  New Chat
                </CustomButton>
              </Box>
            )}

            <Box
              ref={chatContainerRef}
              sx={{
                maxHeight: expanded ? '500px' : '0px',
                overflow: 'auto',
                transition: 'max-height 0.2s ease-in-out',
              }}
              className="ai-list-chat"
            >
              {/* Show welcome message for new chats */}
              {isNewChat && responseHistory.length === 0 && !currentResponse && (
                <Box
                  sx={{
                    padding: '40px 24px',
                    textAlign: 'center',
                    color: palette.neutral[500],
                  }}
                >
                  <Typography variant="h6" gutterBottom>
                    🤖 AI Assistant
                  </Typography>
                  <Typography variant="body2">
                    Ask me anything or request content generation!
                  </Typography>
                </Box>
              )}

              {/* Display completed responses from history */}
              {responseHistory.map((response, idx) => (
                <Box key={response.id || idx}>
                  {/* User Message */}
                  <Box className="ai-list-row" sx={{ backgroundColor: palette.neutral[50] }}>
                    <CustomImage src={Images.user} className="ai-profile-img" />
                    <Typography
                      variant="body2"
                      color={palette.neutral[900]}
                      sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                    >
                      {response.prompt}
                    </Typography>
                  </Box>
                  {/* AI Response */}
                  <Box className="ai-list-row">
                    <CustomImage src={Images.gpt} className="ai-profile-img" />
                    <Typography
                      variant="body2"
                      color={palette.neutral[900]}
                      sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                    >
                      {renderResponseContent(response.text)}
                    </Typography>
                    <Box className="action-buttons">
                      <CustomIconButton
                        variant="text"
                        color="primary"
                        size="small"
                        className="copy-btn"
                        onClick={() => {
                          navigator.clipboard.writeText(response.text);
                          toast.success('Copied to clipboard');
                        }}
                      >
                        <Copy size={16} />
                      </CustomIconButton>
                    </Box>
                  </Box>
                </Box>
              ))}

              {/* Display current streaming response */}
              {isGenerating && (
                <Box>
                  {/* User Message */}
                  <Box className="ai-list-row" sx={{ backgroundColor: palette.neutral[50] }}>
                    <CustomImage src={Images.user} className="ai-profile-img" />
                    <Typography
                      variant="body2"
                      color={palette.neutral[900]}
                      sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                    >
                      {lastSentPrompt}
                    </Typography>
                  </Box>
                  {/* AI Response */}
                  <Box className="ai-list-row streaming">
                    <CustomImage src={Images.gpt} className="ai-profile-img" />
                    <Typography
                      variant="body2"
                      color={palette.neutral[900]}
                      sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}
                    >
                      {renderResponseContent(currentResponse) || 'Thinking...'}
                    </Typography>
                  </Box>
                </Box>
              )}
            </Box>

            {responseHistory?.length > 0 && !isGenerating && (
              <Box
                sx={{
                  borderTop: '1px solid',
                  borderColor: palette.neutral[200],
                  padding: '10px 24px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  marginTop: '10px',
                }}
              >
                {(responseHistory.length > 0 || currentResponse) && (
                  <Box>
                    <CustomButton
                      variant="text"
                      color="primary"
                      size="small"
                      startIcon={<ListPlus size={16} />}
                      onClick={() => {
                        console.log(isGenerating
                          ? currentResponse
                          : responseHistory[responseHistory.length - 1]?.text, "oooooooooooooooooooooooo");
                        
                        onInsertSuggestion?.(
                          'article',
                          isGenerating
                            ? currentResponse
                            : responseHistory[responseHistory.length - 1]?.text
                        )
                      }
                       
                      }
                    >
                      Add to Article
                    </CustomButton>
                    <CustomButton
                      variant="text"
                      color="primary"
                      size="small"
                      onClick={() =>
                        onInsertSuggestion?.(
                          'headline',
                          `Suggested Headline: ${isGenerating
                            ? currentResponse
                            : responseHistory[responseHistory.length - 1]
                              ?.text
                          }`
                        )
                      }
                    >
                      Add to Headline
                    </CustomButton>
                  </Box>
                )}

                {isGenerating && (
                  <Box>
                    <CustomButton
                      variant="text"
                      color="secondary"
                      size="small"
                      startIcon={
                        <CircleStop size={16} color={palette.error[500]} />
                      }
                      onClick={stopGenerating}
                      sx={{
                        color: palette.neutral[600],
                      }}
                    >
                      Stop Generating
                    </CustomButton>
                  </Box>
                )}

                <Box>
                  <CustomButton
                    variant="text"
                    color="secondary"
                    size="small"
                    startIcon={
                      expanded ? <Minimize size={16} /> : <Expand size={16} />
                    }
                    onClick={() => setExpanded(!expanded)}
                    sx={{
                      color: palette.neutral[600],
                    }}
                  >
                    {expanded ? 'collapse' : 'expand'}
                  </CustomButton>
                </Box>
              </Box>
            )}
          </Box>
        </Box>

        <Box mb={1} className="ai-search-box">
          <CustomInput
            label=""
            id="inputName"
            size="large"
            placeholder={
              isNewChat
                ? "Start a new conversation! Ask Your topic or ideas here, create compelling news content with AI..."
                : "Continue the conversation..."
            }
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && prompt.trim()) {
                e.preventDefault();
                generateAIResponse();
              }
            }}
            disabled={isGenerating}
          />
          <Box className="ai-search-btn">
            <Box>
              <CustomIconButton
                size="large"
                color="secondary"
                aria-controls={open ? 'ai-bar-dropdown' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                sx={open ? { background: '#7676FB', color: '#fff' } : {}}
                onClick={handleClick}
              >
                <Settings2 size={18} />
              </CustomIconButton>

              <Menu
                id="ai-bar-dropdown"
                aria-labelledby=""
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                className="ai-settings-dropdown"
              >
                <Box>
                  <AiSettingsAccordian
                    actionDropDown={actionButtonData?.prompt_customizations ?
                      actionButtonData?.prompt_customizations : []}
                  />
                </Box>
              </Menu>
            </Box>

            <CustomIconButton
              size="large"
              onClick={generateAIResponse}
              disabled={!prompt || isGenerating}
            >
              <CustomImage src={Images.sendImage} />
            </CustomIconButton>
          </Box>
        </Box>

        <Box className="ai-search-links">
          {actionButtonData?.ai_assistant_actions?.map(({ id, title, prompt }) => (
            <CustomButton
              key={id}
              variant="text"
              color="primary"
              size="small"
              onClick={() => handleActionButton({ id, title, prompt })}
            >
              {title}
            </CustomButton>
          ))}
        </Box>
      </Box>
    </>
  );
};

AiSearchSection.propTypes = {
  onInsertSuggestion: PropTypes.func.isRequired,
  publicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  story_id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};

export default AiSearchSection;
