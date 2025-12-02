const initialState = {
    isEdit: false,
    loading: false,
  };
  
  const userManagementAddEditReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'IS_EDIT':
        return {
          ...state,
          isEdit: action.payload,
        };
      case 'LOADING':
        return {
          ...state,
          loading: action.payload,
        };
      default:
        return state;
    }
  };
  
  export default userManagementAddEditReducer;
  