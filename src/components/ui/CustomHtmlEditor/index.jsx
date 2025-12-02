import './style.scss';
import { Color } from '@tiptap/extension-color';
import ListItem from '@tiptap/extension-list-item';
import TextStyle from '@tiptap/extension-text-style';
import { EditorProvider, useCurrentEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Code,
  Italic,
  List,
  ListOrdered,
  Strikethrough,
} from 'lucide-react';
import PropTypes from 'prop-types';
import CustomButton from '../CustomButton';
import CustomTooltip from '../CustomTooltip';

const MenuBar = () => {
  const { editor } = useCurrentEditor();

  if (!editor) {
    return null;
  }

  return (
    <div className="control-group">
      <div className="button-group">
        <CustomButton
          color="primary"
          variant={editor.isActive('bold') ? 'contained' : 'outlined'}
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editor.can().chain().focus().toggleBold().run()}
        >
          <Bold size={16} />
        </CustomButton>
        <CustomButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editor.can().chain().focus().toggleItalic().run()}
          variant={editor.isActive('italic') ? 'contained' : 'outlined'}
        >
          <Italic size={16} />
        </CustomButton>
        <CustomButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editor.can().chain().focus().toggleStrike().run()}
          variant={editor.isActive('strike') ? 'contained' : 'outlined'}
        >
          <Strikethrough size={16} />
        </CustomButton>
        <CustomButton
          onClick={() => editor.chain().focus().toggleCode().run()}
          disabled={!editor.can().chain().focus().toggleCode().run()}
          variant={editor.isActive('code') ? 'contained' : 'outlined'}
        >
          <Code size={16} />
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
        >
          Clear marks
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().clearNodes().run()}
        >
          Clear nodes
        </CustomButton>
        <CustomButton
          onClick={() => editor.chain().focus().setParagraph().run()}
          variant={editor.isActive('paragraph') ? 'contained' : 'outlined'}
        >
          P
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
          variant={
            editor.isActive('heading', { level: 1 }) ? 'contained' : 'outlined'
          }
        >
          H1
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          variant={
            editor.isActive('heading', { level: 2 }) ? 'contained' : 'outlined'
          }
        >
          H2
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          variant={
            editor.isActive('heading', { level: 3 }) ? 'contained' : 'outlined'
          }
        >
          H3
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 4 }).run()
          }
          variant={
            editor.isActive('heading', { level: 4 }) ? 'contained' : 'outlined'
          }
        >
          H4
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 5 }).run()
          }
          variant={
            editor.isActive('heading', { level: 5 }) ? 'contained' : 'outlined'
          }
        >
          H5
        </CustomButton>
        <CustomButton
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 6 }).run()
          }
          variant={
            editor.isActive('heading', { level: 6 }) ? 'contained' : 'outlined'
          }
        >
          H6
        </CustomButton>
        <CustomTooltip title="Bullet list">
          <CustomButton
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            variant={editor.isActive('bulletList') ? 'contained' : 'outlined'}
          >
            <List size={16} />
          </CustomButton>
        </CustomTooltip>
        <CustomTooltip title="Ordered list">
          <CustomButton
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            variant={editor.isActive('orderedList') ? 'contained' : 'outlined'}
          >
            <ListOrdered size={16} />
          </CustomButton>
        </CustomTooltip>
        <CustomButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          variant={editor.isActive('codeBlock') ? 'contained' : 'outlined'}
        >
          Code block
        </CustomButton>
        <CustomButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          variant={editor.isActive('blockquote') ? 'contained' : 'outlined'}
        >
          Blockquote
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          Horizontal rule
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().setHardBreak().run()}
        >
          Hard break
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().chain().focus().undo().run()}
        >
          Undo
        </CustomButton>
        <CustomButton
          variant="outlined"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().chain().focus().redo().run()}
        >
          Redo
        </CustomButton>
        <CustomTooltip title="Text Color">
          <div className="color-picker-wrapper">
            <input
              type="color"
              onInput={(e) =>
                editor.chain().focus().setColor(e.target.value).run()
              }
              value={editor.getAttributes('textStyle').color || '#000000'}
              className="color-picker-input"
            />
          </div>
        </CustomTooltip>
      </div>
    </div>
  );
};

const extensions = [
  Color.configure({ types: [TextStyle.name, ListItem.name] }),
  TextStyle.configure({ types: [ListItem.name] }),
  StarterKit.configure({
    bulletList: {
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    orderedList: {
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
  }),
];

const CustomHtmlEditor = ({ content }) => {
  return (
    <div className="custom-html-editor">
      <EditorProvider
        slotBefore={<MenuBar />}
        extensions={extensions}
        content={content}
      ></EditorProvider>
    </div>
  );
};

CustomHtmlEditor.propTypes = {
  content: PropTypes.string,
};

export default CustomHtmlEditor;
