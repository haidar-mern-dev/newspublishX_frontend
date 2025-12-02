import * as Yup from 'yup';


export const getValidationSchema = (selectedAction) => {
  const baseSchema = {
    action: Yup.string().required('Action is required'),
  };

  // Add specific validation rules based on the selected action
  switch (selectedAction) {
    case 'delete_articles_publish_date':
    case 'delete_articles_issue_date':
    case 'delete_revisions':
    case 'delete_comments':
    case 'remove_article_tags':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          pub_id: Yup.object().required('Channel is required'),
          section: Yup.object().nullable(),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          status: Yup.object().nullable(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'delete_images_publish_date':
    case 'delete_images_upload_date':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          status: Yup.object().nullable(),
          imageUse: Yup.object().nullable(),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'delete_text_news':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          status: Yup.object().nullable(),
          newsProviders: Yup.object().nullable(),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          newsUse: Yup.object().nullable(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'change_article_status':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          section: Yup.object().nullable(),
          status: Yup.object().nullable(),
          changeStoryWithStatus: Yup.object().nullable(),
          to: Yup.object().nullable(),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          process_number: Yup.object().required('Process is required'),
          setAs: Yup.object().nullable(),
          stroyFlag: Yup.object().nullable(),
          updateIssueDate: Yup.boolean().nullable(),
          excludeCheckedOut: Yup.boolean().nullable(),
          pub_id: Yup.object().required('Channel is required'),
        }),
      });
    case 'change_image_status':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          changeStoryWithStatus: Yup.object().nullable(),
          to: Yup.object().nullable(),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'restructure_publishing_files':
    case 'cms_actions_logs':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          run_at: Yup.object().required('Time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'publish_articles':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          publish: Yup.object().nullable(),
          imageWidth: Yup.object().nullable(),
          changeStoryStatus: Yup.object().nullable(),
          imageType: Yup.object().nullable(),
          archiveFolder: Yup.object().nullable(),
          run_always: Yup.boolean(),
          run_at: Yup.object().required('Time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'issue_number':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          pub_id: Yup.object().required('Channel is required'),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          run_always: Yup.boolean(),
          run_at: Yup.object().required('Time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'generate_exif_data':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          exif_type: Yup.object().required('Exif Type is required'),
          exif_limit: Yup.number().required('Limit is required'),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().required('Start Time is required'),
          end_time: Yup.object().required('End Time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'assign_grand_parent':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          limit: Yup.number().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'archive_images_to_a7':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          pub_id: Yup.object().required('Channel is required'),
          status: Yup.object().nullable(),
          limit: Yup.number().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          archiveImageType: Yup.object().nullable(),
          deleteRecords: Yup.boolean().nullable(),
          forceEmbedIPTC: Yup.boolean().nullable(),
          run_always: Yup.boolean(),
        }),
      });
    case 'synchronize_articles':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          date: Yup.object().nullable(),
          currentIssue: Yup.object().nullable(),
          pub_id: Yup.object().required('Channel is required'),
          changeStoryStatus: Yup.object().nullable(),
          new_image_status_id: Yup.object().required('Change image status is required'),
          changePageStatus: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          updatePageNumber: Yup.boolean().nullable(),
          updateIssueNumber: Yup.boolean().nullable(),
          updateChannelSection: Yup.boolean().nullable(),
          forbidUnlinkImagesNotPublished: Yup.boolean().nullable(),
          forbidUpdateStoryText: Yup.boolean().nullable(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'remove_articles_flags':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          pub_id: Yup.object().required('Channel is required'),
          section: Yup.object().nullable(),
          storiesFlag: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'general_actions':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          limit: Yup.number().nullable(),
          type: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'change_pdf_names':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          issueDate: Yup.object().nullable(),
          pdfName: Yup.string().nullable(),
          pub_id: Yup.object().required('Channel is required'),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'change_news_items_status_per_provider':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          newsProvider: Yup.object().nullable(),
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          status: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'count_daily_news_items_per_provider':
    case 'synchronize_ad':
    case 'sphinx_full_indexer':
    case 'sphinx_incremental_indexer':
    case 'process_email_queue':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().required('Start time is required'),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'publish_articles_to_cms':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          pub_id: Yup.object().required('Channel is required'),
          article_status_id: Yup.array().required('Article status is required'), //status
          new_article_status_id: Yup.object().required('Change article status is required'), //changeArticlesStatus
          image_status_id: Yup.array().required('Image status is required'),
          new_image_status_id: Yup.object().required('Change image status is required'),
          site_type: Yup.object().required('Site type is required'), //string ?
          api: Yup.object().required('API is required'),
          new_article_status_error_id: Yup.object().required('Change article status on error is required'),
          run_at: Yup.object().required('Time is required'),
          run_always: Yup.boolean(),
          process_number: Yup.object().required('Process is required'),
          vod_article_status: Yup.object(),
          vod_image_status: Yup.object(),
          publish_on_time: Yup.boolean(),
        }),
      });
    case 'extractor_manager':
    case 'archive_delete_manager':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          archive_delete_manager_action: Yup.object().required('Extractor Preset is required'),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().required('Start time is required'),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'synchronize_ppi_data':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
          xmlFileNameContain: Yup.string().nullable(),
          adsBaseSource: Yup.string().nullable(),
          acceptReplyForPagesWithStatus: Yup.object().nullable(),
          onSuccessChangePageStatusTo: Yup.object().nullable(),
        }),
      });
    case 'synchronize_cms_articles_visits_count':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          api: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          run_always: Yup.boolean(),
          run_at: Yup.object().required('Time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'synchronize_ppi_magazine_data':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
          xmlFileNameContain: Yup.string().nullable(),
          adsBaseSource: Yup.string().nullable(),
          publicationReferenceStartsWith: Yup.string().nullable(),
          acceptReplyForPagesWithStatus: Yup.object().nullable(),
          onSuccessChangePageStatusTo: Yup.object().nullable(),
        }),
      });
    case 'synchronize_pla_data':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          readFilesFrom: Yup.string().nullable(),
          adsBaseSource: Yup.string().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'process_images_with_amendo':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          presetName: Yup.string().nullable(),
          amedoInFolder: Yup.string().nullable(),
          amedoOutFolder: Yup.string().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
        }),
      });
    case 'excel_articles_linking':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          status_id: Yup.object().required('On success, Change Article Status To is required'),
          excel_files_dir: Yup.string().required('Excel Files Directory is required'),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().required('Start time is required'),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'duplicate_article':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          duplicatePresetName: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'change_story_label_for_cms':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          olderThan: Yup.string().required('Older than field is required'),
          duration: Yup.object().nullable().required('Duration is required'),
          pub_id: Yup.object().required('Channel is required'),
          articleStatusFrom: Yup.object().nullable(),
          articleStatusTo: Yup.object().nullable(),
          storyLabelFrom: Yup.object().nullable(),
          storyLabelTo: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'convert_news_for_articles':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          pub_id: Yup.object().required('Channel is required'),
          newsFilter: Yup.object().nullable(),
          section: Yup.object().nullable(),
          subsection: Yup.object().nullable(),
          storyStatus: Yup.object().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'synchronize_pla_ads_data':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          pub_id: Yup.object().required('Channel is required'),
          readFilesFrom: Yup.string().nullable(),
          adsBaseSource: Yup.string().nullable(),
          publicationReferenceField: Yup.string().nullable(),
          addPageMargins: Yup.boolean().nullable(),
          run_every_minutes: Yup.number().positive().required('Run Every is required'),
          durationRunEvery: Yup.object().required('Duration is required'),
          start_time: Yup.object().nullable(),
          end_time: Yup.object().required('End time is required'),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    case 'process_images_with_claro':
      return Yup.object({
        ...baseSchema,
        ruleConfig: Yup.object({
          claro_url: Yup.string().required('Claro url is required'),
          claro_api_key: Yup.string().required('Claro api key is required'),
          pub_id: Yup.object().required('Channel (pid) is required'),
          channel: Yup.number().positive('ID should be positive').required('Channel is required'),
          // claroChannels ??
          new_image_status_id_error: Yup.object().required('New image status on error is required'),
          new_image_status_id: Yup.object().required('New image status on success is required'),
          run_at: Yup.object().required('Run At is required'),
          run_always: Yup.boolean().nullable(),
          process_number: Yup.object().required('Process is required'),
        }),
      });
    default:
      return Yup.object(baseSchema);
  }
};