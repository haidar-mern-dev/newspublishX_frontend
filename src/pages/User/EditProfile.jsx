import {
  Box,
  Card,
  CircularProgress,
  Grid
} from "@mui/material";
import { useFormik } from "formik";
import { Info, Settings, User } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { endPoints } from "../../api/endpoints";
import { putApiCallSafe } from "../../api/methods";
import { CustomButton } from "../../components/ui";
import QuickNavigation from "../../components/ui/CustomQuickNavigation";
import useProfileApi from "../../hooks/useProfileApi";
import { PATHS } from "../../routes/routePaths";
import GeneralInformation from "./components/GeneralInformation";
import PersonalizedSettings from "./components/PersonalizedSettings";
import ProfileHeader from "./components/ProfileHeader";
import UserSettings from "./components/UserSettings";
import ChannelModal from "./EditProfileModal/ChannelModal";
import MoreInfoModal from "./EditProfileModal/MoreInfoModal";
import { initialValues, MapValues, transformValues, validationSchema } from "./profile/formikForm";
import style from './style.module.scss'


const EditProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { language = [] } = useSelector((state) => state.dropdown.dropdownData);
  const {
    channels = [],
    sections = [],
    subSections = [],
    articleStatus = [],
    articlesFlag = [],
    filters = [],
    newsFilters = [],
    allowedHomePageList = [],
    adHosts = [],
    allowedMediaStatuses = [],
    pageStatuses = [],
  } = useSelector((state) => state.dropdown.dropdownDataNonAdmin);

  const [loading, setLoading] = useState(false);
  const [channelModal, setChannelModal] = useState(false);
  const [moreInfoModal, setMoreInfoModal] = useState(false);
  const [expanded, setExpanded] = useState('generalInfo');

  const { 
    fetchLanguage,
    fetchProfileData
  } = useProfileApi();

  const [dropdowns, setDropdowns] = useState({});


  useEffect(() => {
    import('./profile/dropdowns')
      .then(module => {
        setDropdowns(module);
      })
      .catch(() => {
        toast.error('Failed to load dropdown options');
      });
  }, []);

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);
      setLoading(true);
      try {
        const payload = transformValues(values);
        const response = await putApiCallSafe(endPoints.user.updateMyProfile, payload);
        if (response?.success) {
          toast.success('Profile updated successfully');
        } else {
          toast.error('Something went wrong while updating profile');
        }
      } catch {
        toast.error('Error updating profile');
      } finally {
        setSubmitting(false);
        setLoading(false);
      }
    },
  });

  const navItems = useMemo(() => [
    { icon: Info, title: 'General Information', href: '#generalInfo' },
    { icon: User, title: 'User Setting', href: '#userSetting' },
    { icon: Settings, title: 'Personalized Settings', href: '#personalizedSettings' },
  ], []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const cleanHash = hash.replace('#', '');
      setExpanded(cleanHash);
    }
  }, [location]);

  const handleAccordionToggle = useCallback((panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  }, []);

  const handleResetForm = useCallback(() => {
    formik.resetForm();
    navigate(-1);
  }, [formik, navigate]);

  // Handle loading state for initial API requests
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  
  useEffect(() => {
    let timeoutId;
    
    const loadData = async () => {
      try {
        setLoading(true);
        
        timeoutId = setTimeout(() => {
          console.warn('Profile data loading timeout - stopping loader');
          setLoading(false);
        }, 15000);
        
        // Ensure language is fetched first
        if (language?.length === 0) {
          await fetchLanguage();
        }
        
        clearTimeout(timeoutId);
        setInitialLoadComplete(true);
      } catch (error) {
        console.error('Error loading profile data:', error);
        toast.error('Failed to load profile data');
        clearTimeout(timeoutId);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  useEffect(() => {
    // Only fetch profile data when language and other dependencies are available
    // This ensures MapValues has all required data to properly map the profile
    console.log("initialLoadComplete", initialLoadComplete, !formik.isSubmitting, language?.length > 0);
    if (initialLoadComplete && !formik.isSubmitting && language?.length > 0) {
      console.log("inside 123");
      fetchProfileData(
        MapValues,
        formik, 
        [
          language,
          allowedHomePageList,
          adHosts,
          allowedMediaStatuses,
          pageStatuses,
          channels,
          sections,
          articleStatus,
          subSections,
        ]
      );
    } else {
      console.log("inside 456");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialLoadComplete, language?.length, channels?.length, sections?.length, 
      allowedHomePageList?.length, adHosts?.length, allowedMediaStatuses?.length, 
      pageStatuses?.length]);

  console.log("formik", formik);

  return (
    <div style={{ marginTop: "-80px" }}>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <QuickNavigation isProfile={true} title="Quick Navigation" items={navItems} />
          <Box
            sx={{
              position: 'sticky',
              top: '190px',
            }}
          >
            <CustomButton
              sx={{ marginTop: "16px" }}
              fullWidth={true}
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => setChannelModal(true)}
            >
              Choose Channel
            </CustomButton>
            <CustomButton
              sx={{ marginTop: "16px" }}
              fullWidth={true}
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => setMoreInfoModal(true)}
            >
              More details
            </CustomButton>
            <CustomButton
              sx={{ marginTop: "16px" }}
              fullWidth={true}
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate(PATHS.EDIT_PROFILE_PRIVILEGES)}
            >
              Edit User Privileges
            </CustomButton>
          </Box>
        </Grid>

        <Grid item xs={8}>
          <Box sx={{ position: 'relative', overflowY: 'auto' }}>
            <Box sx={{ overflowY: 'auto', }}>
              <form onSubmit={formik.handleSubmit}>
                <ProfileHeader 
                  style={style} 
                  resetForm={handleResetForm} 
                  navigateBack={() => window.history.back()} 
                />
                {loading ? (
                  <Box
                    className="loader-container"
                    sx={{ textAlign: 'center', padding: '10%' }}
                  >
                    <CircularProgress />
                  </Box>
                ) : (
                  <>
                    <Card
                      sx={{
                        background: "white",
                        padding: "12px 20px",
                        marginBottom: "16px",
                        boxShadow: 'none'
                      }}
                      id="generalInfo"
                    >
                      <GeneralInformation 
                        formik={formik}
                        expanded={expanded}
                        handleAccordionToggle={handleAccordionToggle}
                        language={language}
                        style={style}
                      />
                    </Card >
                    <Card
                      sx={{
                        background: "white",
                        padding: "12px 20px",
                        marginBottom: "16px",
                        boxShadow: 'none'
                      }}
                      id="userSetting"
                    >
                      <UserSettings 
                        formik={formik}
                        expanded={expanded}
                        handleAccordionToggle={handleAccordionToggle}
                        style={style}
                        channels={channels}
                        sections={sections}
                        subSections={subSections}
                        articleStatus={articleStatus}
                        articlesFlag={articlesFlag}
                        filters={filters}
                        newsFilters={newsFilters}
                        allowedHomePageList={allowedHomePageList}
                        adHosts={adHosts}
                        allowedMediaStatuses={allowedMediaStatuses}
                        pageStatuses={pageStatuses}
                        dropdowns={dropdowns}
                      />
                    </Card>
                    <Card
                      sx={{
                        background: "white",
                        padding: "12px 20px",
                        marginBottom: "16px",
                        boxShadow: 'none'
                      }}
                      id="personalizedSettings"
                    >
                      <PersonalizedSettings 
                        formik={formik}
                        expanded={expanded}
                        handleAccordionToggle={handleAccordionToggle}
                        style={style}
                        dropdowns={dropdowns}
                      />
                    </Card>
                  </>
                )}
              </form>
            </Box>
          </Box>
        </Grid>
      </Grid>
      <ChannelModal isModalOpen={channelModal} setIsModalOpen={setChannelModal} />
      {moreInfoModal &&
        <MoreInfoModal
          isModalOpen={moreInfoModal}
          setIsModalOpen={setMoreInfoModal}
        />
      }
    </div>
  );
};

export default EditProfile;
