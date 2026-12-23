import CardPersonagem from './CardPersonagem';
import JanelaEras from './Janela-Eras';
import {useState} from 'react';
import './PaginaInicial.css';
import { Link } from 'react-router-dom';

function PaginaInicial({onAtualizarFicha, ficha}) {
    const [isJanelaErasOpen, setIsJanelaErasOpen] = useState(false);
    return (
     <>
     <div className="Noise-Overlay"></div>
     <header className="pagina-inicial__header">
        <h1>Fichas de Innsmouth</h1>
        <section className="pagina-inicial__section">
            <button className="pagina-inicial__button" onClick ={() => setIsJanelaErasOpen(true)} >
                Criar ficha
            </button>
            <button className="pagina-inicial__button">Importar ficha</button>
            <button className="pagina-inicial__button">Exportar ficha</button>
        </section>

     </header>
    
    <main className="pagina-inicial__main">
        <article className="pagina-inicial__article">
           <JanelaEras isOpen={isJanelaErasOpen} onClose={() => setIsJanelaErasOpen(false)}>
            <h2>Em que era você se encontra?</h2>
            <button className="pagina-inicial__button" onClick={(e) => setIsJanelaErasOpen(false)}>Era Medieval</button>
          <Link to = "/Etapa1"> <button value={"anos 20's"} className="pagina-inicial__button" onClick={() => {setIsJanelaErasOpen(false); onAtualizarFicha("era","Anos 20's");}}>Anos 20's</button> </Link>
            <button className="pagina-inicial__button" onClick={() => setIsJanelaErasOpen(false)}>Era Moderna</button>
            </JanelaEras>
            <CardPersonagem></CardPersonagem>

        </article>
 
 
    </main>
     
     
     </>   
        
    );
}

export default PaginaInicial