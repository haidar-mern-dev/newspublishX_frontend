import PropTypes from 'prop-types';
import { useRef } from 'react';
import FilerobotImageEditor, {
  TABS,
  TOOLS,
} from 'react-filerobot-image-editor';

function MediaEditor({ open, onClose, media, onSaveImage }) {
  const safeUrl = media?.media;
  const editorRef = useRef(null);

  const handleBeforeSave = () => {
    if (editorRef.current) {
      const { imageData, designState } = editorRef.current({
         name: 'edited_image',
         extension: 'jpeg',
         quality: 0.8,
      });
      
      if (imageData && designState) {
        const link = document.createElement('a');
        link.download = imageData.fullName;
        link.href = imageData.imageBase64;
        
        //Temporary Trigger download for verification
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Create a fetch request to get the file as a blob
        fetch(imageData.imageBase64)
          .then(response => response.blob())
          .then(blob => {
            const file = new File([blob], imageData.fullName, { 
              type: imageData.mimeType 
            });
            
            if (onSaveImage) {
              onSaveImage(file);
            }
            onClose();
          })
          .catch(error => {
            console.error('Error creating file from blob:', error);
            onClose();
          });
      } else {
        console.error('No edited image data or design state available on save.');
        onClose();
      }
    }
    
    return false;
  };

  const onError = (error) => {
    console.error('Editor error:', error);
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          zIndex: 1000,
        }}
        onClick={() => onClose()}
      />

      {/* Modal Container */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: '800px',
          height: '90%',
          maxHeight: '600px',
          backgroundColor: 'white',
          borderRadius: '8px',
          overflow: 'hidden',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '16px 24px',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>Edit Media</h2>
          <button
            onClick={() => onClose()}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              padding: '4px',
            }}
          >
            ×
          </button>
        </div>

        {/* Editor Container */}
        <div style={{ flex: 1, position: 'relative' }}>
          <FilerobotImageEditor
            source={safeUrl}
            onSave={() => {}}
            onBeforeSave={handleBeforeSave}
            getCurrentImgDataFnRef={editorRef}
            onError={onError}
            config={{
              canvas: {
                willReadFrequently: true,
              },
            }}
            savingPixelRatio={2}
            previewPixelRatio={2}
            defaultSavedImageType="jpeg"
            defaultSavedImageName="edited_image"
            defaultSavedImageQuality={0.8}
            defaultTabId={TABS.ADJUST}
            defaultToolId={TOOLS.CROP}
            theme={{
              palette: {
                'bg-primary': '#FFFFFF',
                'bg-secondary': '#F8F8F8',
                'accent-primary': '#4A90E2',
                'accent-secondary': '#86B9EE',
              },
            }}
            tabsIds={[
              TABS.ADJUST,
              TABS.ANNOTATE,
              TABS.FILTERS,
              TABS.FINETUNE,
              TABS.RESIZE,
            ]}
            annotationsCommon={{
              fill: '#ff0000',
              stroke: '#ff0000',
              strokeWidth: 2,
              text: 'Add text here',
            }}
            Text={{
              text: 'Add text here',
              fontSize: 24,
            }}
            Rotate={{
              angle: 90,
              componentType: 'slider',
            }}
            Resize={{
              width: 1080,
              height: 720,
            }}
            Crop={{
              presetsItems: [
                {
                  titleKey: 'classicTv',
                  descriptionKey: '4:3',
                  ratio: 4 / 3,
                },
                {
                  titleKey: 'square',
                  descriptionKey: '1:1',
                  ratio: 1,
                },
              ],
            }}
          />
        </div>
      </div>
    </>
  );
}

MediaEditor.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  media: PropTypes.shape({
    media: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
  }),
  onSaveImage: PropTypes.func,
};

export default MediaEditor;
