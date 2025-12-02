/**
 * CustomEditor Component
 *
 * A React component that provides a rich text editor interface with dual-mode support:
 *

 * SERVER/PRODUCTION MODE:
 * - Loads the real EditorJSManager from the submodule (/editor/editorjs.umd.js)
 * - Provides full EditorJS functionality with all tools
 * - Connects to the actual API endpoints for save/load operations
 * - Supports header management with setHeaders() and getHeaders() methods
 *

 * The component automatically detects the environment and switches modes accordingly.
 * The /editor folder and its contents will be populated by submodules during server build.
 */

import {
  Box,
  Card,
  TextField,
  Typography,
} from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import useDebounceCallback from '../hooks/useDebounceCallback';

const EDITOR_SCRIPT_PATH = '/src/components/editor/editorjs.umd.js';

const CustomEditor = ({
  onSave,
  onReady,
  onDataChange,
  placeholder = 'Start writing...',
  articleId,
  publicationId,
  apiUrl = import.meta.env.VITE_EDITOR_API_URL,
  baseSource = import.meta.env.VITE_EDITOR_BASE_URL,
  headers: initialHeaders,
  holderId = 'editorjs',
  onFontSizeChange,
  fontSize,
}) => {
  const editorRef = useRef(null);
  const dataFieldRef = useRef(null);
  const [manager, setManager] = useState(null);
  const [isLocalDev, setIsLocalDev] = useState(false);
  const [editorContent, setEditorContent] = useState('');
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [currentFontSize, setCurrentFontSize] = useState(fontSize || 16);
  const [headers, setHeaders] = useState(() => {
    const currentToken = localStorage.getItem('token');
    return initialHeaders || {
      Authorization: currentToken ? `Bearer ${currentToken}` : '',
      Accept: 'application/json',
    };
  });



  // Debounced save function
  const { debouncedCallback: debouncedSave, cleanup: cleanupSave } = useDebounceCallback(
    (data) => {
      if (onSave) {
        onSave(data);
      }
    },
    400
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanupSave();
    };
  }, [cleanupSave]);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === 'token') {
        const newToken = event.newValue;
        setToken(newToken);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    setHeaders(prev => ({
      ...prev,
      Authorization: token ? `Bearer ${token}` : '',
    }));
  }, [token]);

  // Update manager headers when headers change
  useEffect(() => {
    if (manager && manager.updateHeaders) {
      manager.updateHeaders(headers);
    }
  }, [manager, headers]);


  // Check if we're in local development (no editor submodule)
  const checkEnvironment = async () => {
    try {
      const response = await fetch(EDITOR_SCRIPT_PATH, { method: 'HEAD' });
      const hasEditorFiles = response.ok;
      setIsLocalDev(!hasEditorFiles);
      return !hasEditorFiles;
    } catch (error) {
      // If fetch fails, log error and assume local development
      console.error('Error checking for EditorJS:', error);
      setIsLocalDev(true);
      return true;
    }
  };

  const createManager = (articleId) => {

    // Ensure EditorJSManager is available
    const EditorJSManager = window.EditorJSManager || window.default;

    if (!EditorJSManager) {
      console.error(
        'EditorJSManager not found. Make sure the script is loaded.'
      );
      return;
    }

    // Set the hidden input for publication id (mimic the HTML example)
    let pubInput = document.getElementById('ARTICLE_PUBLICATION_ID_HIDDEN');
    if (!pubInput) {
      pubInput = document.createElement('input');
      pubInput.type = 'hidden';
      pubInput.id = 'ARTICLE_PUBLICATION_ID_HIDDEN';
      pubInput.value = publicationId || null; 
      document.body.appendChild(pubInput);
    } else if (!pubInput.value) {
      pubInput.value = publicationId || null;
    }

    const dataFieldId = `EDITOR_DATA_${articleId || ''}`;

    const config = {
      articleId: articleId,
      apiUrl: apiUrl,
      baseSource: baseSource,
      autoSaveInterval: 0,
      footerElement: '#editor-footer',
      data_field: `#${dataFieldId}`,
      headers: headers,
      fontSizeManager: {
        editorSelector: `#${holderId}`,
        displaySelector: '#body_f_size',
        defaultFontSize: currentFontSize,
        minFontSize: 12,
        maxFontSize: 32,
        step: 2,
        className: 'fontSizeController',
      },
      editorConfig: {
        holderId: holderId,
        autofocus: true,
        i18n: window.lang_en || {
          direction: 'ltr',
          messages: { toolNames: {} },
        },
        readOnly: false,
        placeholder: placeholder,
      },
      onChange: (api) => {
        api.saver
            .save()
            .then((outputData) => {
              onDataChange?.(outputData);
            })
            .catch((error) => {
              console.log('Saving failed: ', error);
            });
      },
      onReady: (data) => {
        console.log('EditorJSManager onReady called with data:', data);
        onReady?.(data);

      },
      onFontSizeChange: (newSize) => {
        setCurrentFontSize(newSize);
        onFontSizeChange?.(newSize);
      },
      onSaveError: () => {
        alert('Failed to save!');
      },
      onSaveSuccess: (response) => {
        if (response.is_error) {
          alert(response.status);
        } else {
          alert(response.status);
        }
      },
    };


    // Destroy existing manager
    if (manager) {
      manager.destroy();
    }

    // Create new manager
    if (typeof window.editorManager === 'undefined') {
      const newManager = new EditorJSManager(config);
      setManager(newManager);
      window.editorManager = newManager;
    }
  };

  // Load the EditorJSManager script on mount
  useEffect(() => {
    const initializeEditor = async () => {
      const isLocal = await checkEnvironment();

      if (isLocal) {
        // Local development - use fallback
        console.log('Local development mode - using fallback editor');
        return;
      }

      // Server environment - load real editor
      if (!window.lang_en) {
        window.lang_en = {
          direction: 'ltr',
          messages: { toolNames: {} },
        };
      }

      // Load the EditorJSManager script if not already loaded
      if (
        !window.EditorJSManager &&
        !document.querySelector(`script[src='${EDITOR_SCRIPT_PATH}']`)
      ) {
        const script = document.createElement('script');
        script.src = EDITOR_SCRIPT_PATH;
        script.onload = () => {
          console.log('EditorJSManager script loaded');
          createManager(articleId);
        };
        script.onerror = () => {
          console.error('Failed to load EditorJSManager script');
          // Fallback to local mode if script fails
          setIsLocalDev(true);
        };
        document.head.appendChild(script);
      } else if (window.EditorJSManager) {
        createManager(articleId);
      }
    };

    initializeEditor();

    return () => {
      if (manager) {
        manager.destroy();
      }
    };
  }, [articleId, publicationId]);

  const handleContentChange = (event) => {
    setEditorContent(event.target.value);
    debouncedSave(event.target.value);
  };

  return (
    <>
      {/* Hidden data field - always render this */}
      <TextField
        ref={dataFieldRef}
        id={`EDITOR_DATA_${articleId || ''}`}
        style={{ display: 'none' }}
        multiline
      />

      {/* Footer template - always render this outside the Card */}
      <template id="editor-footer">
        <footer>
          <div className="flex nowrap" style={{ flexBasis: '140px' }}>
            <span
              title="Add Live Separator"
              className="iconsBox2 gap AddLiveSeparator"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.74979 1.37519H12.125C12.4701 1.37519 12.7502 1.09511 12.7502 0.749986C12.7502 0.404866 12.4701 0.124786 12.125 0.124786H7.74979C7.40467 0.124786 7.12517 0.404866 7.12517 0.749986C7.12517 1.09511 7.40467 1.37519 7.74979 1.37519ZM5.25019 0.124801H0.874986C0.529866 0.124801 0.249786 0.404881 0.249786 0.750001C0.249786 1.09512 0.529866 1.3752 0.874986 1.3752H5.25019C5.59531 1.3752 5.8748 1.09512 5.8748 0.750001C5.8748 0.404881 5.59531 0.124801 5.25019 0.124801ZM12.125 2.625H7.74979C7.40467 2.625 7.12517 2.90508 7.12517 3.2502C7.12517 3.59532 7.40467 3.87482 7.74979 3.87482H12.125C12.4701 3.87482 12.7502 3.59532 12.7502 3.2502C12.7502 2.90508 12.4701 2.625 12.125 2.625ZM5.25019 2.625H0.874986C0.529866 2.625 0.249786 2.90508 0.249786 3.2502C0.249786 3.59532 0.529866 3.87482 0.874986 3.87482H5.25019C5.59531 3.87482 5.8748 3.59532 5.8748 3.2502C5.8748 2.90508 5.59531 2.625 5.25019 2.625ZM12.125 5.1252H7.74979C7.40467 5.1252 7.12517 5.4047 7.12517 5.74982C7.12517 6.09494 7.40467 6.37502 7.74979 6.37502H12.125C12.4701 6.37502 12.7502 6.09494 12.7502 5.74982C12.7502 5.4047 12.4701 5.1252 12.125 5.1252ZM5.25019 5.1252H0.874986C0.529866 5.1252 0.249786 5.4047 0.249786 5.74982C0.249786 6.09494 0.529866 6.37502 0.874986 6.37502H5.25019C5.59531 6.37502 5.8748 6.09494 5.8748 5.74982C5.8748 5.4047 5.59531 5.1252 5.25019 5.1252ZM12.125 7.6254L7.74979 7.62482C7.40467 7.62482 7.12517 7.9049 7.12517 8.25002C7.12517 8.59514 7.40467 8.87522 7.74979 8.87522H12.125C12.4701 8.87522 12.7502 8.59514 12.7502 8.25002C12.7502 7.9049 12.4701 7.62482 12.125 7.62482V7.6254ZM5.25019 7.62482H0.874986C0.529866 7.62482 0.249786 7.9049 0.249786 8.25002C0.249786 8.59514 0.529866 8.87522 0.874986 8.87522H5.25019C5.59531 8.87522 5.8748 8.59514 5.8748 8.25002C5.8748 7.9049 5.59531 7.62482 5.25019 7.62482Z"
                  fill="#030303"
                />
              </svg>
            </span>
            <span
              className="iconsBox2 gap fontSizeController"
              data-type="increase"
            >
              <svg
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.28571 6.28571V11H4.71429V6.28571H0V4.71429H4.71429V0H6.28571V4.71429H11V6.28571H6.28571Z"
                  fill="#030303"
                />
              </svg>
            </span>
            <span
              className="iconsBox2 gap fontSizeController"
              data-type="decrease"
            >
              <svg
                width="11"
                height="2"
                viewBox="0 0 11 2"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.28571 1.57144L4.71429 1.57143L0 1.57144V8.58307e-06H4.71429L6.28571 0L11 8.58307e-06V1.57144H6.28571Z"
                  fill="#030303"
                />
              </svg>
            </span>
            <span className="iconsBox2 gap fontSizeController" data-type="reset">
              <svg
                width="11"
                height="12"
                viewBox="0 0 11 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.82324 11.335C1.15332 11.335 0.743164 10.9453 0.743164 10.3164C0.743164 10.1182 0.78418 9.89941 0.866211 9.66699L3.61426 2.05176C3.9082 1.21094 4.48242 0.800781 5.37793 0.800781C6.32812 0.800781 6.90234 1.2041 7.19629 2.05859L9.91016 9.58496C9.99219 9.83789 10.0332 10.043 10.0332 10.2891C10.0332 10.918 9.58887 11.335 8.90527 11.335C8.26953 11.335 7.92773 11.0547 7.75 10.3916L7.20312 8.77832H3.52539L2.97852 10.3916C2.80078 11.0547 2.45215 11.335 1.82324 11.335ZM4.01758 7.09668H6.75195L5.40527 2.94043H5.35742L4.01758 7.09668Z"
                  fill="black"
                />
              </svg>
            </span>
            <span id="body_f_size" style={{ padding: '0 10px', alignSelf: 'center' }}></span>
            <span
              className="iconsBox2 gap findAndReplace"
              title="find_and_replace"
            >
              <svg
                fill="#000000"
                version="1.1"
                id="Capa_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                width="16px"
                height="16px"
                viewBox="0 0 521.92 521.92"
                xmlSpace="preserve"
              >
                <g>
                  <path
                    d="M230.088,104.839c0-4.422,1.732-8.589,4.862-11.715l88.428-88.425c6.253-6.265,17.17-6.265,23.424,0c6.461,6.455,6.461,16.97,0,23.431l-60.153,60.142h87.337c73.737,0,133.726,59.988,133.726,133.726c0,69.604-69.771,124.74-118.015,129.321c-6.703,0.018-14.865-5.68-12.88-18.914c2.418-8.559,19.252-12.359,20.292-12.602c44.337-10.48,77.467-50.301,77.467-97.806c0-55.467-45.123-100.59-100.59-100.59H286.66l60.142,60.154c6.461,6.454,6.461,16.964,0,23.424c-6.266,6.271-17.171,6.254-23.424,0l-88.428-88.431C231.82,113.427,230.088,109.266,230.088,104.839z M232.311,350.697h-46.849l49.812,49.811h-87.331c-55.473,0-100.596-45.129-100.596-100.59c0-16.248,3.975-31.521,10.894-45.075c-1.132-2.896-2.196-5.798-3.121-8.677c-3.047-9.481-4.688-19.305-5.612-29.241c-20.555,22.325-35.299,51.081-35.299,82.993c0,73.743,59.988,133.731,133.729,133.731h87.331l-60.151,60.142c-6.452,6.455-6.452,16.965,0,23.431c6.254,6.266,17.171,6.266,23.424,0l88.438-88.431c3.126-3.121,4.853-7.294,4.853-11.709c0-4.428-1.732-8.589-4.853-11.722L232.311,350.697z M307.809,282.014c12.105-16.42,19.843-35.051,23.33-54.296c-14.098-11.106-26.941-23.933-38.261-37.569c4.374,28-4.008,57.612-25.54,79.146c-35.813,35.813-94.079,35.813-129.883,0c-35.816-35.813-35.816-94.076,0-129.883c21.092-21.101,49.925-29.43,77.416-25.629c1.782-14.333,6.345-28.105,17.803-35.979c-40.202-10.485-92.249,3.127-122.979,33.857c-51.107,51.104-51.107,134.275,0,185.391c46.388,46.388,119.099,50.52,170.363,12.72L444.772,474.48c7.661,7.673,20.091,7.673,27.758,0c7.66-7.66,7.66-20.084,0-27.75L307.809,282.014z"
                  />
                </g>
              </svg>
            </span>
          </div>
          <div id="NEW_MACROS" className="NEW_MACROS"></div>
          <div className="ceditor-footer-icons">
            <span id="COMPARE_HISTORY">
              <svg
                width="24px"
                height="24px"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.52786 16.7023C6.6602 18.2608 8.3169 19.3584 10.1936 19.7934C12.0703 20.2284 14.0409 19.9716 15.7434 19.0701C17.446 18.1687 18.766 16.6832 19.4611 14.8865C20.1562 13.0898 20.1796 11.1027 19.527 9.29011C18.8745 7.47756 17.5898 5.96135 15.909 5.02005C14.2282 4.07875 12.2641 3.77558 10.3777 4.16623C8.49129 4.55689 6.80919 5.61514 5.64045 7.14656C4.47171 8.67797 3.89482 10.5797 4.01579 12.5023M4.01579 12.5023L2.51579 11.0023M4.01579 12.5023L5.51579 11.0023"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 8V12L15 15"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
          <div id="NEW_MACROS" className="NEW_MACROS"></div>
          <div
            id="MACROS_BUTTONS_CONTAINER"
            className="flex nowrap gap5 marcros_buttons hide"
            style={{ overflowX: 'auto', paddingBottom: '7px' }}
          ></div>
          <div id="word-count-display"></div>
        </footer>
      </template>

      <Card
        sx={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          overflow: 'visible',
          width: '99%',
          marginLeft: '1%',
        }}
      >
        <Box sx={{ p: 2 }}>
          {isLocalDev ? (
            // Local development fallback editor
            <Box>
              <Typography variant="h6" gutterBottom>
                Fallback Editor (Local Development)
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={12}
                value={editorContent}
                onChange={handleContentChange}
                placeholder={placeholder}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#fff',
                  },
                }}
              />
              <Typography
                variant="caption"
                sx={{ mt: 1, display: 'block', color: 'text.secondary' }}
              >
                This is a simple textarea fallback. The real EditorJS will be
                available on the server.
              </Typography>
            </Box>
          ) : (
            // Real editor container for server
            <div
              ref={editorRef}
              id={holderId}
              style={{
                minHeight: '300px',
                border: '1px solid #ccc',
                padding: '0.5em',
                background: '#fff',
              }}
            />
          )}
        </Box>
      </Card>
    </>
  );
};

CustomEditor.propTypes = {
  onSave: PropTypes.func,
  onReady: PropTypes.func,
  onDataChange: PropTypes.func,
  placeholder: PropTypes.string,
  articleId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  apiUrl: PropTypes.string,
  baseSource: PropTypes.string,
  headers: PropTypes.object,
  holderId: PropTypes.string,
  publicationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.null]),
  onFontSizeChange: PropTypes.func,
  fontSize: PropTypes.number,
};

export default CustomEditor;
