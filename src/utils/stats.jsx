import { STATUS } from "./helpers";

// matchs terminés d'un club
export const finishedMatchsOf = (matchs, clubId) =>
  matchs.filter(
    (m) => m.status === STATUS.DONE && (m.homeClubId === clubId || m.awayClubId === clubId)
  );

// id du club gagnant (null si match non terminé ou match nul)
export const winnerId = (match) => {
  if (match.status !== STATUS.DONE) return null;
  if (match.homeScore > match.awayScore) return match.homeClubId;
  if (match.awayScore > match.homeScore) return match.awayClubId;
  return null;
};

export const clubWins = (matchs, clubId) =>
  matchs.filter((m) => winnerId(m) === clubId).length;

// nombre de buts d'un joueur (dans tous les matchs)
export const playerGoals = (matchs, playerId) =>
  matchs.reduce(
    (total, m) =>
      total +
      (m.homeScorers || []).filter((id) => id === playerId).length +
      (m.awayScorers || []).filter((id) => id === playerId).length,
    0
  );
