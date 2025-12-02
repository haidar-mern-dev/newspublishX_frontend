import { EventSourcePolyfill } from 'event-source-polyfill';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';
import { getAuthToken } from '../utils/storiesMediaUtils/storiesUtils';

const BaseUrl = import.meta.env.VITE_API_URL;

/**
 * Custom hook for AI text generation with SSE streaming responses
 * @param {Object} options - Configuration options
 * @param {string} options.endpoint - API endpoint path
 * @param {Object} options.additionalParams - Additional query parameters to include
 * @returns {Object} - Hook controls and state
 */
export const useAITextGeneration = ({ endpoint, additionalParams = {} }) => {
  const [prompt, setPrompt] = useState('');
  const [currentResponse, setCurrentResponse] = useState('');
  const [responseHistory, setResponseHistory] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStreamId, setCurrentStreamId] = useState(null);
  const [isNewChat, setIsNewChat] = useState(true); // Track if this is a new chat
  const [lastSentPrompt, setLastSentPrompt] = useState('');
  const eventSourceRef = useRef(null);
  const latestResponseRef = useRef('');

  // Clean up event source on unmount
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, []);

  /**
   * Start a new chat conversation (clears history and sets start_over to true)
   */
  const startNewChat = () => {
    // Close existing connection if any
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    // Clear all chat data
    setResponseHistory([]);
    setCurrentResponse('');
    setPrompt('');
    setIsGenerating(false);
    setIsNewChat(true);
    latestResponseRef.current = '';
  };

  const generateAIResponse = () => {
    // Close existing connection if any
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    const finalPrompt = prompt;

    setIsGenerating(true);
    setCurrentResponse('');
    // Reset the latest response ref at the start of generation
    latestResponseRef.current = '';
    const streamId = Date.now().toString();
    setCurrentStreamId(streamId);

    setLastSentPrompt(finalPrompt); // Track the last sent prompt

    const token = getAuthToken();
    if (!token) {
      toast.error('Authentication token is missing');
      setIsGenerating(false);
      return;
    }
    
    const queryParams = new URLSearchParams({
      prompt: finalPrompt,
      is_live: true,
      start_over: isNewChat, // Only true for new chats
      token: token,
      ...additionalParams, // Include additional parameters like channel_id
    });

    // After first message in a chat, subsequent messages should not start over
    if (isNewChat) {
      setIsNewChat(false);
    }

    const eventStreamUrl = `${BaseUrl}${endpoint}?${queryParams.toString()}`;

    try {
      eventSourceRef.current = new EventSourcePolyfill(eventStreamUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: false,
        heartbeatTimeout: 30000,
      });

      eventSourceRef.current.onmessage = (event) => {
        const newData = event.data ? event.data : '';
        setCurrentResponse((prev) => {
          const updated = prev + newData;
          latestResponseRef.current = updated;
          return updated;
        });
      };

      eventSourceRef.current.onerror = (error) => {
        console.error('Error in event stream:', error);
        if (!eventSourceRef.current || !isGenerating) {
          return;
        }

        setIsGenerating(false);
        if (eventSourceRef.current.readyState === 2) {
          // SSE connection closed normally
        } else {
          if (!latestResponseRef.current.trim()) {
            toast.error('Error generating AI response');
          }
        }

        if (latestResponseRef.current.trim()) {
          setResponseHistory((prevHistory) => [
            ...prevHistory,
            { 
              id: streamId, 
              prompt: finalPrompt,
              text: latestResponseRef.current.trim() 
            },
          ]);
        }

        const source = eventSourceRef.current;
        eventSourceRef.current = null;

        if (source) {
          source.close();
        }

        setCurrentResponse('');
      };

      eventSourceRef.current.addEventListener('stop', () => {
        // Received stop event from server
        
        // Give a small delay to ensure all messages have been processed
        setTimeout(() => {
          setIsGenerating(false);
          
          const finalResponse = latestResponseRef.current.trim();
          
          if (finalResponse) {
            const newResponse = { 
              id: streamId, 
              prompt: finalPrompt,
              text: finalResponse 
            };
            setResponseHistory((prevHistory) => [
              ...prevHistory,
              newResponse,
            ]);
          }

          if (eventSourceRef.current) {
            const source = eventSourceRef.current;
            eventSourceRef.current = null;
            source.close();
          }

          setCurrentResponse('');
          setPrompt('');
        }, 100);
      });
    } catch (error) {
      console.error('Failed to initialize EventSource:', error);
      setIsGenerating(false);
      toast.error('Failed to connect to AI service');
    }
  };

  /**
   * Stop the current AI generation process
   */
  const stopGenerating = () => {
    if (eventSourceRef.current && isGenerating) {
      setIsGenerating(false);

      if (currentResponse.trim()) {
        const newResponse = { 
          id: currentStreamId, 
          prompt: prompt,
          text: currentResponse.trim() + ' [stopped]',
          stopped: true
        };
        
        setResponseHistory((prevHistory) => [
          ...prevHistory,
          newResponse
        ]);
        
        setCurrentResponse('');
        setPrompt('');
      }

      const source = eventSourceRef.current;
      eventSourceRef.current = null;

      if (source) {
        source.close();
      }
    }
  };

  return {
    // State
    prompt,
    currentResponse,
    responseHistory,
    isGenerating,
    isNewChat,
    lastSentPrompt,
    
    // Setters
    setPrompt,
    setResponseHistory,
    
    // Actions
    generateAIResponse,
    stopGenerating,
    startNewChat,
  };
};