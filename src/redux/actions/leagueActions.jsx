import {
  FETCH_LEAGUES_REQUEST,
  FETCH_LEAGUES_SUCCESS,
  FETCH_LEAGUES_FAILURE,
  ADD_LEAGUE,
  UPDATE_LEAGUE,
} from "../constants";

const API_URL = "https://worldcup26.ir/get/soccer/leagues";

// Transforme n'importe quelle valeur de l'API en texte affichable
// (évite de planter React si l'API renvoie un objet à la place d'un texte)
const toText = (value, fallback) => {
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (value && typeof value === "object") return String(value.name || value.title || fallback);
  return fallback;
};

const getName = (item) => item && (item.name || item.league_name || item.title);

// Restructure un objet de l'API selon la structure demandée dans l'annexe.
// L'id est donné par le reducer (voir leagueReducer).
const mapLeague = (item) => ({
  name: toText(getName(item), "Championnat"),
  country: toText(item.country || item.country_name || item.nation, "Inconnu"),
  season: toText(item.season || item.season_name, "2026-27"),
  year: Number(item.year) || 2026,
  status: item.status === "suspendu" ? "suspendu" : "active",
});

// Thunk : action asynchrone (nécessite redux-thunk)
export const fetchLeagues = () => async (dispatch) => {
  dispatch({ type: FETCH_LEAGUES_REQUEST });

  // on abandonne la requête si l'API ne répond pas au bout de 5 secondes
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(API_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
    const data = await response.json();
    const list = Array.isArray(data) ? data : data.leagues || data.data || [];
    if (!Array.isArray(list)) throw new Error("Format de réponse inattendu");

    const leagues = list.filter(getName).slice(0, 10).map(mapLeague);
    dispatch({ type: FETCH_LEAGUES_SUCCESS, payload: leagues });
  } catch (error) {
    dispatch({ type: FETCH_LEAGUES_FAILURE, payload: error.message });
  } finally {
    clearTimeout(timer);
  }
};

export const addLeague = (league) => ({ type: ADD_LEAGUE, payload: league });
export const updateLeague = (league) => ({ type: UPDATE_LEAGUE, payload: league });
