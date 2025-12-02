export const defaultMediaFilters = {
  channel_id: [],
  pages: '',
  section_id: [],
  date: null,
  status: '',
  author: [],
  sort: '',
  search_criteria: '',
  page_numbers: '',
  retouched: '',
};


export const mediaSortOptions = [
  { value: 'A_ID', label: 'ID' },
  { value: 'A_TITLE', label: 'Title' },
  { value: 'A_ISSUEDATE', label: 'Issue Date' },
  { value: 'upload_date', label: 'Upload Date' },
  { value: 'A_LASTEDITED', label: 'Last Edited' },
];

export const mediaRetouchedOptions = [
  { value: '', label: 'All' },
  { value: '1', label: 'Retouched' },
  { value: '0', label: 'Not Retouched'},
];


export const MEDIA_ACTIONS_DROPDOWN = [
  { value: 'changeStatus', label: 'Change Status' },
  { value: 'revertImage', label: 'Revert Image' },
  { value: 'sendToClaro', label: 'Send to Claro' },
];



// Utility function to convert Base64 to a File object
export const base64ToFile = (base64, filename) => {
  const arr = base64.split(',');
  const mime = arr[0].match(/:(.*?);/)[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};