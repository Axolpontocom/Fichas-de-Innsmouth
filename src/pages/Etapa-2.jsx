import { Link, useNavigate } from 'react-router-dom';
import './Etapa-2.css'
import { useState } from 'react';
import {JanelaOcupacao} from '../Pagina-Inicial/Janela-Eras';
import Ocupacao from './Ocupacao';
import Ocupacoes from './Ocupacoes.json';
function Etapa2({ficha, onAtualizarFicha}){
        const [OcupacaoEscolhida, setOcupacaoEscolhida] = useState(null);
        const navigate = useNavigate();

    function handleConfirmarOcupacao(ocupacao){
        onAtualizarFicha?.("ocupacao", ocupacao.nome);
        onAtualizarFicha?.("pontosOcupacao", totalPts ?? 0);
        setOcupacaoEscolhida(null)
        navigate("/Etapa3");
    }
    
    function num(valor){
        const n = Number(valor);
        return Number.isFinite(n) ? n : 0;
    }

    function edu2MaisMaiorAtributo(atributos, alternativas) {
        const maiorAtributo = Math.max(
            ...alternativas.map((atributo) => num(atributos?.[atributo]))
        );
        return num(atributos?.EDU) * 2 + maiorAtributo * 2;
    }

    const formulas = {
        edu4: (atributos) => num(atributos?.EDU) * 4,
        edu2ApaDesFor: (atributos) => edu2MaisMaiorAtributo(atributos, ["APA", "DES", "FOR"]),
        edu2PodDes: (atributos) => edu2MaisMaiorAtributo(atributos, ["POD", "DES"]),
        edu2DesFor: (atributos) => edu2MaisMaiorAtributo(atributos, ["DES", "FOR"]),
        edu2ApaPod: (atributos) => edu2MaisMaiorAtributo(atributos, ["APA", "POD"]),
        edu2DesPod: (atributos) => edu2MaisMaiorAtributo(atributos, ["DES", "POD"]),
        edu2Des: (atributos) => num(atributos?.EDU) * 2 + num(atributos?.DES) * 2,
        edu2Apa: (atributos) => num(atributos?.EDU) * 2 + num(atributos?.APA) * 2,
    };

    function calcularPontosOcupacao(ocupacao, atributos) {
        if (!ocupacao) return null;
        const formula = formulas[ocupacao.calculo];
        if (!formula) return 0;
        return formula(atributos);
        }

    const totalPts = calcularPontosOcupacao(OcupacaoEscolhida, ficha?.atributos);    
    return(
        <>
        
        <main className='Etapa2-main'> 
                <header className='Ocupacao'><h1> O que você faz da vida? </h1> </header>
                <Link to ="/Etapa1"><button type="button" className="btn-Voltar">Voltar</button></Link>
                <Link to ="/Etapa3"><button type="button" className="btn-Avancar">Avançar</button></Link>
            <article className='Etapa2-article'>
                <JanelaOcupacao 
                ocupacao={OcupacaoEscolhida} 
                onClose={() => setOcupacaoEscolhida(null)}
                onConfirmar={handleConfirmarOcupacao}
                totalPts = {totalPts}   >
                
                </JanelaOcupacao>

                {Ocupacoes.map((item) => (
                     <Ocupacao 
                     key={item.id ?? item.nome} 
                     ocupacao = {item.nome} 
                     onClick ={() => setOcupacaoEscolhida(item)}> 
                     </Ocupacao>
                ))}
                
            </article>




        </main>
        
        </>
    )
}

export default Etapa2;