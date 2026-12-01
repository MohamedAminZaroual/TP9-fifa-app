import { ADD_CLUB, UPDATE_CLUB } from "../constants";
import { initialClubs } from "../../data/initialData";
import { nextId } from "../../utils/helpers";

const initialState = { clubs: initialClubs };

export default function clubReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_CLUB:
      return { ...state, clubs: [...state.clubs, { ...action.payload, id: nextId(state.clubs) }] };
    case UPDATE_CLUB:
      return {
        ...state,
        clubs: state.clubs.map((c) => (c.id === action.payload.id ? action.payload : c)),
      };
    default:
      return state;
  }
}
