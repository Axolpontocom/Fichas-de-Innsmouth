import CardPersonagem from './CardPersonagem';
import './PaginaInicial.css';

function PaginaInicial() {
    return (
     <>
     <header className="pagina-inicial__header">
        <h1>Fichas de Innsmouth</h1>
        <section className="pagina-inicial__section">
            <button className="pagina-inicial__button">Criar ficha</button>
            <button className="pagina-inicial__button">Importar ficha</button>
            <button className="pagina-inicial__button">Exportar ficha</button>
        </section>

     </header>
    
    <main className="pagina-inicial__main">
        <article className="pagina-inicial__article">
           <CardPersonagem></CardPersonagem>

        </article>
 
 
    </main>
     
     
     </>   
        
    );
}

export default PaginaInicial