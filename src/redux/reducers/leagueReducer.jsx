import {
  FETCH_LEAGUES_REQUEST,
  FETCH_LEAGUES_SUCCESS,
  FETCH_LEAGUES_FAILURE,
  ADD_LEAGUE,
  UPDATE_LEAGUE,
} from "../constants";
import { defaultLeagues } from "../../data/initialData";
import { nextId } from "../../utils/helpers";


const initialState = {
  leagues: defaultLeagues,
  loading: false,
  error: null,
};

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_LEAGUES_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_LEAGUES_SUCCESS: {
      
      const merged = [...state.leagues];
      action.payload.forEach((league) => {
        const exists = merged.some((l) => l.name.toLowerCase() === league.name.toLowerCase());
        if (!exists) merged.push({ ...league, id: nextId(merged) });
      });
      return { ...state, loading: false, leagues: merged };
    }
    case FETCH_LEAGUES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case ADD_LEAGUE:
      return {
        ...state,
        leagues: [...state.leagues, { ...action.payload, id: nextId(state.leagues) }],
      };
    case UPDATE_LEAGUE:
      return {
        ...state,
        leagues: state.leagues.map((l) => (l.id === action.payload.id ? action.payload : l)),
      };
    default:
      return state;
  }
}
