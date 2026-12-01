import { LOGIN_SUCCESS, LOGIN_FAILURE, REGISTER_SUCCESS, LOGOUT } from "../constants";

const initialState = {
  isAuthenticated: false,
  user: null,
  users: [],
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case REGISTER_SUCCESS:
      return { ...state, users: [...state.users, action.payload] };
    case LOGIN_SUCCESS:
      return { ...state, isAuthenticated: true, user: action.payload };
    case LOGIN_FAILURE:
    case LOGOUT:
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}
