import {
  Container,
  Grid,
  Box,
  ButtonGroup,
  Button,
  Pagination,
  LinearProgress,
} from '@mui/material';
import 'assets/scss/Form.scss';
import { StretchHorizontal, Grid2X2, Table, SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from 'components/common/Header';
import ListFilters from 'components/common/MainListFilters';
import ReusableModal from 'components/common/ReusableModal';
import CustomButton from 'components/form/Button';
import DynamicForm from 'components/form/DynamicForm';
import CreateQrModal from 'components/popups/CreateQrModal';
import FileUploadMetadataModal from 'components/popups/FileUploadMetadataModal';
import ManageFiltersModal from 'components/popups/ManageFiltersModal';
import RevisionLogsModal from 'components/popups/RevisionLogsModal';
import SearchModal from 'components/popups/SearchModal';
import Filters from 'components/storiesList/Filters';
import StoryCard from 'components/storiesList/StoryCard';
import { openPopup, closePopup } from 'store/actions/storiesActions';
import fetchData from 'utils/fetchData';
import serverApi from 'utils/serverApi';
import NoDataFound from '../../components/common/NoDataFound';
import { PATHS } from '../../routes/routePaths';

const NewsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [layout, setLayout] = useState('list');
  const [itemsPerPage] = useState(10); // Items per page
  const [totalPages, setTotalPages] = useState(1);
  const [breadcrumbs, setBreadcrumps] = useState([]);
  const [drawerFormValues, setDrawerFormValues] = useState({});
  const [newsData, setNewsData] = useState([]);
  const [drawerFormFields, setDrawerFormFields] = useState([]);
  const [selectedFilters, setSelectedFilters] = useState();
  const [isLoading, setIsLoading] = useState(true);

  const [createStoryModalOpen, setCreateStoryModalOpen] = useState(false);
  const [createStoryFormFields, setCreateStoryFormFields] = useState([]);
  const [createStoryFormValues, setCreateStoryFormValues] = useState({});
  const popups = useSelector((state) => state.storiesState.popups);
  const functionMap = {
    setNewsData,
    setDrawerFormFields,
    setCreateStoryFormFields,
  };

  const fetchStories = async () => {
    setIsLoading(true);
    if (selectedFilters && selectedFilters.filter_id) {
      const response = await serverApi.helpers.getServerApi(
        'https://np-api.newspublish.org/api/stories',
        {
          method: 'POST',
          data: {
            ...selectedFilters,
            per_page: itemsPerPage, // Items per page
          },
        }
      );
      setNewsData(response.data.data);
      setTotalPages(response.data.pagination.total_pages || 1); // Update total pages based on response
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const apiConfigs = [
      { url: '/json/storiesDrawerFilters.json', action: 'setDrawerFormFields' },
      { url: '/json/createStoryForm.json', action: 'setCreateStoryFormFields' },
      // Add more configurations as needed
    ];

    fetchData(apiConfigs)
      .then((response) => {
        response.forEach(({ action, data }) => {
          const functionToCall = functionMap[action];
          if (functionToCall) {
            functionToCall(data); // Call the function
          } else {
            console.warn(`Function ${action} not found`);
          }
        });
      })
      .catch((error) => {
        console.error('An error occurred while fetching data:', error);
      });
    setBreadcrumps([{ label: 'Stories and Media', to: PATHS.STORIES_LIST }]);
  }, [fetchData]); // Depend only on fetchData and editableFilters

  const handleChangeDrawer = (event) => {
    const { name, value } = event.target;
    setDrawerFormValues((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const toggleFilterDrawer = (open) => {
    console.trace();
    setFilterDrawerOpen(open);
  };

  const saveFilters = (formData) => {
    let updatedFormData = { ...formData };
    if (formData?.channel_id) {
      updatedFormData.channel_id = formData.channel_id[0];
    }
    setSelectedFilters((prevState) => ({
      ...prevState,
      ...updatedFormData,
    }));
    toggleFilterDrawer(false);
  };

  const changeView = (view) => {
    setLayout(view);
  };

  const broadcastActiveTab = (id) => {
    setSelectedFilters((prevState) => ({
      ...prevState,
      page: 1,
      filter_id: id,
    }));
  };

  const handlePageChange = (event, value) => {
    setSelectedFilters((prevState) => ({
      ...prevState,
      page: value,
    }));
  };

  useEffect(() => {
    fetchStories();
  }, [selectedFilters]); // Fetch stories when filters or page changes

  const createStory = (formData) => {
    setCreateStoryFormValues(formData);
    setCreateStoryModalOpen(false);
    serverApi.stories.createStory(formData).then(
      (response) => {
        navigate('/story/316344');
        console.log(response.data);
      },
      (error) => {
        console.error(error);
      }
    );
  };

  const handleChangeItem = (formData) => {
    console.log('Create story', formData);
  };

  const onCancel = () => {
    setCreateStoryModalOpen(false);
  };

  const openedPopup = (modalId) => {
    return popups.includes(modalId);
  };

  const openPopupAction = (modalId) => {
    dispatch(openPopup(modalId));
  };
  const closePopupAction = (modalId) => {
    dispatch(closePopup(modalId));
  };

  return (
    <>
      <FileUploadMetadataModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <RevisionLogsModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <CreateQrModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <SearchModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <ManageFiltersModal
        openPopup={openPopupAction}
        closePopup={closePopupAction}
        openedPopup={openedPopup}
      />
      <Box className={'storiesV2Header'}>
        <Header
          title="Stories and Media"
          breadcrumbs={breadcrumbs}
          openedPopup={openedPopup}
        >
          <Box display={'flex'} alignContent={'center'}>
            as
            <Filters
              toggleFilterDrawer={toggleFilterDrawer}
              filterDrawerOpen={filterDrawerOpen}
              changeView={changeView}
              handleChangeDrawer={handleChangeDrawer}
              drawerFormFields={drawerFormFields}
              drawerFormValues={drawerFormValues}
              onSave={saveFilters}
            ></Filters>
            <CustomButton
              variant="contained"
              color="primary"
              size="large"
              startIcon={<SquarePen size={16} />}
              onClick={() => setCreateStoryModalOpen(true)}
            >
              Create Story
            </CustomButton>
            <ReusableModal
              open={createStoryModalOpen}
              handleClose={() => setCreateStoryModalOpen(false)}
              title="Create Story"
            >
              <Box className="formPad noPad noBg">
                <DynamicForm
                  handleChange={handleChangeItem}
                  formFields={createStoryFormFields}
                  onSave={createStory}
                  initialValues={createStoryFormValues}
                  onCancel={onCancel}
                />
              </Box>
            </ReusableModal>
          </Box>
        </Header>
      </Box>
      <Container sx={{ padding: '0 !important' }} maxWidth="100%">
        <>
          <Filters
            toggleFilterDrawer={toggleFilterDrawer}
            filterDrawerOpen={filterDrawerOpen}
            changeView={changeView}
            handleChangeDrawer={handleChangeDrawer}
            drawerFormFields={drawerFormFields}
            drawerFormValues={drawerFormValues}
            onSave={saveFilters}
          >
            <Box className="viewsIcons">
              <ButtonGroup variant="outlined" aria-label="Loading button group">
                <Button
                  onClick={() => changeView('list')}
                  className={`${layout === 'list' ? 'active' : ''}`}
                >
                  <StretchHorizontal size={18} />
                </Button>
                <Button
                  onClick={() => changeView('grid')}
                  className={`${layout === 'grid' ? 'active' : ''}`}
                >
                  <Grid2X2 size={18} />
                </Button>
                <Button
                  onClick={() => changeView('table')}
                  className={`${layout === 'table' ? 'active' : ''}`}
                >
                  <Table size={18} />
                </Button>
              </ButtonGroup>
            </Box>
          </Filters>
          <Grid container className="tabsAndBody">
            <Grid item sm={3} xs={12}>
              <ListFilters
                editableFilters={true}
                type={'stories'}
                broadcastActiveTab={broadcastActiveTab}
              />
            </Grid>
            <Grid item sm={9} xs={12}>
              {isLoading && <LinearProgress />}
              {newsData.length > 0 && !isLoading && (
                <>
                  <Grid container spacing={4}>
                    {newsData.map((item) => (
                      <Grid item xs={layout === 'list' ? 12 : 6} key={item.id}>
                        <StoryCard
                          key={item.id}
                          data={item}
                          view={layout}
                          shareActions={false}
                          openPopup={openPopupAction}
                          getStoryInfo={() => {}}
                        />
                      </Grid>
                    ))}
                  </Grid>
                  <Box display="flex" justifyContent="center" mt={4}>
                    <Pagination
                      count={totalPages}
                      page={selectedFilters.page}
                      onChange={handlePageChange}
                      color="primary"
                    />
                  </Box>
                </>
              )}
              {newsData && newsData.length === 0 && !isLoading && (
                <NoDataFound
                  title="No items found"
                  description="There are no News matching your current filters. Try changing the publication, date, or other criteria."
                  showButton={false}
                />
              )}
            </Grid>
          </Grid>
        </>
      </Container>
    </>
  );
};

export default NewsList;
