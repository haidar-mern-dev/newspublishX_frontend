import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import { Box, Container } from '@mui/material';
import 'assets/scss/JsEditor.scss';
import Undo from 'editorjs-undo';
import { useEffect, useRef } from 'react';

const JsEditor = () => {
  const editorContainerRef = useRef(null);

  useEffect(() => {
    if (editorContainerRef.current) {
      const editor = new EditorJS({
        /**
         * Id of Element that should contain Editor instance
         */
        holder: editorContainerRef.current,
        onReady: () => {
          new Undo({ editor });
        },
        tools: {
          header: Header,
          list: List,
        },
      });
    }
  }, []);

  return (
    <Container sx={{ padding: '0 !important' }} maxWidth="100%">
      <Box id="editorJS" ref={editorContainerRef}></Box>
    </Container>
  );
};

export default JsEditor;
