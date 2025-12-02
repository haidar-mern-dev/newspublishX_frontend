import { Box, Container } from '@mui/material';
import 'assets/scss/Filters.scss';
import { PanelLeftClose, PanelRightClose } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';

import 'assets/scss/Form.scss';
import 'assets/scss/StoriesList.scss';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import * as UiComponents from '../../components/ui';
import {
  closeInfoModal,
  toggleSidePanel,
} from '../../store/actions/listActions';
import palette from '../../theme/palette';

import ArchivePanelCard from './ArchivePanelCard';

const ArchivePanel = () => {
  const dispatch = useDispatch();
  // const navigate = useNavigate();
  // const { t } = useTranslation('common');
  const { openedSidePanel } = useSelector((state) => state.list);
  const { breadcrumbs } = useSelector((state) => state.storyArchive);
  // const filters = useSelector((state) => state?.storiesMedia?.filters);
  // const currentPage = useSelector((state) => state.storiesMedia.currentPage);
  // const itemsPerPage = useSelector((state) => state.storiesMedia.itemsPerPage);
  // const activeAddInternalLinksButton = useSelector(
  //   (state) => state.storiesState.setInternalStoryLinks
  // );
  // const statusOptions = useSelector(
  //   (state) => state.dropdown.dropdownData.statuses
  // );
  // const [layout, setLayout] = useState(() => {
  //   return localStorage.getItem('storiesLayout') || 'list';
  // });
  // const popups = useSelector((state) => state.storiesState.popups);

  // const { activeFilterId, subheader } = useSelector((state) => state.list);
  // const { story_id } = useSelector((state) => state.common.activeIds);
  // const [tableData, setTableData] = useState([]);
  const breadCrumbs = breadcrumbs.map((item) => ({ label: item, to: '' }));

  console.log('breadCrumbs', breadCrumbs);

  // = [
  //   { label: 'Storage', to: '' },
  //   { label: 'Images', to: '' },
  // ];

  return (
    <>
      {/* <Box id="headerHeight">
        {showTopbar && (
          <Box className="media-top-head">
            <Box
              className="subheaderLeftTop"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '36px',
              }}
            >
              <Box>
                <Box className="filtersTree">
                  <Breadcrumb
                    breadcrumpsData={subheader?.breadcrumbs}
                    linking={false}
                  />
                </Box>
              </Box>
              <UiComponents.CustomButton
                variant="contained"
                color="primary"
                size="large"
                onClick={() => {
                  setCreateStoryModalOpen(true);
                }}
              >
                {t('create_article', { defaultValue: 'Create Article' })}
              </UiComponents.CustomButton>
            </Box>
          </Box>
        )}
      </Box> */}

      <Container
        sx={{
          height: '100%',
          padding: '0 !important',
          border: `1px solid ${palette.neutral[200]}`,
        }}
        maxWidth="100%"
        className="ar-news-list"
      >
        <>
          <Box
            className="subHeader"
            sx={{
              flexDirection: 'column',
              gap: 2,
              mb: 2,
              alignItems: 'flex-start !important',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <Box className="subheaderLeft" sx={{ flexGrow: 1 }}>
                <Box className="subheaderLeftTop" sx={{ gap: 2 }}>
                  <Box>
                    <UiComponents.CustomIconButton
                      size="large"
                      sx={{
                        height: '44px',
                        width: '44px',
                        padding: '0',
                        border: `1px solid ${palette.neutral[200]}`,
                      }}
                      className="expandLeft"
                      onClick={() => {
                        dispatch(toggleSidePanel());
                        dispatch(closeInfoModal());
                      }}
                    >
                      {openedSidePanel ? (
                        <PanelLeftClose />
                      ) : (
                        <PanelRightClose />
                      )}
                    </UiComponents.CustomIconButton>
                  </Box>
                  <Box sx={{ mt: 2 }}>
                    <Breadcrumbs breadcrumpsData={breadCrumbs} />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box sx={{ p: 4, background: palette.primary[100] }}>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              {Array(5)
                .fill()
                .map((_, index) => (
                  <ArchivePanelCard key={index} />
                ))}
            </Box>
          </Box>
        </>
      </Container>
    </>
  );
};

export default ArchivePanel;
