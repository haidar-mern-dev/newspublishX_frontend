import PropTypes from "prop-types";
import { isAlignElement } from "./utils";

const Element = ({ attributes, children, element }) => {
  const style = {}
  if (isAlignElement(element)) {
    style.textAlign = element.align
  }

  switch (element.type) {
    case 'block-quote':
      return (
        <blockquote
          style={{
            ...style,
            borderLeft: '4px solid #bdbdbd',
            paddingLeft: '16px',
            fontStyle: 'italic',
            color: '#757575',
            margin: '16px 0'
          }}
          {...attributes}
        >
          {children}
        </blockquote>
      )
    case 'bulleted-list':
      return (
        <ul
          style={{
            ...style,
            listStyleType: 'disc',
            paddingLeft: '24px',
            margin: '16px 0'
          }}
          {...attributes}
        >
          {children}
        </ul>
      )
    case 'heading-one':
      return (
        <h1
          style={{
            ...style,
            fontSize: '2rem',
            fontWeight: 'bold',
            margin: '16px 0'
          }}
          {...attributes}
        >
          {children}
        </h1>
      )
    case 'heading-two':
      return (
        <h2
          style={{
            ...style,
            fontSize: '1.5rem',
            fontWeight: 'bold',
            margin: '12px 0'
          }}
          {...attributes}
        >
          {children}
        </h2>
      )
    case 'list-item':
      return (
        <li style={{ ...style, margin: '4px 0' }} {...attributes}>
          {children}
        </li>
      )
    case 'numbered-list':
      return (
        <ol
          style={{
            ...style,
            listStyleType: 'decimal',
            paddingLeft: '24px',
            margin: '16px 0'
          }}
          {...attributes}
        >
          {children}
        </ol>
      )
    default:
      return (
        <p style={{ ...style, margin: '8px 0' }} {...attributes}>
          {children}
        </p>
      )
  }
}

Element.propTypes = {
  attributes: PropTypes.object,
  children: PropTypes.node,
  element: PropTypes.shape({
    type: PropTypes.string,
    align: PropTypes.string,
  }),
};

export default Element;