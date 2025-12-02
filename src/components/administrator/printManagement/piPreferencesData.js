import { Book, Info, Newspaper, Settings, User } from 'lucide-react';

export const menuItemsData = [
  { key: 'tab1', name: 'Refresh Selected' },
  { key: 'tab2', name: 'Refresh All' },
  { key: 'tab3', name: 'Refresh All Images' },
  { key: 'tab4', name: 'Update Selected' },
  { key: 'tab5', name: 'Update All' },
  { key: 'tab6', name: 'Upload Document' },
  { key: 'tab7', name: 'Get Revision' },
  { key: 'tab8', name: 'Upload PDF' },
  { key: 'tab9', name: 'Spellcheck Selected' },
  { key: 'tab10', name: 'Spellcheck All' },
  { key: 'tab11', name: 'Open PW' },
  { key: 'tab12', name: 'Refresh From Ciner' },
  { key: 'tab13', name: 'Checkin Incopy' },
];

export const tableColumns = [
  {
    label: 'ID',
    key: 'id',
    type: 'text',
    render: (value) => value?.id || 'N/A',
  },
  {
    label: 'Name',
    key: 'name',
    type: 'text',
    render: (value) => value?.name || 'N/A',
  },
  {
    label: 'Type',
    key: 'type',
    type: 'text',
    render: (value) => value?.type || 'N/A',
  },
  {
    label: 'Translation',
    key: 'translation',
    type: 'text',
    render: (value) => value?.translation || 'N/A',
  },
];

export const tableDummyData = [
  {
    id: 123,
    name: 'Test',
    type: 'type',
    translation: 'English',
  },
  {
    id: 456,
    name: 'Example',
    type: 'example',
    translation: 'Spanish',
  },
  {
    id: 789,
    name: 'Sample',
    type: 'sample',
    translation: 'French',
  },
  {
    id: 101,
    name: 'Demo',
    type: 'demo',
    translation: 'German',
  },
  {
    id: 202,
    name: 'Trial',
    type: 'trial',
    translation: 'Italian',
  },
  {
    id: 303,
    name: 'Pilot',
    type: 'pilot',
    translation: 'Chinese',
  },
  {
    id: 404,
    name: 'Beta',
    type: 'beta',
    translation: 'Japanese',
  },
];

export const navItemsData = [
  { icon: Info, title: 'Menu', href: '#menu' },
  { icon: User, title: 'Tags', href: '#tags' },
  { icon: Settings, title: 'Preferences', href: '#preferences' },
  { icon: Newspaper, title: 'Save Action', href: '#saveAction' },
  { icon: Newspaper, title: 'Close Action', href: '#closeAction' },
  { icon: Book, title: 'Print Action', href: '#printAction' },
  { icon: Newspaper, title: 'Checkin Action', href: '#checkinAction' },
  { icon: Newspaper, title: 'Previews Action', href: '#previewsAction' },
  { icon: Newspaper, title: 'Load Action', href: '#loadAction' },
  {
    icon: Newspaper,
    title: 'Import Export Action',
    href: '#importExportAction',
  },
  { icon: Newspaper, title: 'Textbox Action', href: '#textboxAction' },
  { icon: Newspaper, title: 'Misc Action', href: '#miscAction' },
];

export const preferenceSections = [
  {
    id: 'saveAction',
    title: 'Save Action',
    fields: [
      {
        name: 'uploadContentOnSave',
        label: 'Upload Content On Save',
        type: 'checkbox',
      },
      {
        name: 'uploadDocumentOnSave',
        label: 'Upload Document On Save',
        type: 'checkbox',
      },
      {
        name: 'exportPreviewOnSave',
        label: 'Export Preview On Save',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'closeAction',
    title: 'Close Action',
    fields: [
      {
        name: 'uploadContentOnClose',
        label: 'Upload Content Onclose',
        type: 'checkbox',
      },
      {
        name: 'exportPreviewOnClose',
        label: 'Export Preview Onclose',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'printAction',
    title: 'Print Action',
    fields: [
      {
        name: 'uploadContentOnPrint',
        label: 'Upload Content On Print',
        type: 'checkbox',
      },
      {
        name: 'refreshImagesOnPrint',
        label: 'Refresh Images On Print',
        type: 'checkbox',
      },
      {
        name: 'changeDocumentNameOnPrint',
        label: 'Change the Document Name Temporary On Print',
        type: 'checkbox',
      },
      {
        name: 'pdfPreset',
        label: 'Pdf Preset',
        type: 'checkbox_with_input',
        inputName: 'pdfPresetValue',
      },
    ],
  },
  {
    id: 'checkinAction',
    title: 'Checkin Action',
    fields: [
      {
        name: 'uploadContentOnCheckin',
        label: 'Upload Content On Checkin',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'previewsAction',
    title: 'Previews Action',
    fields: [
      {
        name: 'exportSpreadPagesFlipped',
        label: 'Export Spread Pages Flipped',
        type: 'checkbox',
      },
      {
        name: 'exportCurrentPagePreviewOnly',
        label: 'Export Current Page Preview Only',
        type: 'checkbox',
      },
      {
        name: 'exportPreviewAsSpread',
        label: 'Export Preview As Spread',
        type: 'checkbox',
      },
      {
        name: 'exportPreviewResolution',
        label: 'Export Preview Resolution',
        type: 'checkbox_with_input',
        inputName: 'exportPreviewResolutionValue',
      },
    ],
  },
  {
    id: 'loadAction',
    title: 'Load Action',
    fields: [
      {
        name: 'loadAdsOnLogin',
        label: 'Load Ads On LogIn',
        type: 'checkbox',
      },
      {
        name: 'updateStartPageNumberOnDocumentOpen',
        label: 'Update Start Page Number On Document Open',
        type: 'checkbox',
      },
      {
        name: 'loadLayoutOnOpen',
        label: 'Load Layout On Open',
        type: 'checkbox',
      },
      {
        name: 'eventOnloadRefreshCiner',
        label: 'Event Onload Refresh Ciner (Should be disabled)',
        type: 'checkbox',
        warning: true,
      },
      {
        name: 'eventOnloadRefreshAllImages',
        label: 'Event Onload Refresh All Images',
        type: 'checkbox',
      },
      {
        name: 'loadAdsApplyTextWrap',
        label: 'Load Ads Apply Text Wrap',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'importExportAction',
    title: 'Import Export Action',
    fields: [
      {
        name: 'automaticallyScaleImageOnDrag',
        label: 'Automatically Scale Image On Drag',
        type: 'checkbox',
      },
      {
        name: 'placeUploadTextFormat',
        label: 'Place/Upload Text Format',
        type: 'checkbox_with_select',
        selectName: 'placeUploadTextFormatValue',
        selectOptions: [
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
        ],
      },
      {
        name: 'uploadUnlinkedTextItems',
        label: 'Upload Unlinked Text Items (on Upload Selected or Upload All)',
        type: 'checkbox',
      },
      {
        name: 'uploadUnlinkedImageItems',
        label: 'Upload Unlinked Image Items (on Upload Selected or Upload All)',
        type: 'checkbox',
      },
      {
        name: 'uploadLinkedImageItems',
        label: 'Upload Linked Image Items',
        type: 'checkbox',
      },
      {
        name: 'npLayerUpdate',
        label: 'NP Layer Update (Highlight modified boxes in red)',
        type: 'checkbox',
      },
      {
        name: 'safeUpdate',
        label: 'Safe Update',
        type: 'checkbox',
      },
      {
        name: 'linkImagesAndDoNotDownload',
        label: 'Link Images and do not download them',
        type: 'checkbox',
      },
      {
        name: 'uploadNoneDirtyItems',
        label: 'Upload None Dirty Items',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'textboxAction',
    title: 'Textbox Action',
    fields: [
      {
        name: 'unlinkBoxUponCopyPaste',
        label: 'Unlink Box Upon Copy/Paste',
        type: 'checkbox',
      },
      {
        name: 'sendDeleteBoxCommand',
        label: 'Send Delete Box Command',
        type: 'checkbox',
      },
    ],
  },
  {
    id: 'miscAction',
    title: 'Misc Action',
    fields: [
      {
        name: 'itemTagPosition',
        label: 'Item Tag Position',
        type: 'checkbox_with_select',
        selectName: 'itemTagPositionValue',
        selectOptions: [
          { value: '1', label: '1' },
          { value: '2', label: '2' },
          { value: '3', label: '3' },
          { value: '4', label: '4' },
        ],
      },
      {
        name: 'itemTagEnabled',
        label: 'Item Tag Enabled',
        type: 'checkbox',
      },
      {
        name: 'deleteTemporaryFilesAfter',
        label: 'Delete Temporary Files After',
        type: 'checkbox_with_input_and_suffix',
        inputName: 'deleteTemporaryFilesAfterValue',
        suffix: 'Days',
      },
      {
        name: 'documentNamePatterns',
        label: 'Document Name Patterns (Ex: WTN;DS;)',
        type: 'checkbox_with_input',
        inputName: 'documentNamePatternsValue',
      },
      {
        name: 'makeTempFileNameRandom',
        label: 'Make Temp File Name Random',
        type: 'checkbox',
      },
      {
        name: 'enableFastUpdate',
        label: 'Enable Fast Update',
        type: 'checkbox',
      },
      {
        name: 'showBoxTypePopupOnPaste',
        label: 'Show The Box Type Popup On Paste',
        type: 'checkbox',
      },
      {
        name: 'showBoxTypePopupOnCopyPaste',
        label: 'Show The Box Type Popup On Copy & Paste',
        type: 'checkbox',
      },
      {
        name: 'showBoxTypePopupOnCutPaste',
        label: 'Show The Box Type Popup On Cut & Paste',
        type: 'checkbox',
      },
      {
        name: 'autoRefreshBoxesAfter',
        label: 'Auto Refresh Boxes After',
        type: 'checkbox_with_input_and_suffix',
        inputName: 'autoRefreshBoxesAfterValue',
        suffix: 'seconds',
      },
      {
        name: 'autoUpdateBoxesEvery',
        label: 'Auto Update Boxes Every',
        type: 'checkbox_with_input_and_suffix',
        inputName: 'autoUpdateBoxesEveryValue',
        suffix: 'seconds',
      },
      {
        name: 'exportPreviewEvery',
        label: 'Export Preview Every',
        type: 'checkbox_with_input_and_suffix',
        inputName: 'exportPreviewEveryValue',
        suffix: 'seconds',
      },
      {
        name: 'pluginParams',
        label: 'Plugin Params',
        type: 'checkbox_with_textarea',
        textareaName: 'pluginParamsValue',
      },
      {
        name: 'disableConditionalText',
        label: 'Disable Conditional Text',
        type: 'checkbox',
      },
      {
        name: 'disableResizeBeforeSendToProduction',
        label: 'Disable Resize Before Send To Production',
        type: 'checkbox',
      },
      {
        name: 'sendSinglePagesPdfOnSendToProduction',
        label: 'Send Single Pages PDF On Send To Production',
        type: 'checkbox',
      },
      {
        name: 'refreshImagesHighResOnPdfExport',
        label: 'Refresh Images HighRes On PDF Export',
        type: 'checkbox',
      },
      {
        name: 'updateAllSkipImagesDuringSave',
        label: 'Update All Skip Images During Save',
        type: 'checkbox',
      },
      {
        name: 'applyNextStyleOfFirstpara',
        label: 'Apply Next Style Of Firstpara',
        type: 'checkbox',
      },
      {
        name: 'overflowYellowBox',
        label: 'Overflow Yellow Box',
        type: 'checkbox',
      },
      {
        name: 'emptyAdsYellowBackground',
        label: 'Empty Ads Yellow Background',
        type: 'checkbox',
      },
      {
        name: 'loadAdsCenterInFrame',
        label: 'Load Ads Center In Frame',
        type: 'checkbox',
      },
      {
        name: 'doNotRemoveMissingAds',
        label: 'Do Not Remove Missing Ads',
        type: 'checkbox',
      },
      {
        name: 'validationOnUpdate',
        label: 'Validation On Update',
        type: 'checkbox',
      },
    ],
  },
]; 