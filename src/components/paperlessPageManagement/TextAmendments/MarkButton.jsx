import { Button } from "@mui/material";
import PropTypes from "prop-types";
import { useSlate } from "slate-react";
import { isMarkActive, toggleMark } from "./utils";

const MarkButton = ({ format, icon }) => {
  const editor = useSlate()
  const isActive = isMarkActive(editor, format)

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
        toggleMark(editor, format)
      }}
    >
      {icon}
    </Button>
  )
}

MarkButton.propTypes = {
  format: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired
};

export default MarkButton;