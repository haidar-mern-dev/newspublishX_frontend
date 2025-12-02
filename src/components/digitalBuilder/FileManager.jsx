import { Flmngr } from 'flmngr';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useFileManager } from '../../hooks/useFileManager';
import ReusableModal from '../common/ReusableModal';

const FileManager = ({ channelId, onClose }) => {
  const [openImage, setOpenImage] = useState(false);
  const [imageData, setImageData] = useState(null);

  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  // Use the custom hook for file management
  const {
    uploading,
    uploadError,
    uploadFile,
    getFileManagerUrl,
  } = useFileManager(activeChannelId);

  const handleCloseImage = () => {
    setImageData(null);
    setOpenImage(false);
    onClose();
  };

  useEffect(() => {
    const bearerToken = localStorage.getItem('token');
    const fileManagerUrl = getFileManagerUrl();
    const urlFileManager = fileManagerUrl ? `${fileManagerUrl}?_token=${bearerToken}` : null;

    if (!fileManagerUrl) return;

    Flmngr.load(
      {
        apiKey: 'FLMNFLMN',
        urlFileManager: urlFileManager,
        urlFiles: 'https://fm.flmngr.com/files',
      },
      {
        onFlmngrAndImgPenLoaded: () => {
          openFileManager();
        },
        onError: (error) => {
          console.error('Error loading Flmngr:', error);
        },
      }
    );
  }, [activeChannelId]);

  const openFileManager = () => {
    Flmngr.open({
      isMultiple: false,
      acceptExtensions: ['png', 'jpg', 'jpeg', 'gif', 'web'],
      onCancel: () => {
        handleCloseImage();
      },
      onFinish: (files) => {
        if (files.length > 0) {
          showSelectedImage(files[0]);
        }
      },
    });
  };

  const showSelectedImage = (file) => {
    setOpenImage(true);
    setImageData(file);

    // Use the custom hook to upload the file
    uploadFile(file).catch((error) => {
      console.error('Error uploading file:', error);
    });
  };

  return (
    <div>
      <ReusableModal open={openImage} handleClose={handleCloseImage}>
        {uploading ? (
          <p>Uploading...</p>
        ) : uploadError ? (
          <p style={{ color: 'red' }}>{uploadError}</p>
        ) : (
          imageData &&
          imageData.url && (
            <img id="image" src={imageData.url} alt="Selected File" />
          )
        )}
      </ReusableModal>
    </div>
  );
};

export default FileManager;
