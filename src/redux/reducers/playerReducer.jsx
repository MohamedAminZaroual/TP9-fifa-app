import { ADD_PLAYER, UPDATE_PLAYER } from "../constants";
import { initialPlayers } from "../../data/initialData";
import { nextId } from "../../utils/helpers";

const initialState = { players: initialPlayers };

export default function playerReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PLAYER:
      return {
        ...state,
        players: [...state.players, { ...action.payload, id: nextId(state.players) }],
      };
    case UPDATE_PLAYER:
      return {
        ...state,
        players: state.players.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    default:
      return state;
  }
}
