import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import svgr from 'vite-plugin-svgr';
import { visualizer } from 'rollup-plugin-visualizer';

// Convert URL to directory path for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: 'dist/stats.html',
    }),
  ],
  resolve: {
    alias: {
      components: path.resolve(__dirname, './src/components'),
      assets: path.resolve(__dirname, './src/assets'),
      utils: path.resolve(__dirname, './src/utils'),
      common: path.resolve(__dirname, './src/common'),
      containers: path.resolve(__dirname, './src/containers'),
      helpers: path.resolve(__dirname, './src/helpers'),
      services: path.resolve(__dirname, './src/services'),
      pages: path.resolve(__dirname, './src/pages'),
      middlewares: path.resolve(__dirname, './src/middlewares'),
      theme: path.resolve(__dirname, './src/theme'),
      locales: path.resolve(__dirname, './src/locales'),
      routes: path.resolve(__dirname, './src/routes'),
      palette: path.resolve(__dirname, './src/palette'),
      store: path.resolve(__dirname, './src/store'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'vendor-react': ['react', 'react-dom'],
          'vendor-mui': ['@mui/material', '@mui/icons-material'],
          'vendor-redux': ['redux', 'react-redux', '@reduxjs/toolkit'],
          'vendor-router': ['react-router-dom'],
          'vendor-forms': ['formik', 'yup'],
          'vendor-utils': ['lodash', 'axios', 'moment', 'dayjs'],
          'vendor-charts': ['react-chartjs-2', 'chartjs-plugin-datalabels'],
          'vendor-calendar': ['@fullcalendar/core', '@fullcalendar/react', '@fullcalendar/daygrid'],
          'vendor-editors': ['@editorjs/editorjs', '@editorjs/paragraph', '@editorjs/header'],
          'vendor-konva': ['react-konva', 'konva'],
          
          // App chunks
          'ui-components': ['src/components/ui/index.jsx'],
          'admin-components': [
            'src/components/administrator/users/UserManagementAddEdit.jsx',
            'src/components/administrator/channels/channelManagerModal/EditChannelManager.jsx',
            'src/components/administrator/users/BulkUsersManagement.jsx'
          ],
          'editor-components': [
            'src/components/editor/editorjs.mjs',
            'src/components/editor/editorjs.umd.js'
          ],
          'digital-builder': ['src/pages/DigitalBuilder/DigitalBuilder.jsx'],
          'paperless-management': ['src/pages/PaperlessManagement/PaperlessComparison/index.jsx'],
          'story-detail': ['src/pages/Stories/StoryDetail.jsx'],
        },
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId ? chunkInfo.facadeModuleId.split('/').pop().replace(/\.[^/.]+$/, '') : 'chunk';
          return `js/${facadeModuleId}-[hash].js`;
        },
      },
    },
    chunkSizeWarningLimit: 1000,
    sourcemap: false, // Disable sourcemaps for production
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      '@mui/material',
      'react-router-dom',
    ],
  },
  publicDir: 'public',
  server: {
    host: true,
    port: 5173,
  },
});
