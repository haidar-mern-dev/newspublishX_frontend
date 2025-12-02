import { Box, CircularProgress, Grid } from "@mui/material";
import PropTypes from "prop-types";
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { toast } from 'sonner';
import { endPoints } from "../../../api/endpoints";
import { getApiCallSafe, postApiCallSafe } from "../../../api/methods";
import {
  setDropdownCountriesList,
  setDropdownSectionList
} from "../../../store/actions/dropdownActions";
import ReusableModal from "../../common/ReusableModal";
import TableComponent from "../../common/TableComponent";
import { CustomButton, CustomSelect } from "../../ui";

const AddMore = ({ isModalOpen, setIsModalOpen, story_id, }) => {
  const { countries = [], sections = [], } = useSelector((state) => state.dropdown.dropdownData);
  const dispatch = useDispatch();
  const [subSection, setSubSection] = useState([]);
  const [formValues, setFormValues] = useState({
    subsection: '',
    section: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [subLoading, setSubLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  // const [pagination, setPagination] = useState([]);

  const handleSelectChange = (field, value) => {
    setFormValues((prevValues) => {
      // If section changes, reset subSection
      if (field === 'section') {
        return { ...prevValues, section: value, subSection: '' };
      }
      return { ...prevValues, [field]: value };
    });
  };

  const fetchArticleMultiSection = async () => {
    setLoading(true);
    const response = await getApiCallSafe(endPoints.storiesPrepare.storyMultiSections, {
      story_id: story_id,
    });
    if (response?.success) {
      // setPagination(response?.data?.pagination);
      setTableData(response.data?.map((item, index) => ({
        ...item,
        id: index
      })));
    } else {
      toast.error("Failed to fetch Article Multi Section data");
    }
    setLoading(false);
  }


  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      story_id: story_id,
      multi_sections: tableData.map((item) => ({
        country_id: item.country?.cms_country_id,
        section_id: item.section?.SEC_ID,
        subsection_id: item.subsection?.subs_id
      }))
    }
    payload.multi_sections.push({
      country_id: formValues.country.value,
      section_id: formValues.section.value,
      subsection_id: formValues.subsection.value,
    })

    const response = await postApiCallSafe(
      endPoints.storiesPrepare.storyMultiSections,
      payload
    );
    if (response?.success) {
      toast.success('Successfully saved');
      // fetchArticleMultiSection();
      setTableData(response.data);
      setFormValues({
        subsection: '',
        section: '',
        country: '',
      });
    } else {
      toast.error("Something went wrong while adding new Multi Section");
    }
    setLoading(false);

  };

  const handleDelete = async (item) => {
    setLoading(true);
    const newTableData = tableData.filter((data) => data.id !== item.id);
    const payload = {
      story_id: story_id,
      multi_sections: newTableData.map((item) => ({
        country_id: item.country?.cms_country_id,
        section_id: item.section?.SEC_ID,
        subsection_id: item.subsection?.subs_id
      }))
    }
    const response = await postApiCallSafe(
      endPoints.storiesPrepare.storyMultiSections,
      payload
    );
    if (response?.success) {
      toast.success('Successfully saved');
      setTableData(newTableData);
      // fetchArticleMultiSection();
      // setTableData(response.data);
    } else {
      toast.error("Something went wrong while adding new Multi Section");
    }
    setLoading(false);
  }

  const handleReOrder = async (newOrder) => {
    const payload = {
      story_id: story_id,
      multi_sections: newOrder.map((item) => ({
        country_id: item.country?.cms_country_id,
        section_id: item.section?.SEC_ID,
        subsection_id: item.subsection?.subs_id
      }))
    }
    const response = await postApiCallSafe(
      endPoints.storiesPrepare.storyMultiSections,
      payload
    );
    if (response?.success) {
      toast.success('Successfully Update the order');

    } else {
      setTableData(tableData);
      toast.error("Failed to update Multi section actions order");
    }

    // const response = await postApiCallSafe(
    // 	endPoints.admin.reorderMaintenanceManagement,
    // 	{ maintenances: order }
    // );
    // if (response?.success) {
    // 	toast.success("Maintenance Management actions order updated successfully");
    // } else {
    // 	fetchMaintenanceManagement();
    // 	toast.error("Failed to update Maintenance Management actions order");
    // }
  };

  const columns = [
    {
      label: 'Country',
      key: 'country',
      type: 'text',
      render: (row) => row.country?.cms_country_name,
    },
    {
      label: 'Section',
      key: 'section',
      type: 'text',
      render: (row) => row.section?.SEC_NAME,
    },
    {
      label: 'Sub Section',
      key: 'subsection',
      type: 'text',
      render: (row) => row.subsection?.subs_name,
    },
  ];

  const fetchSections = async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getAllSections);
      dispatch(setDropdownSectionList(res.data));
    } catch (error) {
      console.log('something went wrong while fetching section', error);
    }
  };

  const fetchCountriesList = async () => {
    try {
      const res = await getApiCallSafe(endPoints.admin.getCountriesList);
      dispatch(setDropdownCountriesList(res.data));
    } catch (error) {
      console.log('something went wrong while fetching countries', error);
    }
  };

  const fetchSubSection = async () => {

    setSubLoading(true);
    const res = await getApiCallSafe(
      endPoints.storiesPrepare.subsections, {
      channel_ids: [formValues.section.value],
    });
    if (res?.success) {
      setSubSection(res.data);
    } else
      toast.error('something went wrong while fetching sub section');
    setSubLoading(false);
  };


  useEffect(() => {
    if (countries.length === 0) {
      fetchCountriesList();
    }
    if (sections.length === 0) {
      fetchSections();
    }
  }, []);

  useEffect(() => {
    fetchArticleMultiSection();
  }, []);

  useEffect(() => {
    if (formValues.section) {
      fetchSubSection();
    }
  }, [formValues.section]);

  return (
    <ReusableModal
      open={isModalOpen}
      handleClose={() => setIsModalOpen(false)}
      title={"Article Multi Section"}
    >
      <Box className="formPad noPad">
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="300px"
          >
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableComponent
              columns={columns}
              data={tableData}
              hasAction={true}
              hasCheckbox={false}
              onEdit={() => { }}
              onDelete={(item) => {
                handleDelete(item);
              }}
              isEdit={false}
              isMoveable={true}
              hasPagination={false}
              // currentPage={params.page}
              // totalPages={pagination?.total_pages}
              // onPageChange={(event, page) => {
              //   event.preventDefault();
              //   setParams({ ...params, page });
              // }}
              // itemsPerPage={pagination?.per_page}
              // totalItems={pagination?.total_items}
              onRowsReordered={handleReOrder}
            />
            <form onSubmit={handleSave}>
              {/* <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}> */}
              {/* Basic Configuration Fields */}
              <Box
                sx={{
                  display: 'flex',
                  // marginTop: '0 -6px 0 ',
                  mt: 5,
                  width: '100%',
                  flexWrap: 'wrap',
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <CustomSelect
                      isMultiple={false}
                      required={true}
                      label="Country"
                      name="country"
                      value={formValues.country}
                      onChange={(e) => handleSelectChange('country', e.target.value)}
                      options={countries?.map((country) => ({
                        value: country.cms_country_id,
                        label: country.cms_country_name,
                      })) || []}
                    />
                  </Grid>
                  <Grid item xs={12} md={8}>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <CustomSelect
                          isMultiple={false}
                          required={true}
                          label="Section"
                          name="section"
                          value={formValues.section}
                          onChange={(e) => handleSelectChange('section', e.target.value)}
                          options={sections?.map((item) => ({
                            value: item.SEC_ID,
                            label: item.SEC_NAME,
                          }))}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <CustomSelect
                          isMultiple={false}
                          required={true}
                          label="Sub Section"
                          name="subsection"
                          value={formValues.subsection}
                          onChange={(e) => handleSelectChange('subsection', e.target.value)}
                          options={subSection?.map((item) => ({
                            value: item.SEC_ID,
                            label: item.SEC_NAME,
                          }))}
                          disable={subLoading}
                        />
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'end'
                }}>
                <CustomButton
                  variant="contained"
                  color="primary"
                  size="medium"
                  type="submit"
                  disabled={loading}
                >
                  {loading ?
                    <CircularProgress size={24} color="inherit" />
                    :
                    'Add'
                  }
                </CustomButton>
              </Box>
            </form>
          </>
        )}
      </Box>
    </ReusableModal >
  );
};

AddMore.propTypes = {
  isModalOpen: PropTypes.bool.isRequired,
  setIsModalOpen: PropTypes.func.isRequired,
  story_id: PropTypes.any.isRequired,
  onSave: PropTypes.func,
};

export default AddMore;