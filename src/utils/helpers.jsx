export const STATUS = { UPCOMING: "À venir", LIVE: "En cours", DONE: "Terminé" };

export const STATUS_CLASS = {
  "À venir": "badge-blue",
  "En cours": "badge-orange",
  Terminé: "badge-green",
};

export const POSITIONS = ["Gardien", "Défenseur", "Milieu", "Attaquant"];

// id suivant = plus grand id + 1
export const nextId = (items) =>
  items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;

export const formatDate = (date, time) => (time ? `${date} à ${time}` : date);
