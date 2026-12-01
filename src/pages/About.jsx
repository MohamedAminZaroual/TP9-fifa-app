export default function About() {
  return (
    <div className="card">
      <h1>À propos</h1>
      <p>
        Cette application a été développée pour une fédération de football. Elle permet aux
        administrateurs de centraliser la gestion des championnats, des clubs, des joueurs et
        des matchs de la saison.
      </p>
      <p>
        Elle est réalisée avec React 18 et Redux (combineReducers, redux-thunk et un middleware
        personnalisé). Toutes les données sont stockées dans le store Redux et gérées côté client.
      </p>
    </div>
  );
}
