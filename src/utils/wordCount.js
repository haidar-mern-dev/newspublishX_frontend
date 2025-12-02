export const ExtractTextContents = (editorElement) => {
  let concatenatedText = '';
  const paragraphs = editorElement.querySelectorAll('.ce-block');
  paragraphs.forEach((paragraph) => {
    concatenatedText += (paragraph.textContent || '').trim() + ' ';
  });
  concatenatedText = concatenatedText.trim();
  return concatenatedText;
};

export const calculateCounts = (text) => {
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const characters = text.length;
  return { words, characters };
};

// Function to calculate selected words and characters
export const calculateSelectedCounts = (selection, editorElement) => {
  // Helper to determine if the selection is inside the editor
  const elementContainsSelection = (element) => {
    const sel = window.getSelection();
    if (sel.rangeCount > 0) {
      for (let i = 0; i < sel.rangeCount; i++) {
        if (!element.contains(sel.getRangeAt(i).commonAncestorContainer)) {
          return false;
        }
      }
      return true;
    }
    return false;
  };

  const selectedText = selection.toString();

  // If no text is selected but there are selected blocks in the editor
  if (
    selectedText === '' &&
    editorElement.querySelectorAll('.ce-block--selected').length > 0
  ) {
    const selectedBlocks = editorElement.querySelectorAll(
      '.ce-block--selected'
    );
    const selectedPlainText = Array.from(selectedBlocks)
      .map((block) => block.innerText || '')
      .join(' ');

    return calculateCounts(selectedPlainText);
  }

  // If text is selected and it's within the editor element
  if (elementContainsSelection(editorElement)) {
    return calculateCounts(selectedText);
  }

  // Default to zero if no valid selection
  return { words: 0, characters: 0 };
};
