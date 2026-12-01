import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGOUT,
} from "../constants";


export const login = (username, password) => (dispatch, getState) => {
  const user = getState().auth.users.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    dispatch({ type: LOGIN_SUCCESS, payload: user });
    return true;
  }
  dispatch({ type: LOGIN_FAILURE });
  return false;
};

export const register = (user) => (dispatch, getState) => {
  const exists = getState().auth.users.some((u) => u.username === user.username);
  if (exists) {
    dispatch({ type: REGISTER_FAILURE });
    return false;
  }
  dispatch({ type: REGISTER_SUCCESS, payload: user });
  return true;
};

export const logout = () => ({ type: LOGOUT });
