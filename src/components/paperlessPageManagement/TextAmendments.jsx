import { Box, Typography } from '@mui/material'
import isHotkey from 'is-hotkey'
import { 
  Bold, 
  Italic, 
  Underline, 
  Code, 
  Heading1, 
  Heading2, 
  Quote, 
  List, 
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify
} from 'lucide-react'
import PropTypes from 'prop-types'
import { useCallback, useMemo, useState, useEffect, useRef } from 'react'
import {
  createEditor,
  Node
} from 'slate'
import { withHistory } from 'slate-history'
import { Editable, Slate, withReact } from 'slate-react'
import BlockButton from './TextAmendments/BlockButton'
import Element from './TextAmendments/Element'
import Leaf from './TextAmendments/Leaf'
import MarkButton from './TextAmendments/MarkButton'
import { toggleMark } from './TextAmendments/utils'

const HOTKEYS = {
  'mod+b': 'bold',
  'mod+i': 'italic',
  'mod+u': 'underline',
  'mod+`': 'code',
}

const MAX_WORDS = 50

const initialValue = [
  {
    type: 'paragraph',
    children: [
      { text: 'This is editable ' },
      { text: 'rich', bold: true },
      { text: ' text, ' },
      { text: 'much', italic: true },
      { text: ' better than a ' },
      { text: '<textarea>', code: true },
      { text: '!' },
    ],
  },
  {
    type: 'paragraph',
    children: [
      {
        text: "Since it's rich text, you can do things like turn a selection of text ",
      },
      { text: 'bold', bold: true },
      {
        text: ', or add a semantically rendered block quote in the middle of the page.',
      },
    ],
  },
]

const SlateEditor = () => {
  const [wordCount, setWordCount] = useState(0)
  const renderElement = useCallback(props => <Element {...props} />, [])
  const renderLeaf = useCallback((props) => <Leaf {...props} />, [])
  const editor = useMemo(() => withHistory(withReact(createEditor())), [])

    // Function to count words in the editor content
  const countWords = useCallback((nodes) => {
    const text = nodes.map(n => Node.string(n)).join('\n')
    const words = text.trim().split(/\s+/).filter(word => word.length > 0)
    return text.trim() === '' ? 0 : words.length
  }, [])

  // Handle content changes
  const handleChange = useCallback((newValue) => {
    const count = countWords(newValue)
    setWordCount(count)
  }, [countWords])

  // Initialize word count
  useEffect(() => {
    const count = countWords(initialValue)
    setWordCount(count)
  }, [countWords])

  const isExceeded = wordCount > MAX_WORDS

  return (
    <Box sx={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: 3, 
      backgroundColor: 'white', 
      boxShadow: 3, 
      borderRadius: 2 
    }}>
      <Slate editor={editor} initialValue={initialValue} onChange={handleChange}>
        <Box sx={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: 0.5, 
          padding: 1, 
          borderBottom: '1px solid #e0e0e0', 
          marginBottom: 2 
        }}>
          <MarkButton format="bold" icon={<Bold size={16} />} />
          <MarkButton format="italic" icon={<Italic size={16} />} />
          <MarkButton format="underline" icon={<Underline size={16} />} />
          <MarkButton format="code" icon={<Code size={16} />} />
          <Box sx={{ width: '1px', height: '24px', backgroundColor: '#bdbdbd', margin: '0 4px' }} />
          <BlockButton format="heading-one" icon={<Heading1 size={16} />} />
          <BlockButton format="heading-two" icon={<Heading2 size={16} />} />
          <BlockButton format="block-quote" icon={<Quote size={16} />} />
          <Box sx={{ width: '1px', height: '24px', backgroundColor: '#bdbdbd', margin: '0 4px' }} />
          <BlockButton format="numbered-list" icon={<ListOrdered size={16} />} />
          <BlockButton format="bulleted-list" icon={<List size={16} />} />
          <Box sx={{ width: '1px', height: '24px', backgroundColor: '#bdbdbd', margin: '0 4px' }} />
          <BlockButton format="left" icon={<AlignLeft size={16} />} />
          <BlockButton format="center" icon={<AlignCenter size={16} />} />
          <BlockButton format="right" icon={<AlignRight size={16} />} />
          <BlockButton format="justify" icon={<AlignJustify size={16} />} />
        </Box>
        <Editable
          style={{
            minHeight: '300px',
            padding: '16px',
            border: '1px solid #e0e0e0',
            borderRadius: '4px',
            outline: 'none',
            '&:focus': {
              outline: '2px solid #1976d2',
              outlineOffset: '-2px'
            }
          }}
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          spellCheck
          autoFocus
          onKeyDown={event => {
            for (const hotkey in HOTKEYS) {
              if (isHotkey(hotkey, event)) {
                event.preventDefault()
                const mark = HOTKEYS[hotkey]
                toggleMark(editor, mark)
              }
            }
          }}
        />
        
        {/* Word count and error display */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: 2,
          paddingTop: 1,
          borderTop: '1px solid #e0e0e0'
        }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: isExceeded ? '#d32f2f' : '#666',
              fontWeight: isExceeded ? 600 : 400
            }}
          >
            {wordCount}/{MAX_WORDS} words
          </Typography>
          
          {isExceeded && (
            <Typography 
              variant="body2" 
              sx={{ 
                color: '#d32f2f',
                fontWeight: 600
              }}
            >
              You&apos;ve exceeded the {MAX_WORDS} word limit.
            </Typography>
          )}
        </Box>
      </Slate>
    </Box>
  )
}

// Plain text editor with word limit and highlighting exceeded words
const PlainWordLimitEditor = ({ maxWords = MAX_WORDS }) => {
  const editableRef = useRef(null)
  const highlightRef = useRef(null)
  const [wordCount, setWordCount] = useState(0)

  const cleanText = text => text.replace(/\s+/g, ' ').trim()
  const countWords = text => {
    const cleaned = cleanText(text)
    return cleaned === '' ? 0 : cleaned.split(' ').length
  }

  const generateHighlightHtml = text => {
    const parts = text.match(/(\s+|\S+)/g) || []
    let words = 0
    let splitIndex = parts.length
    for (let i = 0; i < parts.length; i++) {
      if (/\S/.test(parts[i])) {
        if (words === maxWords) {
          splitIndex = i
          break
        }
        words++
      }
    }
    const before = parts.slice(0, splitIndex).join('')
    const after = parts.slice(splitIndex).join('')
    let html = before
    if (after.length) {
      html += `<span class="exceeded">${after}</span>`
    }
    return html
  }

  const handleInput = () => {
    const text = editableRef.current.innerText
    const count = countWords(text)
    setWordCount(count)
    highlightRef.current.innerHTML = generateHighlightHtml(text)
  }

  const syncScroll = () => {
    highlightRef.current.scrollTop = editableRef.current.scrollTop
    highlightRef.current.scrollLeft = editableRef.current.scrollLeft
  }

  useEffect(() => {
    handleInput()
  }, [])

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ position: 'relative', border: '1px solid #d1d5db', borderRadius: 1, minHeight: 120 }}>
        <Box
          ref={highlightRef}
          sx={{
            position: 'absolute',
            inset: 0,
            padding: 2,
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            color: '#1f2937',
            overflowY: 'auto',
            pointerEvents: 'none',
            '& .exceeded': {
              backgroundColor: '#ffebee',
              color: '#c62828',
              borderRadius: '4px',
            },
          }}
          aria-hidden="true"
        />
        <Box
          ref={editableRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          onScroll={syncScroll}
          sx={{
            position: 'absolute',
            inset: 0,
            padding: 2,
            outline: 'none',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            color: 'transparent',
            caretColor: '#000',
            overflowY: 'auto',
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
        <Typography variant="body2" color={wordCount > maxWords ? 'error' : 'text.secondary'}>
          {wordCount}/{maxWords} words
        </Typography>
        {wordCount > maxWords && (
          <Typography variant="body2" color="error">
            You&apos;ve exceeded the {maxWords} word limit.
          </Typography>
        )}
      </Box>
    </Box>
  )
}

PlainWordLimitEditor.propTypes = {
  maxWords: PropTypes.number,
}

// Main wrapper component displaying both editors
const TextAmendments = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box>
        <Typography variant="h6" gutterBottom>
          Rich Editor (Slate)
        </Typography>
        <SlateEditor />
      </Box>
      <Box>
        <Typography variant="h6" gutterBottom>
          Simple Editor
        </Typography>
        <PlainWordLimitEditor />
      </Box>
    </Box>
  )
}

export default TextAmendments