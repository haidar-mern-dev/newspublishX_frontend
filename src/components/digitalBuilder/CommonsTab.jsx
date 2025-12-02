import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
} from '@mui/material';
import { PencilLine, X } from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useRef, useEffect, useCallback } from 'react';
import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/ext-language_tools';
import 'ace-builds/src-noconflict/mode-css';
import 'ace-builds/src-noconflict/mode-html';
import 'ace-builds/src-noconflict/theme-xcode';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { getCommonsData, addCommonsdata, uploadFileToPath } from '../../api/digitalBuilder';
import { createDirectory, deleteFileOrFolder, getFileListing, renameFileOrFolder } from '../../api/fileManager';
import { useError } from '../../contexts/ErrorContext';
import ReusableModal from '../common/ReusableModal';
// eslint-disable-next-line import/order
import { FileManager } from '@cubone/react-file-manager';
import '../../styles/file-manager.css';
import * as UiComponents from '../ui';

  const CommonsTab = ({ commons, loading, setDocumentationModal }) => {
  const aceEditorRef = useRef(null); // Use ref to access AceEditor instance
  const [selectedCommonData, setSelectedCommonData] = useState();
  const [editorMode, setEditorMode] = useState();
  const [selectedCommon, setSelectedCommon] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingEditorData, setLoadingEditorData] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isFileManagerOpen, setIsFileManagerOpen] = useState(false);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [filesBasePath, setFilesBasePath] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const { handleApiError } = useError();


  const normalizeUiPath = useCallback((fullPath) => {
    if (!fullPath || typeof fullPath !== 'string') return '/';
    if (!filesBasePath) return fullPath.startsWith('/') ? fullPath : `/${fullPath}`;
    const rel = fullPath.startsWith(filesBasePath)
      ? fullPath.slice(filesBasePath.length)
      : fullPath;
    return rel.startsWith('/') ? rel : `/${rel}`;
  }, [filesBasePath]);

  const channelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const handleEditorChange = (newValue) => {
    setSelectedCommonData(newValue);
  };

  const saveCommon = async () => {
    setIsSaving(true);
    const payload = {
      channel_id: Number(channelId),
      common_key: selectedCommon.key,
      common_value: selectedCommonData,
    };
    try {
      await addCommonsdata(payload);
      setIsModalOpen(false);
      toast.success('Data saved successfully!');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSaving(false);
      setSelectedCommonData('');
    }
  };

  const handleResetValue = () => {
    const editor = aceEditorRef.current.editor;
    editor.session.setValue(selectedCommonData);
    editor.session.format();
  };

  const handleOpenModal = async (common) => {
    setSelectedCommon(common);
    setIsModalOpen(true);
    setLoadingEditorData(true);

    try {
      const response = await getCommonsData({
        channel_id: channelId,
        common_key: common.key,
      });

      const commonData = response.data;
      setEditorMode(commonData.editor_mode || 'css');
      setSelectedCommonData(commonData.common_value || commonData.default);
    } catch (error) {
      console.error('Error fetching common data:', error);
    } finally {
      setLoadingEditorData(false);
    }
  };
  const [files, setFiles] = useState([]);

  const fetchFilesData = useCallback(async () => {
    setLoadingFiles(true);
    const response = await getFileListing({
      channel_id: channelId,
    });
    if (response.success && Array.isArray(response.data)) {
      const serverFiles = response.data;

      const computeCommonBasePath = (paths) => {
        if (!paths.length) return '';
        const splitPaths = paths.map((p) => p.split('/').filter(Boolean));
        const first = splitPaths[0];
        const commonSegments = [];
        for (let i = 0; i < first.length; i += 1) {
          const segment = first[i];
          if (splitPaths.every((arr) => arr[i] === segment)) {
            commonSegments.push(segment);
          } else {
            break;
          }
        }
        const base = `/${commonSegments.join('/')}`;
        return base === '/' ? '' : base;
      };

      const allPaths = serverFiles.map((f) => (typeof f.path === 'string' ? f.path : ''));
      const basePath = computeCommonBasePath(allPaths);
      setFilesBasePath(basePath);

      const normalizedFiles = serverFiles.map((item) => ({
        name: item.name,
        isDirectory: Boolean(item.isDirectory),
        path: normalizeUiPath(item.path),
        updatedAt: item.updatedAt
          ? new Date(item.updatedAt).toISOString()
          : new Date().toISOString(),
        size: typeof item.size === 'number' ? item.size : Number(item.size) || 0,
      }));

      setFiles(normalizedFiles);
    }
    setLoadingFiles(false);
  }, [channelId, normalizeUiPath]);

    useEffect(() => {
      if (isFileManagerOpen) {
        fetchFilesData();
      }
    }, [isFileManagerOpen, fetchFilesData]);

  const handleCreateFolder = async (inputPath, parentFolder) => {
    const trimmedInputPath = (inputPath || '').trim();
    const newFolderName = trimmedInputPath
      .split('/')
      .filter(Boolean)
      .pop();

    // Determine if this is a root level folder or nested
    const isRootLevel = !parentFolder || parentFolder.path === '/';
    
    // For root level, just use the name
    // For nested, use the parent's path + name
    let apiPath;
    if (isRootLevel) {
      // Root level - just send the name
      apiPath = newFolderName;
    } else {
      // Nested - send the relative path from root
      // Remove leading slash if present for consistency
      const parentPath = parentFolder.path.startsWith('/') 
        ? parentFolder.path.substring(1) 
        : parentFolder.path;
      apiPath = `${parentPath}/${newFolderName}`;
    }
    
    // For UI display purposes, construct the full path
    const resolvedPath = parentFolder && parentFolder.path && parentFolder.path !== '/'
      ? `${parentFolder.path}/${newFolderName}`
      : `/${newFolderName}`;
    
    try {
      const response = await createDirectory({
        channel_id: channelId,
        path: apiPath,
      });

      if (response && response.success) {
        const newFolder = {
          name: newFolderName,
          isDirectory: true,
          path: resolvedPath,
          updatedAt: new Date().toISOString(),
        };
        setFiles((prevFiles) => [...prevFiles, newFolder]);
      } else {
        toast.error('Failed to create folder');
      }
    } catch (error) {
      toast.error(error.message || 'Failed to create folder');
    }
  };

  const handleRename = async (file, newName) => {
    try {
      // Build from_path and to_path as relative (no leading slash)
      const fromRelative = file.path.startsWith('/') ? file.path.substring(1) : file.path;
      const parentPath = file.path.substring(0, file.path.lastIndexOf('/'));
      const newPathUi = parentPath ? `${parentPath}/${newName}` : `/${newName}`;
      const toRelative = newPathUi.startsWith('/') ? newPathUi.substring(1) : newPathUi;

      const response = await renameFileOrFolder({
        channel_id: channelId,
        from : fromRelative,
        to: toRelative,
      });

      if (!response || !response.success) {
        toast.error('Failed to rename');
        return;
      }

      // Update the UI on success: rename the item and cascade path updates for children if directory
      setFiles((prevFiles) => {
        const oldPath = file.path;
        const newPath = newPathUi;
        return prevFiles.map((item) => {
          if (item.path === oldPath) {
            return { ...item, name: newName, path: newPath };
          }
          // If directory being renamed, update children paths
          if (file.isDirectory && item.path.startsWith(oldPath + '/')) {
            const updatedChildPath = item.path.replace(oldPath + '/', newPath + '/');
            return { ...item, path: updatedChildPath };
          }
          return item;
        });
      });

      toast.success('Renamed successfully');
    } catch (error) {
      toast.error(error.message || 'Failed to rename');
    }
  };

  const handleDelete = async (filesToDelete) => {
    try {
      for (const fileToDelete of filesToDelete) {
        // Get the path relative to root level (without leading slash)
        const relativePath = fileToDelete.path.startsWith('/') 
          ? fileToDelete.path.substring(1) 
          : fileToDelete.path;
          
        const response = await deleteFileOrFolder({
          channel_id: channelId,
          path: relativePath
        });
        
        if (!response || !response.success) {
          toast.error(`Failed to delete ${fileToDelete.name}`);
          return; // Stop if any deletion fails
        }
      }
      
      setFiles(prevFiles => 
        prevFiles.filter(file => 
          !filesToDelete.some(fileToDelete => 
            file.path === fileToDelete.path || 
            (fileToDelete.isDirectory && file.path.startsWith(fileToDelete.path + '/'))
          )
        )
      );
      
      toast.success('Files deleted successfully');
    } catch (error) {
      toast.error(error.message || 'Error deleting files');
    }
  };

  const handlePaste = (files, destinationFolder, operationType) => {
    if (operationType === 'copy') {
      // Implement copy logic
      const newFiles = files.map(file => {
        const newPath = `${destinationFolder.path}/${file.name}`;
        return { ...file, path: newPath, updatedAt: new Date().toISOString() };
      });
      
      setFiles(prevFiles => [...prevFiles, ...newFiles]);
    } else if (operationType === 'move') {
      // Implement move logic
      setFiles(prevFiles => {
        // First remove original files
        const remainingFiles = prevFiles.filter(file => 
          !files.some(fileToMove => file.path === fileToMove.path)
        );
        
        // Then add files to new location
        const movedFiles = files.map(file => {
          const newPath = `${destinationFolder.path}/${file.name}`;
          return { ...file, path: newPath, updatedAt: new Date().toISOString() };
        });
        
        return [...remainingFiles, ...movedFiles];
      });
    }
  };
  
  const handleFileUpload = async ({ file, onSuccess, onError, data }) => {
    setUploadingFile(true);
    try {
      const currentPath = data?.path || '/';
      const apiPath = currentPath.startsWith('/') 
        ? currentPath.substring(1) 
        : currentPath;
      
      const response = await uploadFileToPath(
        channelId,
        file,
        apiPath,
        handleApiError
      );
      
      if (response && response.success) {
        onSuccess(response, file);
      } else {
        throw new Error(response?.message || 'Upload failed');
      }
    } catch (err) {
      onError(err);
      toast.error('File upload failed: ' + (err.message || 'Unknown error'));
    } finally {
      setUploadingFile(false);
    }
  };

  

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box className="leftBarHeader">
        <Typography variant="h3">Commons</Typography>
      </Box>
      <Box
        className="leftBarContent"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <nav>
          <List>
            {commons.map((common) => (
              <ListItem
                key={common.title}
                disablePadding
                secondaryAction={
                  <UiComponents.CustomIconButton
                    color="secondary"
                    aria-label="comments"
                    size="large"
                    onClick={() => handleOpenModal(common)}
                  >
                    <PencilLine size={20} />
                  </UiComponents.CustomIconButton>
                }
              >
                <ListItemButton>
                  <Typography variant="body2">{common.title}</Typography>
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </nav>
        <Button
          onClick={() => setIsFileManagerOpen(true)}
          variant="contained"
          color="primary"
          sx={{
            cursor: 'pointer',
            marginTop: 2,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          Open File Mananger
        </Button>
      </Box>
      <ReusableModal
        open={isModalOpen}
        handleClose={() => setIsModalOpen(false)}
        title={`Edit ${selectedCommon ? selectedCommon.title : ''}`}
      >
        <Box className="formPad noPad">
          {loadingEditorData ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="300px"
            >
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <p>
                This code will be included in all the pages, and it can use{' '}
                <span
                  style={{
                    color: 'blue',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                  onClick={() => {
                    // Handle the click if needed
                    setDocumentationModal(true);
                  }}
                >
                  variables
                </span>
                .
              </p>
              <AceEditor
                width="100%"
                mode={editorMode}
                theme="xcode"
                height="400px"
                value={selectedCommonData}
                onChange={handleEditorChange}
                editorProps={{ $blockScrolling: true }}
                setOptions={{
                  useWorker: false,
                  enableBasicAutocompletion: true,
                  enableLiveAutocompletion: true,
                  enableSnippets: true,
                  showLineNumbers: true,
                }}
                sx={{
                  backgroundColor: 'rgba(173, 216, 230, 0.3)',
                  padding: '10px',
                }}
                ref={aceEditorRef} // Attach the ref here
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                  marginTop: 2,
                }}
              >
                <Typography
                  sx={{ color: 'red', cursor: 'pointer', fontWeight: 600 }}
                  onClick={handleResetValue}
                  disabled={isSaving}
                >
                  Reset Value
                </Typography>

                <Box className="formActions" sx={{ marginTop: 2, gap: '10px' }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="medium"
                    onClick={() => setIsModalOpen(false)}
                    disabled={isSaving}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="contained"
                    color="primary"
                    size="medium"
                    type="submit"
                    onClick={saveCommon}
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <CircularProgress size={24} color="inherit" />
                    ) : (
                      'Save'
                    )}
                  </Button>
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </ReusableModal>

      {isFileManagerOpen && (
        <Dialog 
          open={isFileManagerOpen}
          onClose={() => setIsFileManagerOpen(false)}

          maxWidth="lg"
          fullWidth
          PaperProps={{
            style: {
              maxHeight: '60vh',
              height: '60vh',
              overflow: 'hidden'
            },
            className: "file-manager-dialog"
          }}
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '12px 24px',
            borderBottom: '1px solid #e0e0e0',
            height: '56px'
          }}>
            <Typography variant="h6">File Manager</Typography>
            <IconButton 
              edge="end" 
              color="inherit" 
              onClick={() => setIsFileManagerOpen(false)} 
              aria-label="close"
            >
              <X size={20} />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ 
            padding: 0, 
            height: 'calc(80vh - 56px)',
            overflow: 'hidden'
          }}>
            {loadingFiles ? (
              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
              }}>
                <CircularProgress />
              </Box>
            ) : (
              <Box
                className="file-manager-container"
                sx={{
                  height: '100%', 
                  width: '100%',
                  overflow: 'hidden',
                  '--file-manager-primary-color': '#6155b4'
                }}
                onClick={(e) => {
                  if (e.target.closest('.close-icon, .rm-file')) {
                    e.stopPropagation();
                  }
                }}
              >
                <FileManager
                  files={files}
                  isLoading={loadingFiles}
                  layout="grid"
                  primaryColor="#6155b4"
                  toolbar={true}
                  onCreateFolder={handleCreateFolder}
                  onRefresh={fetchFilesData}
                  onRename={handleRename}
                  onDelete={handleDelete}
                  onPaste={handlePaste}
                  onError={(error, file) => {
                    console.error("FileManager error:", error, "File:", file);
                  }}
                  onFileUploaded={(response) => {
                    if (response && response.data) {
                      const fileData = response.data;
                      const newFile = {
                        name: fileData.name || response.file?.name || 'uploaded-file',
                        isDirectory: false,
                        path: normalizeUiPath(fileData.path || '/uploaded-file'),
                        size: fileData.size || response.file?.size || 0,
                        updatedAt: new Date().toISOString(),
                      };
                      setFiles(prev => [...prev, newFile]);
                      toast.success('File uploaded successfully');
                    } else {
                      console.warn('Unexpected upload response format:', response);
                    }
                  }}
                  fileUploadConfig={{
                    customRequest: handleFileUpload
                  }}
                  isUploading={uploadingFile}
                />
              </Box>
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

CommonsTab.propTypes = {
  commons: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  setDocumentationModal: PropTypes.func.isRequired,
};


export default CommonsTab;
