import { Button } from "@mui/material";
import PropTypes from "prop-types";
import { useSlate } from "slate-react";
import { isAlignType, isBlockActive, toggleBlock } from "./utils";

const BlockButton = ({ format, icon }) => {
  const editor = useSlate()
  const isActive = isBlockActive(
    editor,
    format,
    isAlignType(format) ? 'align' : 'type'
  )

  return (
    <Button
      sx={{
        minWidth: 'auto',
        padding: 1,
        borderRadius: 1,
        color: isActive ? 'primary.main' : 'text.secondary',
        backgroundColor: isActive ? 'primary.light' : 'transparent',
        '&:hover': {
          backgroundColor: isActive ? 'primary.light' : 'action.hover'
        }
      }}
      onMouseDown={event => {
        event.preventDefault()
        toggleBlock(editor, format)
      }}
    >
      {icon}
    </Button>
  )
}

BlockButton.propTypes = {
  format: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired
};

export default BlockButton;