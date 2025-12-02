import { useCallback } from 'react';

export const useHTMLSanitizer = () => {
  const sanitizeHTML = useCallback((html) => {
    if (!html || typeof html !== 'string') return '';

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;

    // Remove dangerous elements completely
    const dangerousSelectors = [
      'script', 'iframe', 'object', 'embed', 'form', 'input[type="password"]', 
      'input[type="file"]', 'select', 'textarea', 'link[rel="stylesheet"]', 
      'style', 'base', 'frame', 'frameset'
    ];
    
    dangerousSelectors.forEach(selector => {
      const elements = tempDiv.querySelectorAll(selector);
      elements.forEach(el => el.remove());
    });

    // Remove dangerous attributes from all elements
    const allElements = tempDiv.querySelectorAll('*');
    allElements.forEach(el => {
      const attributes = Array.from(el.attributes);
      
      attributes.forEach(attr => {
        const attrName = attr.name.toLowerCase();
        const attrValue = attr.value.toLowerCase();
        
        // Remove event handlers
        if (attrName.startsWith('on')) {
          el.removeAttribute(attr.name);
          return;
        }
        
        // Remove dangerous attributes
        if (['style', 'contenteditable'].includes(attrName)) {
          el.removeAttribute(attr.name);
          return;
        }
        
        // Sanitize URLs
        if (['href', 'src'].includes(attrName)) {
          if (attrValue.startsWith('javascript:') || 
              attrValue.startsWith('data:text/html') || 
              attrValue.startsWith('vbscript:') ||
              attrValue.includes('script:')) {
            el.removeAttribute(attr.name);
          }
        }
      });
    });

    const result = tempDiv.innerHTML;
    const textContent = tempDiv.textContent?.trim();
    
    // Provide feedback if content was heavily sanitized
    if (!textContent || textContent.length < 3) {
      return `<div style="padding: 10px; background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 4px; color: #856404;">
        <strong>⚠️ HTML Content Sanitized</strong><br/>
        The HTML content was heavily filtered for security reasons. Most interactive elements and scripts were removed.
        <details style="margin-top: 8px;">
          <summary style="cursor: pointer; color: #007bff;">View Original HTML</summary>
          <pre style="background: #f8f9fa; padding: 8px; margin: 8px 0; border-radius: 3px; overflow-x: auto; font-size: 12px;">${html.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
        </details>
      </div>`;
    }
    
    return result;
  }, []);

  // Helper function to detect if text contains HTML
  const isHTML = useCallback((text) => {
    if (!text || typeof text !== 'string') return false;
    
    // Check for common HTML patterns
    const htmlPatterns = [
      /<\/?[a-z][\s\S]*>/i,           // HTML tags
      /<!DOCTYPE\s+html/i,            // DOCTYPE declaration
      /<html[\s\S]*>/i,               // HTML tag
      /<head[\s\S]*>/i,               // Head tag
      /<body[\s\S]*>/i,               // Body tag
    ];
    
    return htmlPatterns.some(pattern => pattern.test(text));
  }, []);

  // Helper to extract content from full HTML documents
  const extractHTMLContent = useCallback((html) => {
    // Handle full HTML documents with DOCTYPE
    if (html.includes('<!DOCTYPE') || html.includes('<html')) {
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = html;
      
      // Try to extract body content first, fallback to full content
      const bodyContent = tempDiv.querySelector('body');
      if (bodyContent) {
        return bodyContent.innerHTML;
      }
      
      // If no body, remove html, head, and other document-level tags but keep content
      const htmlElement = tempDiv.querySelector('html');
      if (htmlElement) {
        // Remove head content but keep body
        const head = htmlElement.querySelector('head');
        if (head) head.remove();
        return htmlElement.innerHTML;
      }
    }
    
    return html;
  }, []);

  const renderSafeHTML = useCallback((text) => {
    if (!text) return null;

    // First, check if the entire text is HTML (not enclosed in backticks)
    if (isHTML(text) && !text.includes('``')) {
      const extractedContent = extractHTMLContent(text);
      const sanitizedHTML = sanitizeHTML(extractedContent);
      return [{ type: 'html', content: sanitizedHTML, key: 0 }];
    }

    // Handle backtick-enclosed HTML (existing functionality)
    const parts = text.split(/``(.+?)``/gs);
    
    // If no backticks found, check each part for HTML
    if (parts.length === 1) {
      // No backticks, but check if it contains HTML
      if (isHTML(text)) {
        const extractedContent = extractHTMLContent(text);
        const sanitizedHTML = sanitizeHTML(extractedContent);
        return [{ type: 'html', content: sanitizedHTML, key: 0 }];
      }
      // Plain text
      return [{ type: 'text', content: text, key: 0 }];
    }
    
    return parts.map((part, index) => {
      // Even indices are regular text, odd indices are HTML content from backticks
      if (index % 2 === 0) {
        // Check if regular text part contains HTML
        if (part && isHTML(part)) {
          const extractedContent = extractHTMLContent(part);
          const sanitizedHTML = sanitizeHTML(extractedContent);
          return { type: 'html', content: sanitizedHTML, key: index };
        }
        return part ? { type: 'text', content: part, key: index } : null;
      } else {
        // HTML content from backticks
        const extractedContent = extractHTMLContent(part);
        const sanitizedHTML = sanitizeHTML(extractedContent);
        return { type: 'html', content: sanitizedHTML, key: index };
      }
    }).filter(Boolean);
  }, [sanitizeHTML, isHTML, extractHTMLContent]);

  return {
    sanitizeHTML,
    renderSafeHTML,
    isHTML
  };
}; 