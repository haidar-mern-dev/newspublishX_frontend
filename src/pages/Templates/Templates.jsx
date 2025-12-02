import { Box, Container } from '@mui/material';
import { Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

import Header from 'components/common/Header';

import TemplatesItem from '../../components/popups/Templates/TemplatesItem';
import TemplatesUploadModal from '../../components/popups/Templates/TemplatesUploadModal';
import TemplateRightPanel from '../../components/templateRightPanel/TemplateRightPanel';
import Filters from '../../components/templatesFilter/Filters';
import * as UiComponents from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { 
  formatTemplateFiltersForBadges, 
  removeTemplateFilter 
} from '../../utils/print/printUtils';

const Templates = () => {
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [templateInfoToggle, setTemplateInfoToggle] = useState(false);
  const [templatesUploadModal, setTemplatesUploadModal] = useState(false);
  const initialFilters = {
    category: {label: 'Templates', value: 'templates'},
    channel_id: null,
    section_id: null,
    page: null,
    templateType: null,
    referenceNo: '',
    description: '',
    name: ''
  };
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    setBreadcrumps([
      { label: 'Print', to: PATHS.STORIES_LIST },
      { label: 'Templates', to: PATHS.TEMPLATES },
    ]);
  }, []); // Depend only on fetchData and editableFilters


  const handleReset = () => {
    setFilters({
      ...initialFilters,
    });
  };

  const handleRemoveFilter = (filterType) => {
    const updatedFilters = removeTemplateFilter(filters, filterType);
    setFilters(updatedFilters);
  };

  const filterBadges = formatTemplateFiltersForBadges(filters);
  

  return (
    <>
      <Header title="Templates" breadcrumbs={breadcrumbs}>
        <Box>
          <UiComponents.CustomButton
            variant="contained"
            color="primary"
            size="large"
            startIcon={<Plus size={16} />}
            onClick={() => setTemplatesUploadModal(true)}
          >
            Upload
          </UiComponents.CustomButton>
        </Box>
      </Header>

      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Box display="flex">
            <Box width={'100%'}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Filters
                setTemplatesUploadModal={setTemplatesUploadModal}
                filters={filters}
                setFilters={setFilters}
                handleReset={handleReset}
              />
              <Box>
                {filterBadges.length > 0 && (
                  <Box
                    sx={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 1,
                      mb: 2,
                      alignItems: 'center',
                    }}
                  >
                    {filterBadges.map((badge) => (
                      <UiComponents.CustomBadge
                        key={`${badge.type}-${badge.key}`}
                        label={badge.label}
                        variant="outlined"
                        color="secondary"
                        size="small"
                        onDelete={() => handleRemoveFilter(badge.type)}
                        extraStyles={{
                          fontSize: '0.75rem',
                          height: '24px',
                          maxWidth: '200px',
                        }}
                      />
                    ))}
                    {filterBadges.length > 0 && (
                      <UiComponents.CustomButton
                        variant="text"
                        color="secondary"
                        size="small"
                        onClick={handleReset}
                        sx={{
                          fontSize: '0.75rem',
                          textDecoration: 'underline',
                          minWidth: 'auto',
                          padding: '2px 8px',
                        }}
                      >
                        Clear All
                      </UiComponents.CustomButton>
                    )}
                  </Box>
                )}
              </Box>
              </Box>
              <Box className="templates-cards">
                <TemplatesItem
                  setTemplateInfoToggle={setTemplateInfoToggle}
                  filters={filters}
                  resetFilters={handleReset}
                />
              </Box>
            </Box>

            {templateInfoToggle && (
              <Box className="ai-right-box">
                <TemplateRightPanel
                  setTemplateInfoToggle={setTemplateInfoToggle}
                  setTemplatesUploadModal={setTemplatesUploadModal}
                />
              </Box>
            )}
          </Box>
        </>
      </Container>

      {templatesUploadModal && (
        <TemplatesUploadModal
          open={templatesUploadModal}
          handleClose={() => setTemplatesUploadModal(false)}
        />
      )}
    </>
  );
};

export default Templates;
