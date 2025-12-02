import { lazy } from 'react';
import GeneralAction from './actions/GeneralAction';

// Article and Image Management Rules
const DeleteArticlesPublishDate = lazy(() => import('./actions/DeleteArticlesPublishDate'));
const DeleteImagesPublishDate = lazy(() => import('./actions/DeleteImagesPublishDate'));
const DeleteTextNews = lazy(() => import('./actions/DeleteTextNews'));
const ChangeStoryStatus = lazy(() => import('./actions/ChangeStoryStatus'));
const ChangeImageStatus = lazy(() => import('./actions/ChangeImageStatus'));
const RestructurePublishingFiles = lazy(() => import('./actions/RestructurePublishingFiles'));
const PublishArticles = lazy(() => import('./actions/PublishArticles'));
const IssueNumber = lazy(() => import('./actions/IssueNumber'));
const GenerateExifDate = lazy(() => import('./actions/GenerateExifDate'));
const AssignGrandParent = lazy(() => import('./actions/AssignGrandParent'));
const ArchiveImageToA7 = lazy(() => import('./actions/ArchiveImageToA7'));
const SynchronizeArticles = lazy(() => import('./actions/SynchronizeArticles'));
const RemoveArticlesFlags = lazy(() => import('./actions/RemoveArticlesFlags'));
const ChangePdfNames = lazy(() => import('./actions/ChangePdfNames'));
const ChangeNewsItemsStatusPerProvider = lazy(() => import('./actions/ChangeNewsItemsStatusPerProvider'));
const CountDailyNewsItemsPerProvider = lazy(() => import('./actions/CountDailyNewsItemsPerProvider'));
const PublishArticlesToCms = lazy(() => import('./actions/PublishArticlesToCms'));
const ExtractorManager = lazy(() => import('./actions/ExtractorManager'));
const SynchronizePPIData = lazy(() => import('./actions/SynchronizePPIData'));
const ProcessImagesWithClaro = lazy(() => import('./actions/ProcessImagesWithClaro'));
const SynchronizeCmsArticlesVisitsCount = lazy(() => import('./actions/SynchronizeCmsArticlesVisitsCount'));
const UploadVideosToVOD = lazy(() => import('./actions/UploadVideosToVOD'));
const SynchronizePPIMagazineData = lazy(() => import('./actions/SynchronizePPIMagazineData'));
const SynchronizePlaData = lazy(() => import('./actions/SynchronizePlaData'));
const ProcessImagesWithAmendo = lazy(() => import('./actions/ProcessImagesWithAmendo'));
const ExcelArticlesLinking =  lazy(() => import('./actions/ExcelArticlesLinking'));
const ChangeStoryLabelForCMS = lazy(() => import('./actions/ChangeStoryLabelForCMS'));
const ConvertNewsForArticles = lazy(() => import('./actions/ConvertNewsForArticles')); 
const SynchronizePlaAdsData = lazy(() => import('./actions/SynchronizePlaAdsData'));

export const actionComponents = {
  'delete_articles_publish_date': DeleteArticlesPublishDate,
  'delete_articles_issue_date': DeleteArticlesPublishDate,
  'delete_images_publish_date': DeleteImagesPublishDate,
  'delete_images_upload_date': DeleteImagesPublishDate,
  'delete_revisions': DeleteArticlesPublishDate,
  'delete_comments': DeleteArticlesPublishDate,
  'delete_text_news': DeleteTextNews,
  'change_article_status': ChangeStoryStatus,
  'change_image_status': ChangeImageStatus,
  'remove_article_tags': DeleteArticlesPublishDate,
  'restructure_publishing_files': RestructurePublishingFiles,
  'publish_articles': PublishArticles,
  'issue_number': IssueNumber,
  'generate_exif_data': GenerateExifDate,
  'assign_grand_parent': AssignGrandParent,
  'archive_images_to_a7': ArchiveImageToA7,
  'synchronize_articles': SynchronizeArticles,
  'remove_articles_flags': RemoveArticlesFlags,
  'general_actions': GeneralAction,
  'change_pdf_names': ChangePdfNames,
  'change_news_items_status_per_provider': ChangeNewsItemsStatusPerProvider,
  'count_daily_news_items_per_provider': CountDailyNewsItemsPerProvider,
  'publish_articles_to_cms': PublishArticlesToCms,
  'extractor_manager': ExtractorManager,
  'archive_delete_manager': ExtractorManager,
  'synchronize_ad': CountDailyNewsItemsPerProvider,
  'sphinx_full_indexer': CountDailyNewsItemsPerProvider,
  'sphinx_incremental_indexer': CountDailyNewsItemsPerProvider,
  'synchronize_ppi_data': SynchronizePPIData,
  'process_images_with_claro': ProcessImagesWithClaro,
  'synchronize_cms_articles_visits_count': SynchronizeCmsArticlesVisitsCount,
  'upload_videos_to_vod': UploadVideosToVOD,
  'cms_actions_logs': RestructurePublishingFiles,
  'synchronize_ppi_magazine_data': SynchronizePPIMagazineData,
  'synchronize_pla_data': SynchronizePlaData,
  'process_email_queue': CountDailyNewsItemsPerProvider,
  'process_images_with_amendo': ProcessImagesWithAmendo,
  'excel_articles_linking': ExcelArticlesLinking,
  'change_story_label_for_cms' : ChangeStoryLabelForCMS,
  'convert_news_for_articles' :ConvertNewsForArticles,
  'synchronize_pla_ads_data': SynchronizePlaAdsData,
};

// Get the rule component for a given rule type
export const getRuleComponent = (ruleType) => {
  return actionComponents[ruleType] || null;
};

// Get all available rule types
export const getAvailableRuleTypes = () => {
  return Object.keys(actionComponents);
}; 

export const getDurationMultiplier = (duration) => {
  switch (duration?.value) {
    case 1: // Minute
      return 1;
    case 2: // Hour
      return 60;
    case 3: // Day
      return 1440;
    default:
      return 1;
  }
};