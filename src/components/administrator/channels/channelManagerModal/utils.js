export const setNPressPresetFormikValue = (data, list) => {
  const ans = list.find((item) => item.np_id === data);
  return ans ? { value: ans.np_id, label: ans.np_preset_name } : '';
}

export const setPresetFormikValue = (data, list) => {
  const ans = list.find((item) => item.dsp_id === data);
  return ans ? { value: ans.dsp_id, label: ans.dsp_name } : '';
}

export const setEditionFormikValue = (data, editionList) => {
  console.log(data, editionList);
  const ans = editionList.filter((item) => {
    if (data.includes(item.PUB_ID))
      return item
  });
  return ans.map((item) => ({ value: item.PUB_ID, label: item.PUB_NAME }));
}

export const setArrayFormikToBoolean = (value) => {
  if (value) {
    return true;
  }
  return false;
}

export const parseTimePreservingHHmm = (isoString) => {
  if (!isoString) return null;

  const [hour, minute] = isoString.substring(11, 16).split(':');
  const date = new Date();
  date.setHours(parseInt(hour, 10));
  date.setMinutes(parseInt(minute, 10));
  date.setSeconds(0);
  date.setMilliseconds(0);

  return date;
}