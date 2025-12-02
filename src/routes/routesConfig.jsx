// src/routes/routesConfig.js

import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import ProgressElement from '../components/common/ProgressElement';
import ProtectedRoute from '../components/ProtectedRoute';
import AdsPlacement from '../pages/Ads/AdsPlacement';
import Trackads from '../pages/Ads/Trackads';
import ViewAd from '../pages/Ads/ViewAd';
import ArticleSocialSharing from '../pages/ArticleSocial/ArticleSocialSharing';
import DigitalBuilderMenuSection from '../pages/DigitalBuilder/DigitalBuilderMenuSection';
import EventsDetailsNew from '../pages/Events/EventsDetailsNew';
import EventsPlan from '../pages/Events/EventsPlan';
import Extractor from '../pages/Extractor/Extractor';
import Integration from '../pages/Integration/Integration';
import Libraries from '../pages/Libraries';
import ManageMaquettes from '../pages/ManageMaquettes';
import ManagePagePrivileges from '../pages/ManagePagePrivileges/ManagePagePrivileges';
import NewsList from '../pages/News/NewsList';
import PublishWindow from '../pages/PublishWindow';
import ArticleReport from '../pages/Reports/ArticleReport';
import AuthorsDetailedReport from '../pages/Reports/authors/AuthorsDetailedReport';
import AuthorsDetailedReport2 from '../pages/Reports/authors/AuthorsDetailedReport2';
import AuthorsEfficiencyReport from '../pages/Reports/authors/AuthorsEfficiencyReport';
import AuthorsProductivityReport from '../pages/Reports/authors/AuthorsProductivityReport';
import PublicationsAuthorsReport from '../pages/Reports/authors/PublicationsAuthorsReport';
import PageProductionEfficiencyReport from '../pages/Reports/PageProductionEfficiencyReport';
import PageProductionReport from '../pages/Reports/PageProductionReport';
import PageProductionReportView from '../pages/Reports/PageProductionReportView';
import Reports from '../pages/Reports/Reports';
import GeneralSectionsEfficiency from '../pages/Reports/sections/GeneralSectionsEfficiency';
import QuizzesReports from '../pages/Reports/sections/QuizzesReports';
import EditAuthor from '../pages/Stories/Contributors/EditAuthor';
import Templates from '../pages/Templates/Templates';
import TemplateTypes from '../pages/TemplateTypes/TemplateTypes';
import TextAmendment from '../pages/TextAmendment/TextAmendment';

import { PATHS } from './routePaths';

const LoginReport = lazy(() =>
  import('../pages/Reports/components/LoginReport')
);
const StoriesReportGenerator = lazy(() =>
  import('../pages/Reports/components/StoriesReportGenerator')
);
const UsersEfficiency = lazy(() =>
  import('../pages/Reports/components/UsersEfficiency')
);
const DashboardPage = lazy(() => import('../pages/Dashboard'));
const LoginPage = lazy(() => import('../pages/Auth/login'));
const DigitalBuilder = lazy(() =>
  import('../pages/DigitalBuilder/DigitalBuilder')
);
const EditWidget = lazy(() => import('../pages/EditorPages/EditWidget'));
const MainList = lazy(() => import('../pages/MainList'));
const StoriesList = lazy(() => import('../pages/Stories/StoriesList'));
const MediaList = lazy(() => import('../pages/Media/MediaList'));
const AdsList = lazy(() => import('../pages/Ads/AdsList'));
const AdDetail = lazy(() => import('../pages/Ads/AdDetail'));
const PageTracker = lazy(() => import('../pages/PageSection/PageTracker'));
const PagesList = lazy(() => import('../pages/PageSection/PagesList'));
const PageEditionsList = lazy(() =>
  import('../pages/PageSection/PageEditionsList')
);
const SharedTimeline = lazy(() => import('../pages/Social/SharedTimeline'));
const AdminPage = lazy(() => import('../pages/Admin/AdminPage'));
const RoleManagement = lazy(() => import('../pages/Roles/RoleManagement'));
const SelectionManagement = lazy(() =>
  import('../pages/Selection/SelectionManagement')
);
const Events = lazy(() => import('../pages/Events/Events'));
const EventDetail = lazy(() => import('../pages/Events/EventDetail'));
const FormBuilder = lazy(() => import('../pages/EditorPages/FormBuilder'));
const CreateAd = lazy(() => import('../pages/Ads/CreateAd'));
const StoryDetail = lazy(() => import('../pages/Stories/StoryDetail'));

const ButtonDemo = lazy(() => import('../pages/DesignElements/ButtonDemo'));
const ImageStatus = lazy(() => import('../pages/Images/ImageStatus'));
const PagePrivileges = lazy(() => import('../pages/PagePrivileges'));
const ManageRolesSection = lazy(() =>
  import('../pages/ManageRolesSection/ManageRolesSection')
);
const ArticleList = lazy(() => import('../pages/Articles/ArticlesList'));
const FormElements = lazy(() => import('../pages/ui/FormElements'));
const AllModals = lazy(() => import('../pages/ui/AllModals'));
const StoryStatus = lazy(() => import('../pages/Stories/StoryStatus'));
const AdStatus = lazy(() => import('../pages/Ads/AdStatus'));
const NewsStatus = lazy(() => import('../pages/News/NewsStatus'));
const EventStatus = lazy(() => import('../pages/Events/EventStatus'));
const PageStatus = lazy(() => import('../components/pageTracker/PageStatus'));
const UserLogs = lazy(() =>
  import('../components/notificationAndLogs/UserLogs')
);
const AdministrationLogs = lazy(() =>
  import('../components/notificationAndLogs/AdministrationLogs')
);
const EmailErrorLogs = lazy(() =>
  import('../components/notificationAndLogs/EmailErrorLogs')
);
const PluginLogs = lazy(() =>
  import('../components/notificationAndLogs/PluginLogs')
);
const CMSLogs = lazy(() => import('../components/notificationAndLogs/CMSLogs'));
const MenuSetting = lazy(() => import('../pages/Menu/MenuSetting'));
const NewsBasketsList = lazy(() =>
  import('../pages/NewsBaskets/NewsBasketsList')
);
const NewsFilters = lazy(() => import('../pages/News/NewsFilters'));
// Print Pages
const PageManagement = lazy(() => import('../pages/PageManagement'));
const PaperlessManagement = lazy(() => import('../pages/PaperlessManagement'));
const ReorderArticles = lazy(() =>
  import('../pages/ui/ReorderArticles/ReorderArticles')
);
const ApiConfiguration = lazy(() =>
  import('../components/administrator/cmsManagement/ApiConfiguration')
);
const UserManagement = lazy(() =>
  import('../components/administrator/users/UserManagement')
);
const Dtp = lazy(() => import('../pages/Admin/dtp'));
const ThirdPartyIntegrationConfig = lazy(() =>
  import('../pages/Admin/ThirdPartyIntegrationConfig')
);
const IssueNumberManagement = lazy(() =>
  import('../pages/Admin/IssueNumberManagement')
);
const About = lazy(() => import('../pages/User/About'));
const EditProfile = lazy(() => import('../pages/User/EditProfile'));
const EditProfilePrivilege = lazy(() =>
  import('../pages/User/EditProfilePrivilege')
);

const Parsers = lazy(() => import('../pages/Admin/Parsers'));

const ClaroJobPanel = lazy(() => import('../pages/Admin/ClaroJobPanel'));

const RichEditorConfig = lazy(() => import('../pages/Admin/RichEditorConfig'));

const UserManagementAddEdit = lazy(() =>
  import('../components/administrator/users/UserManagementAddEdit')
);
const AuthorsManagement = lazy(() =>
  import('../components/administrator/users/AuthorsManagement')
);
const GroupsManagement = lazy(() =>
  import('../components/administrator/users/GroupsManagement')
);

const Clients = lazy(() =>
  import('../components/administrator/adManagement/Clients')
);
const AdTypes = lazy(() =>
  import('../components/administrator/adManagement/AdTypes')
);
const AdPages = lazy(() =>
  import('../components/administrator/adManagement/AdPages')
);
const ManageAdFields = lazy(() =>
  import('../components/administrator/adManagement/ManageAdFields')
);
const AdRepresentative = lazy(() =>
  import('../components/administrator/adManagement/AdRepresentative')
);
const AdProduct = lazy(() =>
  import('../components/administrator/adManagement/AdProduct')
);
const FileUploadExtensions = lazy(() =>
  import('../components/administrator/images/FileUploadExtensions')
);
const ManageRateCard = lazy(() =>
  import('../components/administrator/authorsPayments/ManageRateCard')
);
const NewsManager = lazy(() =>
  import('../components/administrator/news/NewsManager')
);
const ManageFilterPrivilegesNews = lazy(() =>
  import('../components/administrator/news/ManageFilterPrivilegesNews')
);
const ManageFilterPrivilegesStories = lazy(() =>
  import('../components/administrator/stories/ManageFilterPrivilegesStories')
);
const ADHost = lazy(() =>
  import('../components/administrator/configurationAndSettings/ADHost')
);
const ArchiveDelete = lazy(() =>
  import('../components/administrator/configurationAndSettings/ArchiveDelete')
);
const CompanyDetails = lazy(() =>
  import('../components/administrator/configurationAndSettings/CompanyDetails')
);
const BroadcastMessage = lazy(() =>
  import(
    '../components/administrator/configurationAndSettings/BroadcastMessage'
  )
);
const AdAgencies = lazy(() =>
  import('../components/administrator/adManagement/AdAgencies')
);
const AdCategories = lazy(() =>
  import('../components/administrator/adManagement/AdCategories')
);
const AdSizes = lazy(() =>
  import('../components/administrator/adManagement/AdSizes')
);
const SectionsManagement = lazy(() =>
  import('../components/administrator/channels/SectionsManagement')
);
const SubsectionsManagement = lazy(() =>
  import('../components/administrator/channels/SubsectionsManagement')
);
const DocumentSizePresets = lazy(() =>
  import('../components/administrator/printManagement/DocumentSizePresets')
);
const MaintenanceManagement = lazy(() =>
  import(
    '../components/administrator/configurationAndSettings/MaintenanceManagement'
  )
);
const DashboardConfiguration = lazy(() =>
  import('../components/administrator/cmsManagement/DashboardConfiguration')
);
const LanguageManagement = lazy(() =>
  import(
    '../components/administrator/configurationAndSettings/LanguageManagement'
  )
);
const AdfsHosts = lazy(() =>
  import('../components/administrator/configurationAndSettings/AdfsHosts')
);
const ManageContentTypes = lazy(() =>
  import('../components/administrator/contentTypes/ManageContentTypes')
);
const AddEditManageContentTypes = lazy(() =>
  import('../components/administrator/contentTypes/manage-content/AddEditManageContentTypes')
);
const ChannelManager = lazy(() =>
  import('../components/administrator/channels/ChannelManager')
);
const EditChannelManager = lazy(() =>
  import(
    '../components/administrator/channels/channelManagerModal/EditChannelManager'
  )
);
const CropManager = lazy(() =>
  import(
    '../components/administrator/channels/channelManagerModal/CropManager'
  )
);
const CMSDashboard = lazy(() => import('../pages/CmsDashboard'));
const NewsPressRules = lazy(() =>
  import('../components/administrator/configurationAndSettings/NewsPressRules')
);
const ScreensManagement = lazy(() =>
  import(
    '../components/administrator/configurationAndSettings/ScreensManagement'
  )
);
const ImageCMSCategory = lazy(() =>
  import('../components/administrator/media/MediaCMSCategory')
);
const MediaDropboxCategory = lazy(() =>
  import('../components/administrator/media/MediaDropboxCategory')
);
const ManageStoriesFlags = lazy(() =>
  import('../components/administrator/stories/ManageStoriesFlags')
);
const ManageStoryTypes = lazy(() =>
  import('../components/administrator/stories/ManageStoryTypes')
);
const AiAssistant = lazy(() =>
  import('../components/administrator/stories/AiAssistant')
);
const AiStylebook = lazy(() =>
  import('../components/administrator/stories/ai-stylebook/AiStylebook')
);
const AddEditAiStyleBook = lazy(() =>
  import('../components/administrator/stories/ai-stylebook/AddEditAiStyleBook')
);
const ManageStoryCategories = lazy(() =>
  import('../components/administrator/stories/ManageStoryCategories')
);
const NewsBasket = lazy(() => import('../pages/News/NewsBasket'));
const MacrosManager = lazy(() =>
  import('../components/administrator/stories/MacrosManager')
);
const PiPreferences = lazy(() =>
  import('../components/administrator/printManagement/PiPreferences')
);
const EditPiPreferences = lazy(() =>
  import('../components/administrator/printManagement/EditPiPreferences')
);
const PaperlessValidation = lazy(() =>
  import('../pages/PaperlessManagement/PaperlessValidation')
);
const PaperlessComparison = lazy(() =>
  import('../pages/PaperlessManagement/PaperlessComparison')
);
const PaperlessPreview = lazy(() =>
  import('../pages/PaperlessManagement/PaperlessPreview')
);
const PaperlessPlanning = lazy(() =>
  import('../pages/PaperlessManagement/PaperlessPlanning')
);
const NPressxtStyles = lazy(() =>
  import('../components/administrator/configurationAndSettings/NPressxtStyles')
);
const AddEditNPressxtStyles = lazy(() =>
  import(
    '../components/administrator/configurationAndSettings/AddEditNPressxtStyles'
  )
);
const NotificationChannels = lazy(() =>
  import('../components/administrator/channels/NotificationChannels')
);
const BulkUsersManagement = lazy(() =>
  import('../components/administrator/users/BulkUsersManagement')
);
const ConfigAndLang = lazy(() =>
  import('../components/administrator/configurationAndSettings/ConfigAndLang')
);
const DuplicateManagement = lazy(() =>
  import('../components/administrator/channels/DuplicateManagement')
);
const AuthorOrganizationalUnits = lazy(() =>
  import('../components/administrator/users/AuthorOrganizationalUnits')
);
const AddEditAdSizes = lazy(() =>
  import('../components/administrator/adManagement/AddEditAdSizes')
);
const AuthorsList = lazy(() =>
  import('../pages/Stories/Contributors/AuthorsList')
);
const ContractAddEdit = lazy(() =>
  import('../pages/Stories/Contributors/AuthorListModal/ContractAddEdit')
);
const Payment = lazy(() => import('../pages/Stories/Contributors/Payment'));
const SynchroniseStories = lazy(() =>
  import('../components/print/pages/SynchroniseStories')
);
const PredefinedPlans = lazy(() =>
  import('../components/print/pages/PredefinedPlans')
);
const EditPredefinedPlans = lazy(() =>
  import('../components/print/pages/predefinedPlans/EditPredefinedPlans')
);
const PostponedPages = lazy(() =>
  import('../components/print/pages/PostponedPages')
);
const NewsProviders = lazy(() => import('../pages/News/NewsProviders'));
const NewsCategories = lazy(() => import('../pages/News/NewsCategories'));
const Configurations = lazy(() => import('../pages/News/Configurations'));
const ProvidersDashboard = lazy(() =>
  import('../pages/News/ProvidersDashboard')
);
const PageWorkflow = lazy(() =>
  import('../components/administrator/printManagement/PageWorkflow')
);
const PageTrackerStoryStatus = lazy(() =>
  import('../components/administrator/stories/PageTrackerStoryStatus')
);
const PaperlessAnnotationStoryStatus = lazy(() =>
  import('../components/administrator/stories/PaperlessAnnotationStoryStatus')
);
const PublishArticleStoryStatus = lazy(() =>
  import('../components/administrator/stories/PublishArticleStoryStatus')
);
const StoryFilters = lazy(() =>
  import('../components/administrator/stories/StoryFilters')
);
const APISyncConfiguration = lazy(() =>
  import('../components/administrator/cmsManagement/APISyncConfiguration')
);
const CinerLogs = lazy(() =>
  import('../components/administrator/cmsManagement/CinerLogs')
);
const SocialMediaPlatformSizes = lazy(() =>
  import('../components/administrator/cmsManagement/SocialMediaPlatformSizes')
);
const WebStoryTemplatesManager = lazy(() =>
  import('../components/administrator/cmsManagement/WebStoryTemplatesManager')
);
const WebStoryBuilderSizes = lazy(() =>
  import('../components/administrator/cmsManagement/WebStoryBuilderSizes')
);
const VideoStream = lazy(() => import('../pages/PublishWindow/VideoStream'));

const EditorTestPage = lazy(() =>
  import('../pages/EditorTest/EditorTestPage')
);

const AdsGeneralSalesReport = lazy(() =>
  import('../pages/Reports/ads/AdsGeneralSalesReport')
);

const AdsDetailedDataReport = lazy(() =>
  import('../pages/Reports/ads/AdsDetailedDataReport')
);

const ArticlesTypesReport = lazy(() =>
  import('../pages/Reports/others/ArticlesTypesReport')
);

const ViewCountReport = lazy(() =>
  import('../pages/Reports/others/ViewCountReport')
);

const EventsReport = lazy(() => import('../pages/Reports/others/EventsReport'));

const ArchiveNewsReport = lazy(() =>
  import('../pages/Reports/others/ArchiveNewsReport')
);

const PageProductionReportNew = lazy(() =>
  import('../pages/Reports/others/PageProductionReportNew')
);

const ReporterArticleType = lazy(() =>
  import('../pages/Reports/others/ReporterArticleType')
);

const MetaSeoManagement = lazy(() =>
  import('../components/administrator/remain/MetaSeoManagement')
);

const SeoTagsModule = lazy(() =>
  import('../components/administrator/remain/SeoTagsModule')
);

const ComponentsEditor = lazy(() =>
  import('../components/administrator/stories/ComponentsEditor')
);

const routes = [
  { path: PATHS.LOGIN, element: <LoginPage /> },

  {
    path: '*',
    element: (
      <Suspense fallback={<ProgressElement />}>
        <Routes>
          {/* Public routes */}
          <Route path={PATHS.LOGIN} element={<LoginPage />} />

          {/* Protected Routes */}
          <Route
            element={
              <ProtectedRoute>
                <Outlet />
              </ProtectedRoute>
            }
          >
            <Route
              path={PATHS.HOME}
              element={<Navigate to={PATHS.MEDIA_LIST} />}
            />

            {/* Dashboard Routes */}
            <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />

            {/* Digital Builder Routes */}
            <Route
              path={PATHS.ADD_BUILDER_MENU}
              element={<DigitalBuilderMenuSection />}
            />

            <Route path={PATHS.DIGITAL_BUILDER} element={<DigitalBuilder />}>
              <Route
                path="edit_widget/:widget_id/page_id/:page_id"
                element={<EditWidget />}
              />
              <Route path="reorder_articles" element={<ReorderArticles />} />
            </Route>
            {/* Main List Routes */}
            <Route path={PATHS.MAIN_LIST} element={<MainList />}>
              <Route path="stories_list" element={<StoriesList />} />
              <Route
                path="media_list/:media_item_id?"
                element={<MediaList />}
              />
              <Route path="news_list" element={<NewsList />} />
              <Route path="news_baskets_list" element={<NewsBasketsList />} />
            </Route>
            <Route path={PATHS.NEWS_BASKETS} element={<NewsBasket />} />
            <Route path={PATHS.NEWS_PROVIDERS} element={<NewsProviders />} />
            <Route path={PATHS.NEWS_CATEGORIES} element={<NewsCategories />} />
            <Route
              path={PATHS.MANAGE_CONFIGURATION}
              element={<Configurations />}
            />
            <Route
              path={PATHS.NEWS_MANAGER_DASHBOARD}
              element={<ProvidersDashboard />}
            />

            {/* Nested routes for StoryDetail */}
            <Route path={PATHS.STORY_DETAIL} element={<StoryDetail />}>
              <Route
                path="stories_list"
                element={<StoriesList showTopbar={false} />}
              />

              <Route
                path="media_list/:media_item_id?"
                element={<MediaList showTopbar={false} />}
              />
              <Route
                path="news_list"
                element={<NewsList showTopbar={false} />}
              />
              <Route
                path="events"
                element={
                  <EventsPlan
                    isHeader={false}
                    showTopbar={false}
                    searchDrawer={true}
                  />
                }
              />
              <Route
                path="event_detail/:event_id"
                element={
                  <EventsDetailsNew
                    isHeader={false}
                    showTopbar={false}
                    searchDrawer={true}
                  />
                }
              />
            </Route>
            <Route path={PATHS.STORY_STATUS} element={<StoryStatus />} />
            {/* news  */}
            <Route path={PATHS.NEWS_STATUS} element={<NewsStatus />} />
            <Route path={PATHS.NEWS_FILTERS} element={<NewsFilters />} />
            <Route path={PATHS.NEWS_MANAGER} element={<NewsManager />} />
            <Route
              path={PATHS.MANAGE_FILTER_PRIVILEGES_NEWS}
              element={<ManageFilterPrivilegesNews />}
            />

            <Route
              path={PATHS.MANAGE_FILTER_PRIVILEGES_STORIES}
              element={<ManageFilterPrivilegesStories />}
            />
            <Route path={PATHS.CINER_LOGS} element={<CinerLogs />} />
            <Route
              path={PATHS.MANAGE_STORY_FLAGS}
              element={<ManageStoriesFlags />}
            />
            <Route
              path={PATHS.MANAGE_STORY_TYPE}
              element={<ManageStoryTypes />}
            />
            <Route
              path={PATHS.AI_ASSISTANT_ACTIONS}
              element={<AiAssistant />}
            />
            <Route
              path={PATHS.AI_STYLEBOOK}
              element={<AiStylebook />}
            />
            <Route
              path={PATHS.AI_STYLEBOOK_ADD_EDIT}
              element={<AddEditAiStyleBook />}
            />
            <Route
              path={PATHS.MANAGE_STORY_CATEGORIES}
              element={<ManageStoryCategories />}
            />
            <Route path={PATHS.MACROS_MANAGER} element={<MacrosManager />} />
            <Route
              path={PATHS.PAGE_TRACKER_STORY_STATUS}
              element={<PageTrackerStoryStatus />}
            />
            <Route
              path={PATHS.PAPERLESS_STORY_STATUS}
              element={<PaperlessAnnotationStoryStatus />}
            />
            <Route
              path={PATHS.PUBLISH_ARTICLES_STORY_STATUS}
              element={<PublishArticleStoryStatus />}
            />
            <Route path={PATHS.FILTERS} element={<StoryFilters />} />
            <Route path={PATHS.COMPONENTS_EDITOR} element={<ComponentsEditor />} />

            <Route path={PATHS.UI_FORM_ELEMENTS} element={<FormElements />} />
            <Route path={PATHS.ALL_MODALS} element={<AllModals />} />
            <Route
              path={PATHS.REORDER_ARTICLES}
              element={<ReorderArticles />}
            />
            {/* Ads List Routes */}
            <Route path={PATHS.ADS_LIST} element={<AdsList />} />
            <Route path={PATHS.ADS_LIST} element={<AdsList />} />
            <Route path={PATHS.AD_DETAIL} element={<AdDetail />} />
            <Route path={PATHS.AD_STATUS} element={<AdStatus />} />
            <Route path={PATHS.CLIENT} element={<Clients />} />
            <Route path={PATHS.AD_TYPES} element={<AdTypes />} />
            <Route path={PATHS.AD_PAGES} element={<AdPages />} />
            <Route path={PATHS.MANGE_AD_FIELDS} element={<ManageAdFields />} />
            <Route
              path={PATHS.ADS_REPRESENTATIVE}
              element={<AdRepresentative />}
            />
            <Route path={PATHS.AD_PRODUCT} element={<AdProduct />} />
            {/* Page Tracker Routes */}
            <Route path={PATHS.PAGE_TRACKER} element={<PageTracker />} />
            <Route path={PATHS.PAGES_LIST} element={<PagesList />} />
            <Route
              path={PATHS.PAGE_EDITIONS_LIST}
              element={<PageEditionsList />}
            />
            <Route
              path={PATHS.DOC_SIZE_PRESETS}
              element={<DocumentSizePresets />}
            />
            <Route path={PATHS.PAGE_WORKFLOW} element={<PageWorkflow />} />
            <Route
              path={PATHS.PLUGINS_PREFERENCES}
              element={<PiPreferences />}
            />
            <Route
              path={PATHS.PLUGINS_PREFERENCES_EDIT}
              element={<EditPiPreferences />}
            />

            {/* Social Sharing Routes */}
            <Route
              path={PATHS.SOCIAL_SHARING}
              element={<ArticleSocialSharing />}
            />
            <Route path={PATHS.SHARED_TIMELINE} element={<SharedTimeline />} />
            {/* Admin and Role Management Routes */}
            <Route path={PATHS.ADMIN_PAGE} element={<AdminPage />} />
            <Route path={PATHS.ROLE_MANAGEMENT} element={<RoleManagement />} />
            {/* Selection Management Route */}
            <Route
              path={PATHS.SELECTION_MANAGEMENT}
              element={<SelectionManagement />}
            />
            {/* Events Routes */}
            <Route path="/plan" element={<Outlet />}>
              <Route path={PATHS.EVENTS} element={<Events />} />
              <Route
                path={PATHS.EVENT_DETAIL_NEW}
                element={<EventsDetailsNew />}
              />
              <Route path={PATHS.EVENTS_SEARCH} element={<EventsPlan />} />
              <Route path={PATHS.EVENT_DETAIL} element={<EventDetail />} />
              <Route
                path={PATHS.MY_TASKS}
                element={<Events activePage="my_tasks" />}
              />
              <Route
                path={PATHS.ALL_TASKS}
                element={<Events activePage="all_tasks" />}
              />
              <Route
                path={PATHS.GROUP_TASKS}
                element={<Events activePage="my_group_tasks" />}
              />

              <Route index element={<Navigate to="/plan/events" replace />} />
            </Route>
            <Route path={PATHS.EVENT_TASK_STATUS} element={<EventStatus />} />
            {/* Form Builder and Ad Creation Routes */}
            <Route path={PATHS.CREATE_AD} element={<CreateAd />} />
            <Route path={PATHS.VIEW_AD} element={<ViewAd />} />
            <Route path={PATHS.TRACK_ADS} element={<Trackads />} />
            <Route path={PATHS.ADS_PLACEMENT} element={<AdsPlacement />} />

            <Route path={PATHS.FORM_BUILDER} element={<FormBuilder />} />
            {/* Other Routes */}
            <Route path={PATHS.IMAGE_STATUS} element={<ImageStatus />} />
            <Route
              path={PATHS.FILE_UPLOAD_EXTENSIONS}
              element={<FileUploadExtensions />}
            />
            <Route
              path={PATHS.IMAGE_CMS_CATEGORY}
              element={<ImageCMSCategory />}
            />
            <Route
              path={PATHS.IMAGE_DROPBOX_CATEGORY}
              element={<MediaDropboxCategory />}
            />
            <Route path={PATHS.STORY_DETAIL} element={<StoryDetail />} />
            {/* Demo Routes */}
            <Route path={PATHS.BUTTON_DEMO} element={<ButtonDemo />} />
            <Route path={PATHS.EDITOR_TEST} element={<EditorTestPage />} />
            {/* <Route path={PATHS.SETTINGS} element={<Settings />} /> */}
            <Route path={PATHS.PAGE_PRIVILEGES} element={<PagePrivileges />} />
            <Route path={PATHS.ARTICLE_LIST} element={<ArticleList />} />
            <Route
              path={PATHS.MANAGE_ROLES_SECTION}
              element={<ManageRolesSection />}
            />
            <Route path={PATHS.DTP} element={<Dtp />} />
            <Route
              path={PATHS.THIRDPARTY_INTEGRATION_CONFIG}
              element={<ThirdPartyIntegrationConfig />}
            />
            <Route
              path={PATHS.ISSUE_NUMBER_MANAGEMENT}
              element={<IssueNumberManagement />}
            />
            <Route path={PATHS.ABOUT} element={<About />} />
            <Route path={PATHS.EDIT_PROFILE} element={<EditProfile />} />
            <Route
              path={PATHS.EDIT_PROFILE_PRIVILEGES}
              element={<EditProfilePrivilege />}
            />

            <Route path={PATHS.PARSERS} element={<Parsers />} />
            <Route path={PATHS.CLARO_JOB_PANEL} element={<ClaroJobPanel />} />
            <Route
              path={PATHS.RICH_EDITOR_CONFIG}
              element={<RichEditorConfig />}
            />
            <Route
              path={PATHS.MANAGE_PAGE_PRIVILEGES}
              element={<ManagePagePrivileges />}
            />

            <Route path={PATHS.TEMPLATE_TYPES} element={<TemplateTypes />} />

            <Route path={PATHS.TEXT_AMENDMENT} element={<TextAmendment />} />

            <Route
              path={PATHS.MANAGE_MAQUETTES}
              element={<ManageMaquettes />}
            />

            {/* Page Privileges Routes */}
            <Route path={PATHS.EDIT_WIDGET} element={<EditWidget />} />
            <Route path={PATHS.PAGE_STATUS} element={<PageStatus />} />

            {/* Notifications and Logs */}
            <Route path={PATHS.USER_LOGS} element={<UserLogs />} />
            <Route
              path={PATHS.ADMINISTRATION_LOGS}
              element={<AdministrationLogs />}
            />
            <Route path={PATHS.EMAIL_ERROR_LOGS} element={<EmailErrorLogs />} />
            <Route path={PATHS.PLUGIN_LOGS} element={<PluginLogs />} />
            <Route path={PATHS.CMS_LOGS} element={<CMSLogs />} />
            {/* Print Pages */}
            <Route path={PATHS.PAGE_MANAGEMENT} element={<PageManagement />} />
            <Route
              path={PATHS.PAPERLESS_MANAGEMENT}
              element={<PaperlessManagement />}
            />
            <Route
              path={PATHS.PAPERLESS_VALIDATION}
              element={<PaperlessValidation />}
            />
            <Route
              path={PATHS.PAPERLESS_COMPARISON}
              element={<PaperlessComparison />}
            />
            <Route
              path={PATHS.PAPERLESS_PREVIEW}
              element={<PaperlessPreview />}
            />
            <Route
              path={PATHS.PAPERLESS_PLANNING}
              element={<PaperlessPlanning />}
            />

            {/* Configuration and Settings */}
            <Route path={PATHS.MENU_SETTING} element={<MenuSetting />} />
            <Route path={PATHS.AD_HOST} element={<ADHost />} />
            <Route path={PATHS.ARCHIVE_DELETE} element={<ArchiveDelete />} />
            <Route path={PATHS.NPRESSXT_STYLES} element={<NPressxtStyles />} />
            <Route
              path={PATHS.NPRESSXT_STYLES_ADD_EDIT}
              element={<AddEditNPressxtStyles />}
            />
            <Route path={PATHS.CONFIG_AND_LANG} element={<ConfigAndLang />} />
            <Route
              path={PATHS.MAINTENANCE_MANAGEMENT}
              element={<MaintenanceManagement />}
            />
            <Route
              path={PATHS.LANG_GENERATION}
              element={<LanguageManagement />}
            />
            <Route path={PATHS.NEWS_PRESS_RULES} element={<NewsPressRules />} />
            <Route
              path={PATHS.SCREEN_MANAGEMENT}
              element={<ScreensManagement />}
            />

            <Route path={PATHS.ADFS_HOSTS} element={<AdfsHosts />} />

            <Route
              path={PATHS.MY_COMPANY_DETAILS}
              element={<CompanyDetails />}
            />
            <Route
              path={PATHS.BROADCAST_MESSAGE}
              element={<BroadcastMessage />}
            />
            <Route path={PATHS.AD_AGENCIES} element={<AdAgencies />} />
            <Route path={PATHS.AD_CATEGORIES} element={<AdCategories />} />
            <Route path={PATHS.AD_SIZES} element={<AdSizes />} />
            <Route
              path={PATHS.ADD_EDIT_AD_SIZES}
              element={<AddEditAdSizes />}
            />

            {/* Templates */}
            <Route path={PATHS.TEMPLATES} element={<Templates />} />

            {/* users | administrator */}
            <Route path={PATHS.USER_MANAGEMENT} element={<UserManagement />} />
            <Route
              path={PATHS.API_CONFIGURATION}
              element={<ApiConfiguration />}
            />
            <Route
              path={PATHS.DASHBOARD_CONFIGURATION}
              element={<DashboardConfiguration />}
            />
            <Route
              path={PATHS.API_SYNC_CONF}
              element={<APISyncConfiguration />}
            />
            <Route
              path={PATHS.SOCIAL_MEDIA_PLATFORM_SIZES}
              element={<SocialMediaPlatformSizes />}
            />
            <Route
              path={PATHS.IMAGE_BUILDER_STYLES}
              element={<WebStoryBuilderSizes />}
            />
            <Route
              path={PATHS.IMAGE_BUILDER_TEMPLATES_MANAGER}
              element={<WebStoryTemplatesManager />}
            />
            <Route
              path={PATHS.USER_MANAGEMENT_ADD_EDIT}
              element={<UserManagementAddEdit />}
            />
            <Route
              path={PATHS.BULK_USERS_MANAGEMENT}
              element={<BulkUsersManagement />}
            />
            <Route
              path={PATHS.AUTHOR_ORGANIZATIONAL_UNITS}
              element={<AuthorOrganizationalUnits />}
            />
            {/* Authors Payments */}
            <Route path={PATHS.MANAGE_RATE_CARD} element={<ManageRateCard />} />

            <Route
              path={PATHS.AUTHORS_MANAGEMENT}
              element={<AuthorsManagement />}
            />
            <Route
              path={PATHS.GROUP_MANAGEMENT}
              element={<GroupsManagement />}
            />

            {/* Reports */}
            <Route path={PATHS.REPORTS} element={<Reports />} />
            <Route path={PATHS.LOGIN_REPORT} element={<LoginReport />} />
            <Route
              path={PATHS.USERS_EFFICIENCY}
              element={<UsersEfficiency />}
            />
            <Route
              path={PATHS.STORIES_REPORT_GENERATOR}
              element={<StoriesReportGenerator />}
            />
            <Route path={PATHS.ARTICLES_REPORT} element={<ArticleReport />} />

            <Route
              path={PATHS.PAGE_PRODUCTION_REPORT}
              element={<PageProductionReport />}
            />

            <Route
              path={PATHS.PAGE_PRODUCTION_REPORT_VIEW}
              element={<PageProductionReportView />}
            />

            <Route
              path={PATHS.PAGE_PRODUCTION_EFFICIENCY_REPORT}
              element={<PageProductionEfficiencyReport />}
            />
            <Route
              path={PATHS.AUTHORS_PRODUCTIVITY_REPORT}
              element={<AuthorsProductivityReport />}
            />
            <Route
              path={PATHS.GENERAL_SECTIONS_EFFICIENCY_REPORT}
              element={<GeneralSectionsEfficiency />}
            />
            <Route
              path={PATHS.GENERAL_QUIZZES_EFFICIENCY_REPORT}
              element={<QuizzesReports />}
            />
            <Route
              path={PATHS.AUTHOR_REPORT}
              element={<AuthorsDetailedReport />}
            />

            <Route
              path={PATHS.AUTHOR_REPORT_V2}
              element={<AuthorsDetailedReport2 />}
            />
            <Route
              path={PATHS.MADINA_AUTHOR_REPORT}
              element={<AuthorsEfficiencyReport />}
            />
            <Route
              path={PATHS.PUBLICATIONS_AUTHORS_REPORT}
              element={<PublicationsAuthorsReport />}
            />
            <Route
              path={PATHS.ADS_GENERAL_SALES_REPORT}
              element={<AdsGeneralSalesReport />}
            />
            <Route
              path={PATHS.ADS_DETAILED_DATA_REPORT}
              element={<AdsDetailedDataReport />}
            />
            <Route
              path={PATHS.ARTICLES_TYPES_REPORT}
              element={<ArticlesTypesReport />}
            />
            <Route
              path={PATHS.VIEW_COUNT_REPORT}
              element={<ViewCountReport />}
            />
            <Route path={PATHS.EVENTS_REPORT} element={<EventsReport />} />
            <Route
              path={PATHS.ARCHIVE_NEWS_REPORT}
              element={<ArchiveNewsReport />}
            />
            <Route
              path={PATHS.PAGE_PRODUCTION_REPORT_NEW}
              element={<PageProductionReportNew />}
            />
            <Route
              path={PATHS.REPORTER_ARTICLE_TYPE}
              element={<ReporterArticleType />}
            />
            <Route
              path={PATHS.MANAGE_CONTENT_TYPES}
              element={<ManageContentTypes />}
            />
            <Route
              path={PATHS.MANAGE_CONTENT_TYPES_ADD_EDIT}
              element={<AddEditManageContentTypes />}
            />

            {/* Channels */}
            <Route
              path={PATHS.SECTIONS_MANAGEMENT}
              element={<SectionsManagement />}
            />
            <Route
              path={PATHS.SUBSECTIONS_MANAGEMENT}
              element={<SubsectionsManagement />}
            />

            {/* PublishWindow */}
            <Route path={PATHS.PUBLISH_WINDOW} element={<PublishWindow />} />

            {/* Integration */}
            <Route path={PATHS.INTEGRATION} element={<Integration />} />

            {/* Extractor */}
            <Route path={PATHS.EXTRACTOR} element={<Extractor />} />

            {/* Publish Routes */}
            <Route path={PATHS.CMS_DASHBOARD} element={<CMSDashboard />} />

            <Route path={PATHS.CHANNEL_MANAGER} element={<ChannelManager />} />
            <Route
              path={PATHS.CHANNEL_MANAGER_EDIT}
              element={<EditChannelManager />}
            />
            <Route
              path={PATHS.CROP_MANAGER}
              element={<CropManager />}
            />
            <Route
              path={PATHS.NOTIFICATIONS_CHANNELS}
              element={<NotificationChannels />}
            />
            <Route
              path={PATHS.DUPLICATE_MANAGEMENT}
              element={<DuplicateManagement />}
            />
            {/* Libraries */}
            <Route path={PATHS.LIBRARIES} element={<Libraries />} />

            {/* Contributors */}
            <Route path={PATHS.AUTHORS_LIST} element={<AuthorsList />} />
            <Route
              path={PATHS.AUTHORS_LIST_ADD_EDIT}
              element={<ContractAddEdit />}
            />
            <Route path={PATHS.PAYMENTS} element={<Payment />} />
            <Route path={PATHS.EDIT_AUTHOR} element={<EditAuthor />} />
            <Route
              path={PATHS.VIEW_AUTHOR}
              element={<EditAuthor isView={true} />}
            />

            {/* print */}
            <Route
              path={PATHS.SYNCHRONISE_STORIES}
              element={<SynchroniseStories />}
            />
            <Route
              path={PATHS.PREDEFINED_PLANS}
              element={<PredefinedPlans />}
            />
            <Route
              path={PATHS.PREDEFINED_PLANS_EDIT}
              element={<EditPredefinedPlans />}
            />
            <Route path={PATHS.POSTPONED_PAGES} element={<PostponedPages />} />

            {/* video streaming */}
            <Route path={PATHS.VIDEO_STREAMING} element={<VideoStream upload={false} />} />
            <Route path={PATHS.VIDEO_STREAMING_UPLOAD} element={<VideoStream upload={true} />} />

            <Route path={PATHS.META_SEO_MANAGEMENT} element={<MetaSeoManagement />} />
            <Route path={PATHS.SEO_TAGS_MODULE} element={<SeoTagsModule />} />
          </Route>
        </Routes>
      </Suspense>
    ),
  },
];

export default routes;
