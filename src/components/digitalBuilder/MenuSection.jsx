import { Box, Button, Typography } from '@mui/material';
import { Plus } from 'lucide-react';
import React, { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import {
  getRelatedSections,
  getRelatedSubsections,
} from '../../api/digitalBuilder';
import MainSideDrawer from '../common/MainSideDrawer';
import AddSectionModal from '../popups/DigitalBuilder/AddSectionModal';
import * as UiComponents from '../ui';

const MenuSection = ({ handleDrawerClose }) => {
  const tabItems = ['Main Sections', 'Sub Section'];
  const [activeTab, setActiveTab] = React.useState(0);
  const [selectedSections, setSelectedSections] = useState([]);
  const [selectedSubsections, setSelectedSubsections] = useState([]);
  const [selectAllCheckedSection, setSelectAllCheckedSection] = useState(false);
  const [addSectionModal, setAddSectionModal] = useState(true);
  const [selectAllCheckedSubsection, setSelectAllCheckedSubsection] =
    useState(false);
  const [sections, setSections] = useState([]);
  const [subsections, setSubsections] = useState([]);
  const [loading, setLoading] = useState(false);
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );

  const fetchSections = async () => {
    setLoading(true);
    try {
      const params = {
        channel_id: activeChannelId,
      };
      const [sectionsResponse, subsectionsResponse] = await Promise.all([
        getRelatedSections(params),
        getRelatedSubsections(params),
      ]);

      if (sectionsResponse.success) {
        const mappedSections = sectionsResponse.data.map((item) => ({
          value: item.SEC_ID,
          label: item.SEC_NAME,
        }));
        setSections(mappedSections);
      }

      if (subsectionsResponse.success) {
        const mappedSubsections = subsectionsResponse.data.map((item) => ({
          value: item.subs_id,
          label: item.subs_name,
        }));
        setSubsections(mappedSubsections);
      }
    } catch (error) {
      console.error('Error fetching sections or subsections', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const handleSelectedSubsection = (selectedIds) => {
    setSelectedSubsections(selectedIds);
  };
  const handleSelectedSection = (selectedIds) => {
    setSelectedSections(selectedIds);
  };

  const handleSelectAll = () => {
    if (selectAllCheckedSection) {
      setSelectedSections([]);
    } else {
      setSelectedSections(sections.map((section) => section.value));
    }
    setSelectAllCheckedSection(!selectAllCheckedSection);
  };
  const handleSelectAllSubsections = () => {
    if (selectAllCheckedSubsection) {
      setSelectedSubsections([]);
    } else {
      setSelectedSubsections(subsections.map((subsection) => subsection.value));
    }
    setSelectAllCheckedSubsection(!selectAllCheckedSubsection);
  };
  return (
    <Fragment>
      <Box className={`left-pannels `}>
        <div className="section-overlay"></div>
        <MainSideDrawer isExpandBtn={false} closeClick={handleDrawerClose}>
          <Box
            mb={3}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="h6" fontWeight={700}>
              Section
            </Typography>
            <Box>
              <Button
                variant="contained"
                color="primary"
                size="medium"
                onClick={() => setAddSectionModal(true)}
                type="button"
                startIcon={<Plus size={16} />}
              >
                Add Section
              </Button>
            </Box>
          </Box>

          <Box>
            <UiComponents.CustomTab
              tabs={tabItems}
              value={activeTab}
              onChange={setActiveTab}
              maxWidth={{ width: '100%' }}
              showScrollButtons={false}
              variant="fullWidth"
            />
            {activeTab === 0 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <UiComponents.CustomCheckbox
                  size="small"
                  edge="start"
                  tabIndex={-1}
                  label={'Select all'}
                  checked={selectAllCheckedSection}
                  onChange={handleSelectAll}
                />

                <Box>
                  <UiComponents.ListWithCheckbox
                    size="large"
                    options={sections}
                    selectedItems={selectedSections}
                    onSelectionChange={handleSelectedSection}
                  />
                </Box>
                <Box mt={3}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    type="button"
                  >
                    Add Sections
                  </Button>
                </Box>
              </Box>
            )}
            {activeTab === 1 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <UiComponents.CustomCheckbox
                  size="small"
                  edge="start"
                  tabIndex={-1}
                  label={'Select all'}
                  checked={selectAllCheckedSubsection}
                  onChange={handleSelectAllSubsections}
                />

                <Box>
                  <UiComponents.ListWithCheckbox
                    size="large"
                    options={subsections}
                    selectedItems={selectedSubsections}
                    onSelectionChange={handleSelectedSubsection}
                  />
                </Box>
                <Box mt={3}>
                  <Button
                    variant="outlined"
                    color="primary"
                    size="large"
                    type="button"
                  >
                    Add Sub Sections
                  </Button>
                </Box>
              </Box>
            )}
          </Box>
        </MainSideDrawer>
      </Box>
      {addSectionModal && (
        <AddSectionModal
          open={addSectionModal}
          handleClose={() => setAddSectionModal(false)}
        />
      )}
    </Fragment>
  );
};

export default MenuSection;
