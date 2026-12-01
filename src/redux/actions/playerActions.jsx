import { ADD_PLAYER, UPDATE_PLAYER } from "../constants";

export const addPlayer = (player) => ({ type: ADD_PLAYER, payload: player });
export const updatePlayer = (player) => ({ type: UPDATE_PLAYER, payload: player });
