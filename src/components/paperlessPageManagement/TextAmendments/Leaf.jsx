import PropTypes from "prop-types";

const Leaf = ({ attributes, children, leaf }) => {
  let style = {}
  
  // Add background color for exceeded words
  if (leaf.exceeded) {
    style.backgroundColor = '#ffebee'
    style.color = '#c62828'
  }

  if (leaf.bold) {
    children = <strong>{children}</strong>
  }

  if (leaf.code) {
    children = (
      <code
        style={{
          backgroundColor: leaf.exceeded ? '#ffebee' : '#f5f5f5',
          padding: '2px 4px',
          borderRadius: '3px',
          fontSize: '0.875rem',
          fontFamily: 'monospace',
          color: leaf.exceeded ? '#c62828' : 'inherit'
        }}
      >
        {children}
      </code>
    )
  }

  if (leaf.italic) {
    children = <em>{children}</em>
  }

  if (leaf.underline) {
    children = <u>{children}</u>
  }

  return <span {...attributes} style={style}>{children}</span>
}

Leaf.propTypes = {
  attributes: PropTypes.object,
  children: PropTypes.node,
  leaf: PropTypes.shape({
    bold: PropTypes.bool,
    code: PropTypes.bool,
    italic: PropTypes.bool,
    underline: PropTypes.bool,
    exceeded: PropTypes.bool,
  }),
};

export default Leaf;