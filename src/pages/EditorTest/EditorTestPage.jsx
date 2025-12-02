import { Container, Typography, Paper, Box } from '@mui/material';
import { useState } from 'react';
import CustomEditor from '../../components/CustomEditor';

const EditorTestPage = () => {
  const [savedData, setSavedData] = useState(null);

  const handleEditorSave = (data) => {
    setSavedData(data);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom>
        Editor Integration Test
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
        This page demonstrates the CustomEditor component that works both in local development 
        and on the server with real EditorJS submodules.
      </Typography>

      <Box sx={{ mb: 4 }}>
        <CustomEditor
          onSave={handleEditorSave}
          placeholder="Start writing your content here..."
          articleId={1774}
        />
      </Box>

      {savedData && (
        <Paper sx={{ p: 3, backgroundColor: '#f8f9fa' }}>
          <Typography variant="h6" gutterBottom>
            Last Saved Data:
          </Typography>
          <pre style={{ 
            fontSize: '12px', 
            whiteSpace: 'pre-wrap', 
            backgroundColor: '#fff',
            padding: '16px',
            borderRadius: '4px',
            border: '1px solid #ddd',
            overflow: 'auto',
            maxHeight: '300px'
          }}>
            {JSON.stringify(savedData, null, 2)}
          </pre>
        </Paper>
      )}
    </Container>
  );
};

export default EditorTestPage; 