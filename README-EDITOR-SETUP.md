# EditorJS Local Development Setup

This guide explains how to set up the EditorJS integration in your local development environment for the NewsPublish project.

## Option 1: Automated Setup (Recommended)

We've created a script to automate the setup process:

1. Clone the NewsPublish repository (if you haven't already):
   ```bash
   git clone [your-newspublish-repo-url] NewsPublish
   cd NewsPublish
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the setup script:
   ```bash
   npm run setup:editor
   ```

4. The script will:
   - Add the EditorJS repo as a git submodule
   - Build the EditorJS code if necessary
   - Copy the compiled files to the correct location

5. After setup completes, you can remove the temporary submodule if desired:
   ```bash
   rm -rf editorjs-temp/
   ```

## Option 2: Manual Setup (Git Submodule)

If you prefer to set up manually:

1. Clone the NewsPublish repository:
   ```bash
   git clone [your-newspublish-repo-url] NewsPublish
   cd NewsPublish
   ```

2. Add the EditorJS repository as a submodule:
   ```bash
   git submodule add [your-editorjs-repo-url] editorjs-temp
   git submodule init
   git submodule update
   ```

3. Build the EditorJS code:
   ```bash
   cd editorjs-temp
   npm install
   npm run build
   cd ..
   ```

4. Copy the built files to the correct location:
   ```bash
   mkdir -p src/components/editor
   cp editorjs-temp/dist/editorjs.umd.js src/components/editor/
   cp editorjs-temp/dist/editorjs.mjs src/components/editor/
   ```

## Verifying the Setup

1. Check that the following files exist and are not empty:
   - `src/components/editor/editorjs.umd.js`
   - `src/components/editor/editorjs.mjs`

2. Start your development server and navigate to a page that uses the CustomEditor component to verify it works.


## Git Management

Both the submodule directory (`editorjs-temp/`) and the compiled editor files are added to `.gitignore`:

1. After running `npm run setup:editor`, you'll have two important sets of files:
   - The compiled files in `src/components/editor/` (needed for the app to run)
   - The source files in `editorjs-temp/` (temporary, used only for setup)

2. **Team Workflow**:
   - Each team member runs `npm run setup:editor` after cloning the repo
   - You can safely delete the `editorjs-temp/` directory after setup if desired
   - The compiled files will remain in `src/components/editor/` for local development

3. If you need to update EditorJS in the future, you'll need to run the setup script again.


## Troubleshooting

- If you see a fallback editor (textarea) instead of the full editor, it means the EditorJS files aren't being found.
- Check the browser console for any error messages related to loading EditorJS.
- Verify the paths in `CustomEditor.jsx` match the location of your EditorJS files.
