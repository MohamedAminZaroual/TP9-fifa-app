# TP 9 - FIFA (React 18 + Redux classique)

Application de gestion des championnats, clubs, joueurs et matchs.

## Technologies
- React 18 (create-react-app) + react-router-dom v6
- Redux classique : `createStore`, `combineReducers`, `applyMiddleware`
- Middlewares : `redux-thunk` + `loggerMiddleware` (créé manuellement)
- `useSelector` / `useDispatch`
- react-icons

## Lancer le projet
```bash
npm install
npm start
```
Au premier lancement, aucun utilisateur n'existe : cliquer sur le lien d'inscription, créer un compte, puis se connecter.

## Structure
```
src/
  redux/ (actions, reducers, middleware, store.js, constants.js)
  data/initialData.js
  components/ (Navbar, ProtectedRoute, Avatar, ListHeader, PlayerCard, MatchCard)
  pages/ (auth, leagues, clubs, players, matchs, Home, About)
  utils/ (helpers.js, stats.js)
```

## Captures d'écran
(ajouter ici les captures : login, register, accueil, listes, formulaires, détails, console du logger)
