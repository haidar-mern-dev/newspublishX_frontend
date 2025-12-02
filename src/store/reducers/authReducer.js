const initialState = {
  token: localStorage.getItem('token') || null,
  userId: localStorage.getItem('userId') || null,
  redirectAfterLogin: sessionStorage.getItem('redirectAfterLogin') || null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('userId', action.payload.USERID);
      
      return {
        ...state,
        token: action.payload.token,
        userId: action.payload.USERID,
        redirectAfterLogin: null,
      };
    case 'LOGOUT':
      if (!sessionStorage.getItem('redirectAfterLogin')) {
        sessionStorage.setItem('redirectAfterLogin', window.location.pathname);
      }

      localStorage.clear();
      return {
        ...state,
        token: null,
        userId: null,
        redirectAfterLogin: window.location.pathname,
      };
    case 'SET_REDIRECT_PATH':
      // Add a new action to manually set redirect path
      sessionStorage.setItem('redirectAfterLogin', action.payload);
      return {
        ...state,
        redirectAfterLogin: action.payload,
      };
    default:
      return state;
  }
};

export default authReducer;
