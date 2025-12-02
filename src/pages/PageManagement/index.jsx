import { Box, ButtonGroup, CircularProgress, Typography } from '@mui/material';
import dayjs from 'dayjs';
import {
  ArrowDownNarrowWide,
  ArrowUpNarrowWide,
  ChevronLeft,
  ChevronRight,
  XCircle,
} from 'lucide-react';
import { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { endPoints } from '../../api/endpoints';
import { getApiCall } from '../../api/methods';
import Header from '../../components/common/Header';
import NoDataFound from '../../components/common/NoDataFound';
import PublicationDateFilter from '../../components/common/PublicationDateFilter';
import PageManagementCard from '../../components/pageManagement/PageManagementCard';
import AddPageAfterModal from '../../components/popups/PageManagement/AddPageAfterModal';
import AdvancedActions from '../../components/popups/PageManagement/AdvancedActions';
import AssignTemplatesDrawer from '../../components/popups/PageManagement/AssignTemplatesDrawer';
import CopyPageToEditionModal from '../../components/popups/PageManagement/CopyPageToEditionModal';
import InDesignVersionModal from '../../components/popups/PageManagement/InDesignVersionModal';
import LogsModal from '../../components/popups/PageManagement/LogsModal';
import PageDeadlineModal from '../../components/popups/PageManagement/PageDeadlineModal';
import PageManagementRightPanel from '../../components/popups/PageManagement/PageManagementRightPanel';
import PostDownloadModal from '../../components/popups/PageManagement/PostDownloadModal';
import SetPageNameModal from '../../components/popups/PageManagement/SetPageNameModal';
import {
  CustomButton,
  CustomGridToggle,
  CustomIconButton,
  CustomSelect,
} from '../../components/ui';
import { PATHS } from '../../routes/routePaths';
import { fetchDropdownData } from '../../store/actions/dropdownActions';
import palette from '../../theme/palette';
import { DUMMY_PAGE_PLAN_ACTIONS } from '../../utils/constants';

import AddPagesToPlan from './modals/AddPagesToPlan';
import BlukLoadMaquette from './modals/BlukLoadMaquette';
import DeletePages from './modals/DeletePages';
import ExportPagePlan from './modals/ExportPagePlan';
import FullPlanLogs from './modals/FullPlanLogs';
import LoadMaquette from './modals/LoadMaquette';
import MergePages from './modals/MergePages';
import MovePages from './modals/MovePages';
import PageDeadline from './modals/PageDeadline';
import RemovePagesFromPlan from './modals/RemovePagesFromPlan';
import ResetPlanDocumentSize from './modals/ResetPlanDocumentSize';
import SaveAsMaquette from './modals/SaveAsMaquette';
import SwapPages from './modals/SwapPages';
import SyncPages from './modals/SyncPages';

const PageManagement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const breadcrumbs = [
    { label: 'Print', to: PATHS.ADMIN_PAGE },
    { label: 'Page Management', to: PATHS.PAGE_MANAGEMENT },
  ];

  const [listStyle, setListStyle] = useState('grid');
  const [selectedPages] = useState([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [hasPrevPage, setHasPrevPage] = useState(false);
  const [advancedActionsOpen, setAdvancedActionsOpen] = useState(false);
  const [pageDealineOpen, setPageDealineOpen] = useState(false);
  const [pageLogsOpen, setPageLogsOpen] = useState(false);
  const [postDownloadOpen, setPostDownloadOpen] = useState(false);
  const [addPageAfterOpen, setAddPageAfterOpen] = useState(false);
  const [copyPageToEditionOpen, setCopyPageToEditionOpen] = useState(false);
  const [inDesignVersionOpen, setInDesignVersionOpen] = useState(false);
  const [setPageNameOpen, setSetPageNameOpen] = useState(false);
  const [assignTemplatesOpen, setAssignTemplatesOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageData, setPageData] = useState([]);
  const [action, setAction] = useState(null);
  const [actionModal, setActionModal] = useState(false);
  const [topMargin, setTopMargin] = useState(false);

  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  const [filterData, setFilterData] = useState({
    channel: '',
    date: '',
    sort: 'ASC',
    page: 1,
    limit: 10,
  });

  const [managmentInfoToggle, setManagmentInfoToggle] = useState(false);

  const pageOptions = [
    { value: '1', label: 'Page Number' },
    { value: '2', label: 'Section' },
    { value: '3', label: 'Status' },
    { value: '4', label: 'Last Checked Out By' },
    { value: '5', label: 'Last Accessed' },
    { value: '6', label: 'Deadline' },
    { value: '7', label: 'PDF' },
  ];

  const fetchPageData = async () => {
    // Don't fetch data if no channel or date is selected
    if (!filterData.channel || !filterData.date) {
      setPageData([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const response = await getApiCall(
        endPoints.pageManagement.getPageManagement,
        {
          channel_id: filterData.channel?.value || '',
          date: filterData.date,
          sort_order: filterData.sort,
          page: filterData.page,
        },
        true
      );
      if (response) {
        setPageData(response.data);
        setHasNextPage(!!response.pagination.next_page_url);
        setHasPrevPage(!!response.pagination.prev_page_url);
      }
    } catch (error) {
      console.log(error);
      setPageData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChannelChange = (selectedChannel) => {
    setFilterData({ ...filterData, channel: selectedChannel });
    console.log(selectedChannel, "selectedChannel")
  };

  const handleDateChange = (selectedDate) => {
    setFilterData({
      ...filterData,
      date: selectedDate ? dayjs(selectedDate).format('YYYY-MM-DD') : '',
    });
  };

  const handleSortChange = () => {
    setFilterData({
      ...filterData,
      sort: filterData.sort === 'ASC' ? 'DESC' : 'ASC',
    });
  };

  const handleNextPage = () => {
    if (hasNextPage) {
      setFilterData({
        ...filterData,
        page: filterData.page + 1,
      });
    }
  };

  const handlePrevPage = () => {
    if (hasPrevPage) {
      setFilterData({
        ...filterData,
        page: filterData.page - 1,
      });
    }
  };

  const handleResetFilters = () => {
    setFilterData({
      channel: '',
      date: '',
      sort: 'ASC',
      page: 1,
      limit: 10,
    });
  };

  useEffect(() => {
    fetchPageData();
  }, [filterData.channel, filterData.date, filterData.sort, filterData.page]);

  useEffect(() => {
    if (!dropdownData.channels || dropdownData.channels?.length === 0) {
      dispatch(fetchDropdownData());
    }
  }, []);

  const channelOptions =
    dropdownData.channels?.map((channel) => ({
      value: channel.PUB_ID,
      label: channel.PUB_NAME,
    })) || [];

  const handleOptionClick = (option, widgetId) => {
    console.log({ option, widgetId });

    switch (option) {
      case 'Deadline':
        setPageDealineOpen(true);
        break;
      case 'Logs':
        setPageLogsOpen(true);
        break;
      case 'Post Download':
        setPostDownloadOpen(true);
        break;
      case 'Add Pages After This Page':
        setAddPageAfterOpen(true);
        break;
      case 'Copy Page To Edition':
        setCopyPageToEditionOpen(true);
        break;
      case '*InDesign_Versions':
        setInDesignVersionOpen(true);
        break;
      case 'Paperless workflow':
        navigate(PATHS.PAPERLESS_MANAGEMENT);
        break;
      case 'Set Page Name':
        setSetPageNameOpen(true);
        break;
      case 'Assign Template':
        setAssignTemplatesOpen(true);
        break;
      default:
        console.log('No action for this option');
    }
  };
  return (
    <Fragment>
      <Header title="Page Management" breadcrumbs={breadcrumbs}></Header>
      <Box display="flex">
        <Box width={'100%'}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 2,
              mb: 6,
              flexWrap: 'wrap',
            }}
          >
            {selectedPages.length > 0 ? (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  flexWrap: 'wrap',
                }}
              >
                <CustomSelect
                  name="selected-pages"
                  id="selected-pages"
                  options={selectedPages.map((page) => ({
                    label: page.name,
                    value: page.id,
                  }))}
                  onChange={(e) => {
                    console.log(e);
                  }}
                />
                <CustomIconButton sx={{ backgroundColor: palette.neutral[50] }}>
                  <XCircle />
                </CustomIconButton>
              </Box>
            ) : (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <PublicationDateFilter
                  publications={channelOptions}
                  selectedPublication={filterData.channel}
                  selectedDate={filterData.date}
                  onPublicationChange={handleChannelChange}
                  onDateChange={handleDateChange}
                  setTopMargin={setTopMargin}
                />
                <ButtonGroup
                  sx={{
                    backgroundColor: palette.background.default,
                    border: `1px solid ${palette.neutral[200]}`,
                    borderRadius: '4px',
                    padding: '3px',
                    gap: 2,
                    mt: topMargin ? 7.5 : 0,
                  }}
                >
                  <CustomIconButton
                    // sx={{}}
                    color="secondary"
                    onClick={handlePrevPage}
                    disabled={!hasPrevPage}
                    sx={{
                      opacity: hasPrevPage ? 1 : 0.5,
                      cursor: hasPrevPage ? 'pointer' : 'not-allowed',
                      height: '20px !important',
                    }}
                  >
                    <ChevronLeft size={16} />
                  </CustomIconButton>
                  <CustomIconButton
                    color="secondary"
                    // size='small'
                    onClick={handleNextPage}
                    disabled={!hasNextPage}
                    sx={{
                      opacity: hasNextPage ? 1 : 0.5,
                      cursor: hasNextPage ? 'pointer' : 'not-allowed',
                      height: '20px !important',
                    }}
                  >
                    <ChevronRight />
                  </CustomIconButton>
                </ButtonGroup>
                <CustomSelect
                  size="small"
                  options={pageOptions}
                  // onChange={handlePageChange}
                  value={{ value: '4', label: 'Last Checked Out By' }}
                  placeholder="Page"
                  minWidth={150}
                  sx={{ mt: topMargin ? 7.5 : 0 }}
                />
              </Box>
            )}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                mt: topMargin ? 7.5 : 0,
              }}
            >
              <CustomButton
                size="small"
                onClick={() => setAdvancedActionsOpen(true)}
              >
                Advanced Plan
              </CustomButton>

              <CustomSelect
                id="page-plan-actions"
                size="small"
                options={DUMMY_PAGE_PLAN_ACTIONS}
                onChange={(e) => {
                  console.log(e);
                  setAction(e.target.value);
                  setActionModal(true);
                }}
                value={action}
                placeholder="Page Plan Actions"
                minWidth={200}
              />
              <CustomIconButton
                sx={{ height: '20px !important' }}
                color="secondary"
                onClick={handleSortChange}
              >
                {filterData.sort === 'asc' ? (
                  <ArrowUpNarrowWide />
                ) : (
                  <ArrowDownNarrowWide />
                )}
              </CustomIconButton>
              <CustomGridToggle
                size="small"
                listStyle={listStyle}
                setListStyle={setListStyle}
              />
            </Box>
          </Box>

          {loading ? (
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                py: 10,
                textAlign: 'center',
                backgroundColor: palette.background.paper,
                borderRadius: 2,
                minHeight: '300px',
              }}
            >
              <CircularProgress size={48} />
              <Typography variant="body1" color="text.secondary">
                Loading page data...
              </Typography>
            </Box>
          ) : pageData?.length > 0 ? (
            <Box
              sx={{
                display: listStyle === 'grid' ? 'grid' : 'flex',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                flexWrap: 'wrap',
                gap: 6,
              }}
            >
              {pageData.map((item, index) => (
                <PageManagementCard
                  listStyle={listStyle}
                  setManagmentInfoToggle={setManagmentInfoToggle}
                  item={item}
                  key={index}
                  onOptionSelect={(option) => handleOptionClick(option, item)}
                />
              ))}
            </Box>
          ) : (
            <NoDataFound
              title="No items found"
              description="There are no pages matching your current filters. Try changing the publication, date, or other criteria."
              onButtonClick={handleResetFilters}
            />
          )}
        </Box>

        {managmentInfoToggle && (
          <Box className="ai-right-box">
            <PageManagementRightPanel
              setManagmentInfoToggle={setManagmentInfoToggle}
            />
          </Box>
        )}
      </Box>

      {advancedActionsOpen && (
        <AdvancedActions
          open={advancedActionsOpen}
          handleClose={() => setAdvancedActionsOpen(false)}
        />
      )}
      {pageDealineOpen && (
        <PageDeadlineModal
          open={pageDealineOpen}
          handleClose={() => setPageDealineOpen(false)}
        />
      )}
      {pageLogsOpen && (
        <LogsModal
          open={pageLogsOpen}
          handleClose={() => setPageLogsOpen(false)}
        />
      )}
      {postDownloadOpen && (
        <PostDownloadModal
          open={postDownloadOpen}
          handleClose={() => setPostDownloadOpen(false)}
        />
      )}
      {addPageAfterOpen && (
        <AddPageAfterModal
          open={addPageAfterOpen}
          handleClose={() => setAddPageAfterOpen(false)}
        />
      )}
      {copyPageToEditionOpen && (
        <CopyPageToEditionModal
          open={copyPageToEditionOpen}
          handleClose={() => setCopyPageToEditionOpen(false)}
        />
      )}
      {inDesignVersionOpen && (
        <InDesignVersionModal
          open={inDesignVersionOpen}
          handleClose={() => setInDesignVersionOpen(false)}
        />
      )}
      {setPageNameOpen && (
        <SetPageNameModal
          open={setPageNameOpen}
          handleClose={() => setSetPageNameOpen(false)}
        />
      )}
      {assignTemplatesOpen && (
        <AssignTemplatesDrawer
          open={assignTemplatesOpen}
          handleClose={() => setAssignTemplatesOpen(false)}
        />
      )}
      {actionModal && (
        <>
          <AddPagesToPlan
            isModalOpen={actionModal && action.value === 'add_pages_to_plan'}
            setIsModalOpen={setActionModal}
          />
          <SwapPages
            isModalOpen={actionModal && action.value === 'swap_pages'}
            setIsModalOpen={setActionModal}
          />
          <FullPlanLogs
            isModalOpen={actionModal && action.value === 'full_plan_logs'}
            setIsModalOpen={setActionModal}
          />
          <ExportPagePlan
            isModalOpen={actionModal && action.value === 'export_page_plan'}
            setIsModalOpen={setActionModal}
          />
          <BlukLoadMaquette
            isModalOpen={actionModal && action.value === 'bulk_load_maquette'}
            setIsModalOpen={setActionModal}
          />
          <LoadMaquette
            isModalOpen={actionModal && action.value === 'load_maquette'}
            setIsModalOpen={setActionModal}
          />
          <PageDeadline
            isModalOpen={actionModal && action.value === 'page_deadline'}
            setIsModalOpen={setActionModal}
          />
          <ResetPlanDocumentSize
            isModalOpen={
              actionModal && action.value === 'reset_plan_document_size'
            }
            setIsModalOpen={setActionModal}
          />
          <SyncPages
            isModalOpen={actionModal && action.value === 'sync_to'}
            setIsModalOpen={setActionModal}
          />
          <DeletePages
            isModalOpen={actionModal && action.value === 'delete_single_page'}
            setIsModalOpen={setActionModal}
          />
          <RemovePagesFromPlan
            isModalOpen={
              actionModal && action.value === 'remove_pages_from_plan'
            }
            setIsModalOpen={setActionModal}
          />
          <MovePages
            isModalOpen={actionModal && action.value === 'move_pages'}
            setIsModalOpen={setActionModal}
          />
          <MergePages
            isModalOpen={actionModal && action.value === 'merge_pages'}
            setIsModalOpen={setActionModal}
          />
          <SaveAsMaquette
            isModalOpen={actionModal && action.value === 'save_as_maquette'}
            setIsModalOpen={setActionModal}
          />
        </>
      )}
    </Fragment>
  );
};

export default PageManagement;
