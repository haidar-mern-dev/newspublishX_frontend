const initialState = {
  breadcrumbs:  [],
};

const storyArchiveReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'GET_ARCHIVE_BREADCRUMBS':
      return {
        ...state,
        breadcrumbs: action.payload,
      };
    default:
      return state;
  }
};

export default storyArchiveReducer;
