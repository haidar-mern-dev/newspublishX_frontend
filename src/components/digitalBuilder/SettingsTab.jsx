import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { ChevronRight } from 'lucide-react';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { getGlobalSettingFields } from '../../api/digitalBuilder';
import palette from '../../theme/palette';
import SettingFormSection from './SettingFormSection';

const SettingsTab = ({ settings, isLoading }) => {
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );
  const [expanded, setExpanded] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loadingFormData, setLoadingFormData] = useState(false);

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const handleSectionClick = async (section) => {
    setSelectedSection(section);
    setShowForm(true);
    setLoadingFormData(true);
    try {
      const data = await getGlobalSettingFields({
        channel_id: activeChannelId,
        item_key: section.key,
      });
      setFormData(data.data);
    } catch (error) {
      console.error('Error fetching form data:', error);
    } finally {
      setLoadingFormData(false);
    }
  };

  const handleBackToSettings = () => {
    setShowForm(false);
    setSelectedSection(null);
    setFormData(null);
  };

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box className="leftBarHeader">
        <Typography variant="h3">Global Settings</Typography>
      </Box>
      <Box className="leftBarContent noScrollBar">
        {showForm ? (
          <SettingFormSection
            selectedSection={selectedSection}
            formData={formData}
            loading={loadingFormData}
            handleBackToSettings={handleBackToSettings}
          />
        ) : (
          settings.map((setting) => (
            <Box
              expanded={expanded === setting.title}
              onChange={handleChange(setting.title)}
              key={setting.title}
              sx={{
                padding: '10px',
              }}
            >
              <Typography variant="small" sx={{ color: palette.neutral[500] }}>
                {setting.title}
              </Typography>
              <AccordionDetails>
                {setting.sections.map((section) => (
                  <Box
                    onClick={() => handleSectionClick(section)}
                    key={section.key}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '8px 0',
                      cursor: 'pointer',
                    }}
                  >
                    <Typography variant="body2">{section.title}</Typography>
                    <IconButton edge="end" aria-label="edit" onClick={() => {}}>
                      <ChevronRight size={20} />
                    </IconButton>
                  </Box>
                ))}
              </AccordionDetails>
            </Box>
          ))
        )}
      </Box>
    </>
  );
};

export default SettingsTab;
