import { AppBar, Box, Toolbar } from '@mui/material';

import {
  ArrowLeftToLine,
  BookMinus,
  LaptopMinimal,
  PenLine,
  Play,
  Smartphone,
  Spline,
  Tablet,
  ExternalLink,
} from 'lucide-react';
import PropTypes from 'prop-types';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomButton from 'components/form/Button';
import { getChannelRouting } from '../../api/digitalBuilder';
import { setMultipleComponentsVisibility } from '../../store/actions/digitalBuilderActions';
import ManageRoutingModal from '../popups/DigitalBuilder/ManageRoutingModal';
import * as UiComponents from '../ui';

const TopBar = ({
  setParentSize,
  parentSize,
  handleExternalLinkClick,
  setDocumentationModal,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [openManageRoutingModal, setOpenManageRoutingModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [routingData, setRoutingData] = useState([]);

  const componentsVisibility = useSelector(
    (state) => state.digitalBuilder.componentsVisibility
  );
  const showPageLayout = !componentsVisibility.iFrame.isVisible;
  const activeChannelId = useSelector(
    (state) => state.digitalBuilder.editingPublication.publication
  );
  const fetchRoutingData = async () => {
    setLoading(true);
    try {
      setOpenManageRoutingModal(true);
      const response = await getChannelRouting({ channel_id: activeChannelId });
      setRoutingData(response.data);
    } catch (error) {
      console.error('Error fetching routing data:', error);
    } finally {
      setLoading(false);
    }
  };
  const handlePageLayout = () => {
    const updatedComponents = {
      leftBar: { isVisible: true },
      iFrame: { isVisible: false },
      pageLayout: { isVisible: true },
    };
    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  const handleIframe = () => {
    const updatedComponents = {
      leftBar: { isVisible: true },
      iFrame: { isVisible: true },
      pageLayout: { isVisible: false },
      editWidget: { isVisible: false },
      addComponentToWidget: { isVisible: false },
      addMenu: { isVisible: false },
      staticArticles: { isVisible: false },
    };

    dispatch(setMultipleComponentsVisibility(updatedComponents));
  };
  useEffect(() => {
    if (openManageRoutingModal) {
      fetchRoutingData();
    }
  }, [openManageRoutingModal]);

  const handleBackBtn = () => {
    const defaultVisibility = {
      topBar: { isVisible: true, data: {} },
      leftBar: { isVisible: true, data: {} },
      iFrame: { isVisible: true, data: {} },
      pageLayout: { isVisible: false, data: {} },
      editWidget: { isVisible: false, data: {} },
      addComponentToWidget: { isVisible: false, data: {} },
      addMenu: { isVisible: false, data: {} },
      staticArticles: { isVisible: false, data: {} },
    };

    const isDefaultVisibility =
      JSON.stringify(componentsVisibility) ===
      JSON.stringify(defaultVisibility);

    if (isDefaultVisibility) {
      navigate('/');
    } else {
      navigate('/digital_builder');
    }

    dispatch(setMultipleComponentsVisibility(defaultVisibility));
  };

  return (
    <>
      <AppBar
        position="fixed"
        className="appBar appBarOverlap"
        color="default"
        sx={{ boxShadow: 'none', borderBottom: '1px solid #ddd' }}
      >
        <Toolbar sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box className="topIcons">
            <CustomButton
              variant="text"
              color="primary"
              onClick={handleBackBtn}
            >
              <ArrowLeftToLine />
            </CustomButton>
          </Box>
          <Box
            className="topIcons"
            sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center' }}
          >
            {!showPageLayout && (
              <>
                <CustomButton
                  variant="text"
                  color="primary"
                  onClick={() => setParentSize('laptop')}
                  className={parentSize === 'laptop' ? 'active' : ''}
                >
                  <LaptopMinimal size={20} />
                </CustomButton>
                <CustomButton
                  active
                  variant="text"
                  color="primary"
                  onClick={() => setParentSize('tablet')}
                  className={parentSize === 'tablet' ? 'active' : ''}
                >
                  <Tablet size={20} />
                </CustomButton>
                <CustomButton
                  variant="text"
                  color="primary"
                  onClick={() => setParentSize('smartphone')}
                  className={parentSize === 'smartphone' ? 'active' : ''}
                >
                  <Smartphone size={20} />
                </CustomButton>
              </>
            )}
            <CustomButton
              variant="text"
              color="primary"
              onClick={handleExternalLinkClick}
            >
              <ExternalLink size={20} />
            </CustomButton>
          </Box>
          <Box
            className="topIcons"
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <UiComponents.CustomIconButton
              size="large"
              variant="text"
              color="secondary"
              className={showPageLayout ? 'active' : ''}
              onClick={handlePageLayout}
              disabled={showPageLayout}
            >
              <PenLine size={20} />
            </UiComponents.CustomIconButton>
            <UiComponents.CustomIconButton
              size="large"
              active
              variant="text"
              color="secondary"
              onClick={() => setDocumentationModal(true)}
            >
              <BookMinus size={20} />
            </UiComponents.CustomIconButton>
            <UiComponents.CustomIconButton
              size="large"
              variant="text"
              color="secondary"
              className={!showPageLayout ? 'active' : ''}
              onClick={handleIframe}
              disabled={!showPageLayout}
            >
              <Play size={20} />
            </UiComponents.CustomIconButton>
            <UiComponents.CustomIconButton
              size="large"
              variant="text"
              color="secondary"
              onClick={() => fetchRoutingData()}
              //onClick={() => setOpenManageRoutingModal(true)}
            >
              <Spline size={20} />
            </UiComponents.CustomIconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <ManageRoutingModal
        open={openManageRoutingModal}
        onClose={() => setOpenManageRoutingModal(false)}
        routingData={routingData}
        loading={loading}
        channelId={activeChannelId}
      />
    </>
  );
};

TopBar.propTypes = {
  setParentSize: PropTypes.func.isRequired,
  parentSize: PropTypes.string.isRequired,
  handleExternalLinkClick: PropTypes.func.isRequired,
  setDocumentationModal: PropTypes.func.isRequired,
};

export default TopBar;
