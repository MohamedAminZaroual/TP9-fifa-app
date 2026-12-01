import history from "../../history";
import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGOUT,
  FETCH_LEAGUES_REQUEST,
  FETCH_LEAGUES_SUCCESS,
  FETCH_LEAGUES_FAILURE,
} from "../constants";

// Actions autorisées même si l'utilisateur n'est pas connecté
const PUBLIC_ACTIONS = [
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGOUT,
  FETCH_LEAGUES_REQUEST,
  FETCH_LEAGUES_SUCCESS,
  FETCH_LEAGUES_FAILURE,
];

// Middleware créé manuellement : store => next => action
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`Action : ${action.type}`);
  console.log("Action :", action);
  console.log("État avant :", store.getState());

  // Vérifie si l'utilisateur est connecté
  const { isAuthenticated } = store.getState().auth;
  if (!isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
    console.warn("Utilisateur non connecté : action bloquée, redirection vers /login");
    console.groupEnd();
    history.push("/login");
    return; // l'action n'atteint pas les reducers
  }

  const result = next(action);
  console.log("État après :", store.getState());
  console.groupEnd();
  return result;
};

export default loggerMiddleware;
