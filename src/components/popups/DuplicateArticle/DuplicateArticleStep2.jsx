import { Box, Typography, Alert, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { useEffect, useState, useCallback } from 'react';
import { getSection, getSubSection } from '../../../api/stories';
import { useError } from '../../../contexts/ErrorContext';
import { CustomSelect, CustomInput } from '../../ui';

const DuplicateArticleStep2 = ({
  formik,
  selectedPublication,
  selectedSection,
  selectedStoriesData = [],
}) => {
  const { handleApiError } = useError();

  const [duplicateSectionsOptions, setDuplicateSectionsOptions] = useState([]);
  const [subsections, setSubsections] = useState({});
  const [loading, setLoading] = useState(false);

  const extractStoriesSections = useCallback((storiesData) => {
    if (!storiesData || storiesData.length === 0) return [];
    
    const sections = storiesData
      .map((story) => {
        return {
          sectionId: story?.section_id || story?.SEC_ID || story?.section?.SEC_ID,
          sectionName: story?.section_name || story?.SEC_NAME || story?.section?.SEC_NAME,
          subsectionId: story?.subsection_id || story?.subs_id || story?.subsection?.subs_id,
          subsectionName: story?.subsection_name || story?.subs_name || story?.subsection?.subs_name,
        };
      })
      .filter((s) => s.sectionId);
    
    // Deduplicate sections
    const seen = new Set();
    return sections.filter((s) => {
      const key = `${s.sectionId}-${s.subsectionId || ''}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, []);

  // Fetch allowed sections for publication
  const fetchAllowedSections = useCallback(async (pubId) => {
    if (!pubId) return [];
    try {
      const res = await getSection({ channel_id: [pubId] }, handleApiError);
      if (res?.success) return res.data.map((s) => ({ SEC_ID: s.SEC_ID, SEC_NAME: s.SEC_NAME }));
      return [];
    } catch (err) {
      console.error('Error fetching sections:', err);
      return [];
    }
  }, [handleApiError]);

  // Init
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const [origSections, allowed] = await Promise.all([
        Promise.resolve(extractStoriesSections(selectedStoriesData)),
        fetchAllowedSections(selectedPublication?.value),
      ]);
      const initialMappings = origSections.map((s) => ({
        originalId: s.sectionId,
        originalName: s.sectionName,
        originalSubName: s.subsectionName,
        duplicateSection: { value: s.sectionId, label: s.sectionName },
        subsection: '',
      }));
      formik.setFieldValue('duplicateSections', initialMappings);
      setDuplicateSectionsOptions(allowed);
      setLoading(false);
    };
    if (selectedPublication?.value && selectedStoriesData.length) init();
  }, [selectedPublication, selectedStoriesData, extractStoriesSections, fetchAllowedSections]);

  const fetchSubSections = async (sectionId, idx) => {
    try {
      const res = await getSubSection({ section_id: sectionId }, handleApiError);
      if (res?.success) {
        const opts = res.data.map((s) => ({ value: s.subs_id, label: s.subs_name }));
        setSubsections((p) => ({ ...p, [idx]: opts }));
      }
    } catch (err) {
      console.error('Error fetching subsections:', err);
    }
  };

  const handleDuplicateSectionChange = (idx, newSec) => {
    const upd = [...formik.values.duplicateSections];
    upd[idx] = { ...upd[idx], duplicateSection: newSec, subsection: '' };
    formik.setFieldValue('duplicateSections', upd);
    if (newSec?.value) fetchSubSections(newSec.value, idx);
  };

  const handleSubsectionChange = (idx, newSub) => {
    const upd = [...formik.values.duplicateSections];
    upd[idx] = { ...upd[idx], subsection: newSub };
    formik.setFieldValue('duplicateSections', upd);
  };

  if (loading) {
    return <Box sx={{ display:'flex',justifyContent:'center',alignItems:'center',minHeight:200}}><Typography>Loading section data...</Typography></Box>;
  }
  if (!selectedPublication || !selectedSection) {
    return <Box sx={{display:'flex',justifyContent:'center',alignItems:'center',minHeight:200}}><Alert severity="info">Please complete Step 1 to configure section mappings.</Alert></Box>;
  }

  return (
    <Box sx={{ display:'flex',flexDirection:'column',gap:2 }}>
      {formik.values.duplicateSections?.length ? (
        <Box sx={{ mt:2 }}>
          <Grid container spacing={2}>
            <Grid item xs={4}><Typography fontWeight="bold" variant="subtitle2">*Original Section</Typography></Grid>
            <Grid item xs={4}><Typography fontWeight="bold" variant="subtitle2">*Duplicate Section</Typography></Grid>
            <Grid item xs={4}><Typography fontWeight="bold" variant="subtitle2">Subsection</Typography></Grid>
          </Grid>
          {formik.values.duplicateSections.map((m,idx)=>(
            <Grid container spacing={2} key={idx} sx={{mt:1}}>
              <Grid item xs={4}><CustomInput value={`${m.originalName}${m.originalSubName?` / ${m.originalSubName}`:''}`} disabled fullWidth/></Grid>
              <Grid item xs={4}><CustomSelect value={m.duplicateSection} onChange={(e)=>handleDuplicateSectionChange(idx,e.target.value)} options={duplicateSectionsOptions.map(s=>({value:s.SEC_ID,label:s.SEC_NAME}))} fullWidth/></Grid>
              <Grid item xs={4}><CustomSelect value={m.subsection} onChange={(e)=>handleSubsectionChange(idx,e.target.value)} options={subsections[idx]||[]} disabled={!m.duplicateSection || !subsections[idx]?.length} placeholder={subsections[idx]?.length ? "Select One" : "No subsections available"} fullWidth/></Grid>
            </Grid>
          ))}
        </Box>
      ):<Alert severity="warning">No section information found for selected stories.</Alert>}
    </Box>
  );
};

DuplicateArticleStep2.propTypes = {
  formik: PropTypes.object.isRequired,
  selectedPublication: PropTypes.object,
  selectedSection: PropTypes.object,
  selectedStoriesData: PropTypes.array,
};

export default DuplicateArticleStep2; 