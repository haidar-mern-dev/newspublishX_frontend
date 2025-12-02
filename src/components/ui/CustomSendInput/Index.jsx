import { Box } from "@mui/material";
import { Send } from "lucide-react";
import * as UiComponents from "../index"; 

const CustomSendInput = ({
 label, 
 size,
 id,
 minRows=3
}) => {  

  return (
    <Box className="textarea-with-btn">
        <UiComponents.CustomTextarea
          label={label}
          id={id}
          size={size}
          minRows={minRows}
        />
        <UiComponents.CustomIconButton         
          size={size}
          sx={{
            color: '#fff',
            backgroundColor: '#2960EC',
            '&:hover': {
              backgroundColor: '#2960EC'
            }
            
          }}
        >
          <Send />
        </UiComponents.CustomIconButton>
      </Box>
  );
};


export default CustomSendInput;
