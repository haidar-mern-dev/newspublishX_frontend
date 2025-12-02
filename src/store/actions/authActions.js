export const loginSuccess = (token) => ({
  type: 'LOGIN_SUCCESS',
  payload: token,
});

export const logout = () => ({
  type: 'LOGOUT',
});

export const setRedirectPath = (path) => ({
  type: 'SET_REDIRECT_PATH',
  payload: path,
});