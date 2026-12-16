import { Link } from "react-router-dom";
import "./Not-Found.css";

export function NotFound() {
  return (
    <main className="not-found">
      <section className="not-found__content" aria-labelledby="not-found-title">
        <p className="not-found__eyebrow">Cuidado Mortal</p>
        <h1 className="not-found__code" aria-label="Erro 404">404</h1>
        <h2 className="not-found__title" id="not-found-title">
          Aqui jaz conhecimentos proibidos...
        </h2>
        <p className="not-found__message">
          Essa pagina não está pronta para sua mente insignificante.
        </p>
        <Link className="not-found__link" to="/">
          Volte para a "Realidade"
        </Link>
      </section>
    </main>
  );
}
