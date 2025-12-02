/**
 * Duplicate Article Utilities
 * Helper functions for transforming duplicate article form data into API payload
 */

/**
 * Creates the payload for duplicating articles
 * @param {Object} formikValues - Form values from Formik
 * @param {Array} selectedStoriesData - Array of selected stories with their complete data
 * @param {string} copyImagesType - Type of image copying ('original_images' or 'linked_images')
 * @returns {Object} API payload object
 */
export const createDuplicateArticlePayload = (
  formikValues, 
  selectedStoriesData = [], 
  copyImagesType = 'original_images'
) => {
  const {
    publication,           
    section,        
    applyOriginalSection,
    duplicateRelatedArticles,
    copyImages,
    duplicateSections = [],
    storyStatus,         
    publishDate           
  } = formikValues;

  // Check if this is a single story (no section mappings needed)
  const isSingleStory = selectedStoriesData.length === 1 && duplicateSections.length === 0;

  const stories = selectedStoriesData.map((story) => {
    let targetSection = section?.value; 
    let targetSubsection = null;
    
    // For multiple stories, use section mapping if available
    if (!isSingleStory) {
      const originalSectionId = story.section?.SEC_ID;
      const sectionMapping = duplicateSections.find(
        mapping => mapping.originalId === originalSectionId
      );
      
      if (sectionMapping && sectionMapping.duplicateSection?.value) {
        targetSection = sectionMapping.duplicateSection.value;
        targetSubsection = sectionMapping.subsection?.value || null;
      }
    }
    
    const storyPayload = {
      id: story.A_ID,
      target_channel: publication?.value,
      target_section: targetSection,
      ...(storyStatus && { status_id: typeof storyStatus === 'object' ? storyStatus.value : storyStatus }),
    };
    
    if (targetSubsection) {
      storyPayload.target_subsection = targetSubsection;
    }
    
    return storyPayload;
  });

  const payload = {
    stories,
    apply_original_article_section: applyOriginalSection,
    copy_images: copyImages,
    duplicate_related_articles: duplicateRelatedArticles
  };

  if (copyImages) {
    payload.copy_images_type = copyImagesType;
  }
  
  // Only include status and date for multiple stories (multi-step form)
  if (!isSingleStory) {
    
    //Date is not configured in the backend yet!
    // if (publishDate) {
    //   const formattedDate = publishDate instanceof Date 
    //     ? publishDate.toISOString().split('T')[0]
    //     : new Date(publishDate).toISOString().split('T')[0];
    //   payload.date = formattedDate;
    // }
  }

  return payload;
};

/**
 * Validates the duplicate article payload before submission
 * @param {Object} payload - The API payload to validate
 * @returns {Object} Validation result with isValid boolean and errors array
 */



export const validateDuplicatePayload = (payload) => {
  const errors = [];

  if (!payload.stories || !Array.isArray(payload.stories) || payload.stories.length === 0) {
    errors.push('At least one story must be selected for duplication');
  }

  payload.stories?.forEach((story, index) => {
    if (!story.id) {
      errors.push(`Story ${index + 1}: Missing story ID`);
    }
    if (!story.target_channel) {
      errors.push(`Story ${index + 1}: Missing target channel`);
    }
    if (!story.target_section) {
      errors.push(`Story ${index + 1}: Missing target section`);
    }
  });

  // Validate copy_images_type if copy_images is true
  if (payload.copy_images && payload.copy_images_type && 
      !['original_images', 'linked_images'].includes(payload.copy_images_type)) {
    errors.push('Invalid copy_images_type. Must be "original_images" or "linked_images"');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}; 