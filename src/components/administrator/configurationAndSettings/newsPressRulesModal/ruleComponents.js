import { lazy } from 'react';

// Article and Image Management Rules
const ArticleImageStatusRule = lazy(() => import('./rules/ArticleImageStatusRule'));
const AttachImageToArticleFromUploadRule = lazy(() => import('./rules/AttachImageToArticleFromUploadRule'));
const AttachImageToArticleFromGalleryRule = lazy(() => import('./rules/AttachImageToArticleFromGalleryRule'));
const RemoveImageFromArticleRule = lazy(() => import('./rules/RemoveImageFromArticleRule'));
const AssignImageStatusOnArticleDuplicateRule = lazy(() => import('./rules/AssignImageStatusOnArticleDuplicateRule'));
const ChangeImageStatusOfUnlinkedImagesRule = lazy(() => import('./rules/ChangeImageStatusOfUnlinkedImagesRule'));
const ForbidLinkingImagesRule = lazy(() => import('./rules/ForbidLinkingImagesRule'));
const RelinkImageStatusRule = lazy(() => import('./rules/RelinkImageStatusRule'));
const QrCodeImageStatusRule = lazy(() => import('./rules/QrCodeImageStatusRule'));
const RestoreImageFromArchiveRule = lazy(() => import('./rules/RestoreImageFromArchiveRule'));

// Article Status and Workflow Rules
const RevertedArticleStatusRule = lazy(() => import('./rules/RevertedArticleStatusRule'));
const ChangeArticleStatusesPostponedPageRule = lazy(() => import('./rules/ChangeArticleStatusesPostponedPageRule'));
const AssignArticleOnChangeStatusRule = lazy(() => import('./rules/AssignArticleOnChangeStatusRule'));
const DeleteArticleOnSpecificStatusRule = lazy(() => import('./rules/DeleteArticleOnSpecificStatusRule'));
const UpdateArticleStatusOnCreatingAssignmentRule = lazy(() => import('./rules/UpdateArticleStatusOnCreatingAssignmentRule'));
const EnableTitleFieldOnlyRule = lazy(() => import('./rules/EnableTitleFieldOnlyRule'));

// Content Conversion Rules
const ConvertTextNewsToArticleRule = lazy(() => import('./rules/ConvertTextNewsToArticleRule'));
const ConvertNewsImageToArticleRule = lazy(() => import('./rules/ConvertNewsImageToArticleRule'));
const ImageToEventRule = lazy(() => import('./rules/ImageToEventRule'));

// Assignment and Task Management Rules
const AssignArticleAndImageStatusDummyArticleRule = lazy(() => import('./rules/AssignArticleAndImageStatusDummyArticleRule'));
const AssignAdStatusForNewAdRule = lazy(() => import('./rules/AssignAdStatusForNewAdRule'));
const SetNewTaskStatusPerGroupRule = lazy(() => import('./rules/SetNewTaskStatusPerGroupRule'));

// News Status Management Rules
const UpdateNewsStatusOnArticleStatusChangeRule = lazy(() => import('./rules/UpdateNewsStatusOnArticleStatusChangeRule'));

// Page and Deadline Rules
const PageDeadlineRule = lazy(() => import('./rules/PageDeadlineRule'));
const AlertPageStatusAfterTimeRule = lazy(() => import('./rules/AlertPageStatusAfterTimeRule'));

// Notification Rules
const NotifyGroupOnChangePageStatusRule = lazy(() => import('./rules/NotifyGroupOnChangePageStatusRule'));
const NotifyUserInAssignToOnChangeArticleStatusRule = lazy(() => import('./rules/NotifyUserInAssignToOnChangeArticleStatusRule'));



export const ruleComponents = {
  // Article and Image Management Rules
  'ARTICLE_IMAGE_STATUS': ArticleImageStatusRule,
  'ATTACH_IMAGE_TO_ARTICLE_FROM_UPLOAD': AttachImageToArticleFromUploadRule,
  'ATTACH_IMAGE_TO_ARTICLE_FROM_GALLERY': AttachImageToArticleFromGalleryRule,
  'REMOVE_IMAGE_FROM_ARTICLE': RemoveImageFromArticleRule,
  'ASSIGN_IMAGE_STATUS_ON_ARTICLE_DUPLICATE': AssignImageStatusOnArticleDuplicateRule,
  'CHANGE_IMAGE_STATUS_OF_UNLINKED_IMAGES_OF_USERS_GROUP': ChangeImageStatusOfUnlinkedImagesRule,
  'FORBID_LINKING_IMAGES_WITH_DEFINED_STATUS': ForbidLinkingImagesRule,
  'RELINK_IMAGE_STATUS': RelinkImageStatusRule,
  'QR_CODE_IMAGE_STATUS': QrCodeImageStatusRule,
  'RESTORE_IMAGE_FROM_ARCHIVE': RestoreImageFromArchiveRule,

  // Article Status and Workflow Rules
  'REVERTED_ARTICLE_STATUS': RevertedArticleStatusRule,
  'CHANGE_ARTICLE_STATUSES_POSTPONED_PAGE': ChangeArticleStatusesPostponedPageRule,
  'ASSIGN_ARTICLE_ON_CHANGE_STATUS': AssignArticleOnChangeStatusRule,
  'DELETE_ARTICLE_ON_SPECIFIC_STATUS': DeleteArticleOnSpecificStatusRule,
  'UPDATE_ARTICLE_STATUS_ON_CREATING_ASSIGNMENT': UpdateArticleStatusOnCreatingAssignmentRule,
  'ENABLE_TITLE_FIELD_ONLY': EnableTitleFieldOnlyRule,

  // Content Conversion Rules
  'CONVERT_TEXT_NEWS_TO_ARTICLE': ConvertTextNewsToArticleRule,
  'CONVERT_NEWS_IMAGE_TO_ARTICLE': ConvertNewsImageToArticleRule,
  'IMAGE_TO_EVENT': ImageToEventRule,

  // Assignment and Task Management Rules
  'ASSIGN_ARTICLE_AND_IMAGE_STATUS_DUMMY_ARTICLE': AssignArticleAndImageStatusDummyArticleRule,
  'ASSIGN_AD_STATUS_FOR_NEW_AD': AssignAdStatusForNewAdRule,
  'SET_NEW_TASK_STATUS_PER_GROUP': SetNewTaskStatusPerGroupRule,

  // News Status Management Rules
  'UPDATE_NEWS_STATUS_ON_ARTICLE_STATUS_CHANGE': UpdateNewsStatusOnArticleStatusChangeRule,

  // Page and Deadline Rules
  'PAGE_DEADLINE': PageDeadlineRule,
  'ALERT_PAGE_STATUS_AFTER_TIME': AlertPageStatusAfterTimeRule,

  // Notification Rules
  'NOTIFY_GROUP_ON_CHANGE_PAGE_STATUS': NotifyGroupOnChangePageStatusRule,
  'NOTIFY_USER_IN_ASSIGN_TO_ON_CHANGE_ARTICLE_STATUS': NotifyUserInAssignToOnChangeArticleStatusRule,
};

// Get the rule component for a given rule type
export const getRuleComponent = (ruleType) => {
  return ruleComponents[ruleType] || null;
};

// Get all available rule types
export const getAvailableRuleTypes = () => {
  return Object.keys(ruleComponents);
}; 