import {
  Grid,
  Box,
  CircularProgress,
} from '@mui/material';
import {
  Info,
  Newspaper,
  Settings,
  User,
  ServerCog,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useError } from '../../../../contexts/ErrorContext';
import { useEditChannelManager } from '../../../../hooks/useEditChannelManager';
import Header from '../../../common/Header';
import { CustomButton } from '../../../ui';
import QuickNavigation from '../../../ui/CustomQuickNavigation';

// Import refactored components
import AiSettings from './components/AiSettings';
import AllowedPageStatusSection from './components/AllowedPageStatusSection';
import ArticleSection from './components/ArticleSection';
import CMSSection from './components/CMSSection';
import GeneralInfoSection from './components/GeneralInfoSection';
import NotificationsConfigSection from './components/NotificationsConfigSection';
import PrintSection from './components/PrintSection';
import ReferenceSection from './components/ReferenceSection';
import TemplateSection from './components/TemplateSection';
import { useChannelManagerForm } from './hooks/useChannelManagerForm';

const breadCrumbs = [
  { label: 'Settings', to: '/admin' },
  { label: 'Channel Management ', to: '/publication_manager' },
  { label: 'Edit' },
];

const ChannelManagerEdit = () => {
  const [preview, setPreview] = useState(null);
  const [waterMarkPreview, setWaterMarkPreview] = useState(null);
  const dropdownData = useSelector((state) => state.dropdown.dropdownData);
  
  const {
    channelsType = [],
    channels = [],
    language = [],
    macrosList = [],
    macrosPresetList = [],
    pageStatus = [],
    storyTemplateList = [],
    reTouchImages = [],
    articleStatus = [],
    categoriesStatus = [],
    nPressXTPresetList = [],
    editionList = [],
    documentSizePresetList = [],
    aiStylebooksList = [],
  } = dropdownData;

  const { id } = useParams();
  const { showError } = useError();
  
  const {
    data,
    loading,
    platforms,
    inactiveList,
    activeList,
    setInactiveList,
    moveToActive,
    moveToInactive,
    updateChannelManagerData,
    uploadFile,
    navigateBack,
    updatePlatforms,
  } = useEditChannelManager(id, showError);

  const {
    formik,
    items,
    setItems,
    moveItem,
    handleDelete,
    handleFileChange,
  } = useChannelManagerForm(
    id,
    data,
    channelsType,
    language,
    macrosList,
    macrosPresetList,
    reTouchImages,
    nPressXTPresetList,
    editionList,
    documentSizePresetList,
    aiStylebooksList,
    showError,
    updateChannelManagerData,
    navigateBack,
    uploadFile,
    activeList,
    platforms,
    setPreview,
    setWaterMarkPreview,
  );

  const getNavItems = (platform) => {
    const navItems = [
      { icon: Info, title: 'General', href: '#generalInfo' },
      { icon: Info, title: 'Reference', href: '#reference' },
      ...(platform.cms
        ? [
          { icon: User, title: 'CMS', href: '#CMS' },
          { icon: User, title: 'Notifications Config', href: '#notificationsConfig' },
        ] :
        platform.twitter ? [
          { icon: User, title: 'Twitter', href: '#twitter' },
          { icon: User, title: 'Twitter Credentials', href: '#twitterCredentials' },
        ] :
          platform.fb ? [
            { icon: User, title: 'Facebook', href: '#facebook' },
            { icon: User, title: 'Facebook Credentials', href: '#facebookCredentials' },
          ] :
            platform.sms ? [
              { icon: User, title: 'Sms', href: '#sms' },
              { icon: User, title: 'Sms Configuration', href: '#smsConfiguration' },
            ]
              : [
                { icon: User, title: 'Print', href: '#print' },
                { icon: Newspaper, title: 'Allowed Page Status', href: '#allowedPageStatus' },
              ]),
      { icon: Settings, title: 'Template', href: '#template' },
      { icon: Newspaper, title: 'Article', href: '#allowedArticleStatus' },
      { icon: ServerCog, title: 'Ai Settings', href: '#aiSettings' },
    ];

    return navItems;
  };

  const navItems = getNavItems(platforms);

  useEffect(() => {
    if (pageStatus?.length > 0) {      
      setInactiveList(pageStatus);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageStatus]);

  useEffect(() => {
    if (channelsType && data) {
      const channel = channelsType?.find((item) => item.id === data?.pub_type);
      updatePlatforms(channel);
    }
  }, [channelsType, data, updatePlatforms]);

  const handleTypeChange = (e) => {
    const typeValue = e.target.value.label || '';
    updatePlatforms({ value: typeValue });
    formik.setFieldValue('type', e.target.value);
  };


  return (
    <DndProvider backend={HTML5Backend}>
      <form onSubmit={formik.handleSubmit}>
        <Header title="Edit Channel Manager" breadcrumbs={breadCrumbs}>
          <Box sx={{ display: 'flex', gap: '8px' }}>
            {platforms.cms === true && (
                          <CustomButton
              color="primary"
              onClick={() => {
                navigateBack();
              }}
            >
              Crop Size
            </CustomButton>
          )}
          <CustomButton
            color="primary"
            onClick={navigateBack}
          >
            Cancel
          </CustomButton>
            <CustomButton
              color="primary"
              type="submit"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? 'Saving...' : 'Save'}
            </CustomButton>
          </Box>
        </Header>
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
          <Grid container spacing={8}>
            <Grid item xs={4} elevation={10}>
              <QuickNavigation title="Quick Navigation" items={navItems} />
            </Grid>

            <Grid item xs={8}>
              <Box sx={{ position: 'relative', height: '80vh', overflowY: 'auto' }}>
                <Box sx={{ overflowY: 'auto' }}>
                  <form onSubmit={formik.handleSubmit}>
                    <GeneralInfoSection
                      formik={formik}
                      channelsType={channelsType}
                      platforms={platforms}
                      macrosList={macrosList}
                      macrosPresetList={macrosPresetList}
                      language={language}
                      categoriesStatus={categoriesStatus}
                      onTypeChange={handleTypeChange}
                    />
                    <ReferenceSection
                      formik={formik}
                      platforms={platforms}
                      reTouchImages={reTouchImages}
                    />
                        {platforms.cms && (
                          <>
                        <CMSSection
                          formik={formik}
                          // imageFiles={imageFiles}
                          // imageFilesWater={imageFilesWater}
                          channels={channels}
                          onFileChange={handleFileChange}
                          // onWatermarkChange={handleWatermarkChange}
                          preview={preview}
                          setPreview={setPreview}
                          waterMarkPreview={waterMarkPreview}
                          setWaterMarkPreview={setWaterMarkPreview}
                        />
                        <NotificationsConfigSection formik={formik} />
                          </>
                        )}

                        {platforms.print && (
                      <PrintSection
                        formik={formik}
                        documentSizePresetList={documentSizePresetList}
                        nPressXTPresetList={nPressXTPresetList}
                        editionList={editionList}
                      />
                    )}

                    {!platforms.cms && (
                      <AllowedPageStatusSection
                        inactiveList={inactiveList}
                        activeList={activeList}
                        onMoveToActive={moveToActive}
                        onMoveToInactive={moveToInactive}
                      />
                    )}

                    <TemplateSection
                      formik={formik}
                      storyTemplateList={storyTemplateList}
                    />

                    {/* <AllowedSectionSection
                      formik={formik}
                      items={items}
                      initialItems={initialItems}
                      onItemsChange={(newItems) => setItems(newItems)}
                      onMoveItem={moveItem}
                      onDeleteItem={handleDelete}
                    /> */}

                    <ArticleSection
                      formik={formik}
                      articleStatus={articleStatus}
                    />

                    <AiSettings
                      formik={formik}
                      aiStylebooksList={aiStylebooksList}
                    />
                  </form>
                </Box>
              </Box>
            </Grid>
          </Grid>
        )}
      </form>
    </DndProvider>
  );
};

export default ChannelManagerEdit;
