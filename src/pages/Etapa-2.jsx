import { Link } from 'react-router-dom';
import './Etapa-2.css'
import { useState } from 'react';
import JanelaEras from '../Pagina-Inicial/Janela-Eras';
import Ocupacao from './Ocupacao';
function Etapa2(){
        const [isJanelaErasOpen, setIsJanelaErasOpen] = useState(false);
    
    return(
        <>
        
        <main className='Etapa2-main'> 
                <header className='Ocupacao'><h1> O que você faz da vida? </h1> </header>
                <Link to ="/Etapa1"><button type="button" className="btn-Voltar">Voltar</button></Link>
                <Link to ="/Etapa3"><button type="button" className="btn-Avancar">Avançar</button></Link>
            <article className='Etapa2-article'>
                <JanelaEras isOpen={isJanelaErasOpen} onClose={() => setIsJanelaErasOpen(false)}>Muita aura?</JanelaEras>
                <Ocupacao ocupacao = "Advogado" onClick ={() => setIsJanelaErasOpen(true)} > </Ocupacao>
                <Ocupacao ocupacao = "Andarilho "onClick ={() => setIsJanelaErasOpen(true)} > </Ocupacao>
                <Ocupacao ocupacao = "Antiquário " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Arqueólogo " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Artista " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Atleta " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Autor "onClick ={() => setIsJanelaErasOpen(true)} > </Ocupacao>
                <Ocupacao ocupacao = "Bibliotecário " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Clero, Membro do" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Criminoso " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Detetive Particular" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Diletante " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Engenheiro " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Escritor / Roteirista" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Explorador" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Fanático  " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Fazendeiro " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Investigador de Polícia" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Jornalista " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Médico " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Músico " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Ocultista " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Oficial de Polícia" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Oficial Militar" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Parapsicólogo" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Piloto" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Professor Universitário" onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                <Ocupacao ocupacao = "Soldado " onClick ={() => setIsJanelaErasOpen(true)}> </Ocupacao>
                
                
            </article>




        </main>
        
        </>
    )
}

export default Etapa2;