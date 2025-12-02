import moment from 'moment';

export const dateAndTimeFormat = (date) => {
  // 2024/05/30, 19:12
  return moment(date).format('DD/MM/YYYY, HH:mm');
};

export const dateFormat = (date) => {
  // 2024/05/30, 19:12
  return moment(date).format('DD/MM/YYYY');
};

export const dateAndTimeFormatWithSeconds = (date) => {
  // 2024/05/30 16:34:35
  return moment(date).format('DD/MM/YYYY, HH:mm:ss');
};

export const parseSectionParam = (str) => {
  const parts = str.split('-').map((s) => parseInt(s, 10));
  if (parts.length === 1) {
    return { section_id: parts[0] };
  }
  const len = parts.length;
  return {
    section_id: parts[0], // penultimate
    parent_id: parts[len - 1], // last
  };
};
