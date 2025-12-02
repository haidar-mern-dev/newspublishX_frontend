import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import { Box } from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import MuiAccordionSummary, { accordionSummaryClasses } from '@mui/material/AccordionSummary';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import {
  AlignJustify,
  AudioLines,
  ChevronRight,
  CircleCheck,
  Crosshair,
  Globe,
  Hash,
  List,
  MessageSquareText,
  TableCellsSplit,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useState, useRef, createRef, useEffect } from 'react';
import palette from '../../theme/palette';
import * as UiComponents from '../ui';

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(() => ({
  border: `1px solid transparent`,
  '&:not(:last-child)': { borderBottom: 0 },
  '&::before': { display: 'none' },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} />}
    {...props}
  />
))(({ theme }) => ({
  backgroundColor: '',
  flexDirection: 'reverse',
  alignItems: 'center',
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]: {
    transform: 'rotate(-90deg)',
  },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(0),
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    display: 'flex',
    alignItems: 'center',
  },
  ...theme.applyStyles('dark', { backgroundColor: '' }),
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  borderTop: '0px solid rgba(0, 0, 0, .125)',
}));


const iconMap = {
  words_count: <Hash size={15} />,
  paragraphs_count: <List size={15} />,
  audience: <Crosshair size={15} />,
  language: <Globe size={15} />,
  structure: <MessageSquareText size={15} />,
  content: <TableCellsSplit size={15} />,
  tone: <AudioLines size={15} />,
  wording: <AlignJustify size={15} />,
  voice: <AudioLines size={15} />,
};

const AiSettingsAccordion = ({ actionDropDown = [] }) => {
  const [expanded, setExpanded] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState([]);
  const [activeIndexMap, setActiveIndexMap] = useState({});
  const inputRefs = useRef({});

  // initialize refs
  useEffect(() => {
    actionDropDown.forEach((field) => {
      if (field.type !== 'select' && !inputRefs.current[field.key]) {
        inputRefs.current[field.key] = createRef();
      }
    });
  }, [actionDropDown]);

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : null);
    if (newExpanded) {
      setTimeout(() => {
        if (inputRefs.current[panel]?.current) {
          inputRefs.current[panel].current.focus();
        }
      }, 100);
    }
  };

  const handleClick = (index, key) => {
    setActiveIndexMap((prev) => {
      const newIndex = prev[key] === index ? null : index;
      return { ...prev, [key]: newIndex };
    });
    setSelectedFilter((prev) => {
      const isSelected = prev.includes(key);
      const willRemove = activeIndexMap[key] === index;
      if (willRemove) return prev.filter((k) => k !== key);
      if (!isSelected) return [...prev, key];
      return prev;
    });
  };

  const renderInputField = (field) => (
    <input
      type={field.type === 'number' ? 'number' : 'text'}
      ref={inputRefs.current[field.key]}
      placeholder={field.title}
      className="custom-input"
    />
  );

  const renderSelectField = (field) => (
    <Box className="ai-menu-list">
      {field.options.map((opt, idx) => (
        <UiComponents.CustomButton
          key={`${field.key}-${idx}`}
          variant="text"
          color="primary"
          size="small"
          className={`ai-btn-radio ${activeIndexMap[field.key] === idx ? 'active' : ''}`}
          onClick={() => handleClick(idx, field.key)}
        >
          {opt.value}
          <CircleCheck size={15} className="ai-menu-icons" />
        </UiComponents.CustomButton>
      ))}
    </Box>
  );

  const handleClearSelection = () => {
    setSelectedFilter([]);
    setExpanded(null);
    setActiveIndexMap({});
  };

  return (
    <>
      <Box className="ai-seeting-accordians">
        {actionDropDown.map((field) => (
          <Accordion
            key={field.key}
            expanded={expanded === field.key}
            onChange={handleChange(field.key)}
          >
            <AccordionSummary
              aria-controls={`${field.key}d-content`}
              id={`${field.key}d-header`}
              className={`ai-heads ${selectedFilter.includes(field.key) ? 'button-selected' : ''}`}
              expandIcon={<ChevronRight />}
            >
              {iconMap[field.key]}
              <Typography component="span" variant="small">
                {field.title.replace('_', ' ')}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box className="accod-input-outer">
                {field.type === 'select'
                  ? renderSelectField(field)
                  : renderInputField(field)}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
        <Box mt={1} sx={{ textAlign: 'center' }}>
          <UiComponents.CustomButton
            variant="text"
            color="secondary"
            size="small"
            sx={{
              color: palette.neutral[600],
              fontSize: '12px !important',
              fontWeight: '400',
              textDecoration: 'underline',
              '&:hover': { background: 'transparent' },
            }}
            onClick={handleClearSelection}
          >
            Clear Selection
          </UiComponents.CustomButton>
        </Box>
      </Box>
    </>
  );
};

AiSettingsAccordion.propTypes = {
  actionDropDown: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      type: PropTypes.oneOf(['number', 'string', 'select']).isRequired,
      options: PropTypes.arrayOf(
        PropTypes.shape({
          value: PropTypes.string.isRequired,
        })
      ),
    })
  ),
};

export default AiSettingsAccordion;
