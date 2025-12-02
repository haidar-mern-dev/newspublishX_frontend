import { createTheme } from '@mui/material/styles';
import palette from './palette';

const genericStyles = {
  containedPrimary: {
    backgroundColor: palette.primary[700],
    color: palette.background.default,
    '&:hover': {
      backgroundColor: palette.primary[800],
    },
    '&:active': {
      backgroundColor: palette.variables.darkerPurple,
    },
    '&:disabled': {
      backgroundColor: palette.variables.disabled,
      color: palette.background.default,
    },
  },
  outlinedPrimary: {
    backgroundColor: palette.background.default,
    borderColor: palette.primary[600],
    color: palette.primary[600],
    '&:hover': {
      backgroundColor: palette.neutral[100],
      borderColor: palette.primary[600],
      color: palette.primary[600],
    },
    '&:active': {
      backgroundColor: palette.cornflower[900],
      color: palette.background.default,
    },
    '&:disabled': {
      backgroundColor: palette.cornflower[50],
      borderColor: palette.neutral[200],
      color: palette.neutral[400],
    },
  },
  outlinedSecondary: {
    color: palette.primary[700],
    borderColor: palette.primary[600],
    '&:hover': {
      backgroundColor: palette.cornflower[100],
      color: palette.primary[700],
    },
    '&:active': {
      backgroundColor: palette.cornflower[900],
      color: palette.background.default,
    },
    '&:disabled': {
      color: palette.text.disabled,
      backgroundColor: palette.cornflower[50],
      borderColor: palette.primary[600],
    },
  },
  ghostPrimary: {
    backgroundColor: palette.primary[700],
    color: palette.white,
    '&:hover': {
      backgroundColor: palette.primary[800],
    },
  },
  textSecondary: {
    color: palette.primary[700],
    '&:hover': {
      backgroundColor: palette.primary[100],
    },
    '&:active': {
      backgroundColor: palette.cornflower[50],
      color: palette.variables.darkPurple,
    },
    '&:disabled': {
      color: palette.text.disabled,
      backgroundColor: palette.white,
    },
  },
  textPrimary: {
    border: '1px solid',
    borderColor: 'transparent',
    color: palette.primary[700],
    '&:hover': {
      border: `1px solid ${palette.primary[100]}`,
      backgroundColor: palette.primary[100],
      color: palette.primary[700],
    },
    '&:active': {
      borderColor: palette.cornflower[50],
      backgroundColor: palette.cornflower[50],
      color: '#001F3D',
    },
    '&:disabled': {
      color: palette.text.disabled,
      backgroundColor: palette.white,
    },
  },
  sizeSmall: {
    fontSize: '0.75rem',
    padding: '4px 8px',
  },
  sizeMedium: {
    fontSize: '0.875rem',
    padding: '7px 12px',
  },
  sizeLarge: {
    padding: '10px 20px',
    lineHeight: '24px',
    height: '44px',
    letterSpacing: '-0.25px',
  },
};

const theme = createTheme({
  props: {
    MuiButtonBase: {
      disableRipple: true,
    },
  },
  palette: {
    primary: {
      main: palette.primary[700],
      light: palette.primary[500],
      dark: palette.primary[800],
    },
    secondary: {
      main: palette.cornflower[500],
      light: palette.cornflower[300],
      dark: palette.cornflower[700],
    },
    success: {
      main: palette.success[500],
    },
    error: {
      main: palette.error[500],
    },
    warning: {
      main: palette.warning[500],
    },
    background: {
      default: palette.background.default,
    },
    text: {
      primary: palette.text.primary,
      secondary: palette.text.secondary,
      disabled: palette.text.disabled,
      hint: palette.text.hint,
    },
    white: palette.white,
  },
  spacing: (factor) => `${factor * 4}px`,
  shape: {
    borderRadius: 4,
    borderRadii: (factor) => `${factor * 4}px`,
  },
  typography: {
    fontFamily: `"Noto Sans", "Helvetica", "Arial", sans-serif`,
    small: {
      fontSize: '12px',
      fontWeight: 400,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {},
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
          padding: '16px',
          alignItems: 'center',
          '& .MuiAlert-icon': {
            padding: 0,
            height: '16px',
            width: '16px',
            '& svg': {
              height: '16px',
              width: '16px',
            },
          },
          '& .MuiAlert-message': {
            padding: 0,
            color: palette.neutral[800],
            fontSize: '16px',
            lineHeight: '24px',
          },
        },
        outlinedError: {
          backgroundColor: palette.error[50],
          borderColor: palette.error[500],
          '& .MuiAlert-icon': {
            color: palette.error[500],
          },
        },
        outlinedWarning: {
          backgroundColor: palette.warning[50],
          borderColor: palette.warning[500],
          '& .MuiAlert-icon': {
            color: palette.warning[500],
          },
        },
        outlinedInfo: {
          backgroundColor: palette.primary[50],
          borderColor: palette.primary[200],
          '& .MuiAlert-icon': {
            color: palette.primary[500],
          },
        },
        outlinedSuccess: {
          backgroundColor: palette.success[50],
          borderColor: palette.success[500],
          '& .MuiAlert-icon': {
            color: palette.success[500],
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          padding: '4px',
          width: '24px',
          height: '24px',
          borderRadius: '4px',
          '& .MuiSvgIcon-root': {
            fontSize: '16px',
            // marginLeft: '10px'
          },
          '& .MuiPickersArrowSwitcher-root': {
            backgroundColor: 'red !important',
          },
          '& .css-9reuh9-MuiPickersArrowSwitcher-root': {
            backgroundColor: 'red !important',
          },
          // t css-9reuh9-MuiPickersArrowSwitcher-root 
          '&:hover': {
            backgroundColor: palette.neutral[50],
          },
          '&.active': {
            backgroundColor: palette.primary[100],
            color: palette.primary[700],
          },
        },
        sizeLarge: {
          padding: '8px',
          width: '36px',
          height: '36px',
          '& svg': {
            width: '20px',
            height: '20px',
          },
        },
        text: {
          '&:hover': {
            backgroundColor: 'transparent',
            color: palette.primary[600],
          },
        },
        colorSecondary: {
          color: palette.neutral[500],
        },
        outlined: {
          backgroundColor: palette.primary[500],
          border: `1px solid ${palette.neutral[200]}`,
          '&:hover': {
            border: `1px solid ${palette.primary[600]}`,
            backgroundColor: palette.neutral[50],
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        ...genericStyles,
        root: {
          fontWeight: 600,
          borderRadius: '4px',
          padding: '7px 12px',
          textTransform: 'none',
          boxShadow: 'none',
          fontSize: '14px',
          lineHeight: '20px',
          '&.Mui-disabled': {
            cursor: 'not-allowed',
          },
        },
        outlinedSecondary: {
          backgroundColor: palette.background.default,
          borderColor: palette.neutral[200],
          color: palette.neutral[500],
          '&:hover': {
            backgroundColor: palette.neutral[50],
            borderColor: palette.neutral[200],
            color: palette.neutral[500],
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '4px',
          height: 'auto',
          '& .MuiChip-label': {
            fontSize: '12px',
            fontWeight: 400,
            padding: '2px 8px',
          },
          '& .MuiChip-deleteIcon': {
            marginLeft: '0',
            color: palette.neutral[500],
            height: '12px',
            width: '12px',
            '&:hover': {
              color: palette.neutral[700],
            },
          },
        },
        outlined: {
          backgroundColor: '#F8F9FC',
          borderColor: '#E7EAF3',
          color: '#6B6F80',
          '&:hover': {
            backgroundColor: '#F8F9FC',
          },
        },
        outlinedPrimary: {
          backgroundColor: palette.variables.primaryLightBg,
          borderColor: palette.variables.primaryLightBorder,
          color: palette.variables.primaryColor,
          '&:hover': {
            backgroundColor: palette.primary[100],
          },
        },
        outlinedError: {
          backgroundColor: palette.error[50],
          borderColor: palette.error[200],
          color: palette.error[500],
          '&:hover': {
            backgroundColor: palette.error[100],
          },
        },
        outlinedSuccess: {
          backgroundColor: palette.success[50],
          borderColor: palette.success[200],
          color: palette.success[500],
          '&:hover': {
            backgroundColor: palette.success[100],
          },
        },
        outlinedWarning: {
          backgroundColor: palette.warning[50],
          borderColor: palette.warning[200],
          color: palette.warning[500],
          '&:hover': {
            backgroundColor: palette.warning[100],
          },
        },
        outlinedSecondary: {
          backgroundColor: palette.neutral[50],
          borderColor: palette.neutral[200],
          color: palette.neutral[900],
          '&:hover': {
            backgroundColor: palette.neutral[100],
          },
        },
        filledPrimary: {
          backgroundColor: palette.primary[700],
          color: palette.white,
          '&:hover': {
            backgroundColor: palette.primary[800],
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontSize: '12px',
          fontWeight: 400,
          lineHeight: '16px',
          color: palette.neutral[800],
          margin: '4px 0',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInputBase-root': {
            padding: '0',
            borderRadius: '4px',
            backgroundColor: palette.background.default,
            '&.MuiInputBase-sizeSmall': {
              '& .MuiOutlinedInput-input': {
                padding: '5px 16px',
                height: '20px',
              },
            },
            '&.MuiInputBase-sizeLarge': {
              '& .MuiOutlinedInput-input': {
                padding: '12px 16px',
              },
            },
            '& .MuiInputAdornment-positionStart': {
              marginLeft: '10px',
              marginRight: '-14px',
              paddingRight: '10px',
            },
            '& .MuiInputAdornment-positionEnd': {
              marginLeft: '0',
              marginRight: '10px',
              paddingLeft: '10px',
            },
            '&.MuiInputBase-fullWidth': {
              width: '100%',
            },
            '&:hover fieldset': {
              borderColor: palette.primary[600],
              borderRadius: '4px',
            },
            '&.Mui-focused': {
              borderColor: palette.primary[600],
              backgroundColor: palette.primary[50],
            },
            '&.Mui-error': {
              borderColor: palette.error[500],
            },
            '&.Mui-disabled fieldset': {
              borderColor: palette.neutral[200],
              cursor: 'not-allowed',
            },
            '&.Mui-disabled': {
              backgroundColor: palette.neutral[100],
            },
            '&.Mui-disabled input': {
              cursor: 'not-allowed',
            },
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.neutral[200],
            transition: 'border-color 0.2s ease-in-out',
          },
          '& .MuiOutlinedInput-input': {
            padding: '8px 16px',
            outline: 'none',
            borderColor: palette.neutral[200],
            fontSize: '14px',
            lineHeight: '20px',
            height: '20px',
          },
          '& .MuiInputBase-input': {
            color: palette.text.primary,
            '&::placeholder': {
              color: palette.text.secondary,
              opacity: 1,
            },
            '&:disabled': {
              color: palette.text.disabled,
              WebkitTextFillColor: palette.text.disabled,
            },
          },
          '& .MuiFormHelperText-root': {
            '&.Mui-error': {
              color: palette.error[500],
            },
          },
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: {
          padding: '8px',
          '&:hover': {
            // backgroundColor: palette.primary[800],
          },
          '&.Mui-checked .MuiSvgIcon-root': {
            color: palette.primary[700],
            // backgroundColor: palette.primary[800],
          },
          '&.Mui-disabled': {
            color: palette.neutral[200],
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          padding: '8px',
          color: palette.neutral[800],
          '&.Mui-checked': {
            color: palette.primary[700],
            '&:hover': {
              // backgroundColor: palette.primary[50],
            },
            '& .MuiSvgIcon-root': {
              fill: palette.primary[700],
            },
          },
          '&.Mui-disabled': {
            color: palette.neutral[200],
          },
          '& .MuiSvgIcon-root': {
            fontSize: '20px',
            fill: palette.primary[700],
          },
          '&.MuiCheckbox-sizeLarge': {
            '& .MuiSvgIcon-root': {
              width: '20px',
              height: '20px',
            },
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          marginLeft: '0',
          marginRight: '0',
          '& .MuiTypography-root.MuiFormControlLabel-label': {
            fontSize: '14px',
            lineHeight: '20px',
            letterSpacing: '-0.25px',
            color: palette.neutral[800],
            '&.Mui-disabled': {
              color: palette.neutral[400],
            },
            '&.MuiFormControlLabel-sizeLarge': {
              fontSize: '16px',
              lineHeight: '20px',
            },
          },
        },
        asterisk: {
          '&.MuiFormControlLabel-asterisk': {
            color: palette.error[500],
            marginLeft: '2px',
          },
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          '& .MuiPaginationItem-root': {
            margin: '0 4px',
            borderRadius: '4px',
            color: palette.neutral[800],
            '&:hover': {
              backgroundColor: palette.neutral[50],
            },
            '&.Mui-selected': {
              backgroundColor: palette.primary[700],
              color: palette.white,
              '&:hover': {
                backgroundColor: palette.primary[800],
              },
            },
            '&.Mui-disabled': {
              color: palette.neutral[300],
            },
            '&.MuiPaginationItem-sizeSmall': {
              width: '24px',
              minWidth: '24px',
              height: '24px',
              minHeight: '24px',
            },
          },
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          backgroundColor: palette.neutral[100],
          borderRadius: '4px',
          height: '8px',
        },
        bar: {
          borderRadius: '4px',
        },
        colorPrimary: {
          backgroundColor: palette.neutral[100],
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.primary[700],
          },
        },
        colorSecondary: {
          backgroundColor: palette.neutral[100],
          '& .MuiLinearProgress-bar': {
            backgroundColor: palette.cornflower[500],
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          '& .MuiSelect-select': {
            padding: '8px 16px',
            fontSize: '14px',
            lineHeight: '20px',
            minHeight: '20px',
            backgroundColor: palette.background.default,
            paddingRight: '40px !important',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.neutral[200],
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.primary[600],
            borderWidth: '1px',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.primary[600],
          },
          '&.Mui-disabled': {
            backgroundColor: palette.neutral[100],
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: palette.neutral[200],
            },
          },
          '&.MuiInputBase-sizeLarge': {
            '& .MuiSelect-select': {
              padding: '10px 16px',
              fontSize: '14px',
              lineHeight: '24px',
            },
          },
          '&.MuiInputBase-sizeSmall': {
            '& .MuiSelect-select': {
              padding: '5px 16px',
              fontSize: '12px',
              lineHeight: '20px',
            },
          },
        },
        icon: {
          right: '12px',
          top: 'calc(50% - 0.5em)',
          position: 'absolute',
          pointerEvents: 'none',
          color: palette.neutral[500],
        },
      },
    },
    MuiStepper: {
      styleOverrides: {
        root: {
          padding: 0,
        },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        root: {
          '& .MuiStepLabel-label': {
            fontSize: '14px',
            lineHeight: '20px',
            color: palette.neutral[500],
            marginTop: '8px',
            '&.Mui-active': {
              color: palette.primary[700],
              fontWeight: 600,
            },
            '&.Mui-completed': {
              color: palette.primary[800],
              fontWeight: 600,
            },
          },
        },
        iconContainer: {
          paddingRight: '12px',
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          width: '32px',
          height: '32px',
          color: palette.background.default,
          border: `1px solid ${palette.neutral[200]}`,
          borderRadius: '50%',
          '& .MuiStepIcon-text': {
            fill: palette.neutral[600],
          },
          '&.Mui-active': {
            color: palette.background.default,
            borderColor: palette.primary[600],
            '& .MuiStepIcon-text': {
              fill: palette.primary[600],
            },
          },
          '&.Mui-completed': {
            color: palette.primary[700],
          },
        },
        text: {
          fill: palette.white,
          fontSize: '12px',
          fontWeight: 600,
        },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        root: {
          top: '16px',
          color: palette.neutral[600],
        },
        line: {
          borderColor: palette.neutral[200],
        },
      },
    },
  },
});

export default theme;
