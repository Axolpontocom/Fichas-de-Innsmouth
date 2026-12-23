import './Janela-Eras.css'

function JanelaEras({ isOpen, onClose, children}){
    if(!isOpen) return null;
    
    return(
    <div className="janela-eras__overlay" onClick={onClose} >
            
        <div className="janela-eras__content" onClick={(e) => e.stopPropagation()}>
            {children}
        </div>
        <button className="janela-eras__close" onClick={onClose}>
            ✕
        </button>
    </div>

    )


}


function JanelaOcupacao({ onConfirmar, onClose, ocupacao, totalPts}){
    if(!ocupacao) return null;

    const pericias = ocupacao.pericias || [];
    const metade = Math.ceil(pericias.length / 2);
    const colunaEsquerda = pericias.slice(0, metade);
    const colunaDireita = pericias.slice(metade);   
    
    return(
    <div className="janela-eras__overlay" onClick={onClose} >
            <p className='Text-overlay'>Os calculos que você pode escolher o atributo, sempre consideram o maior valor automaticamente</p>
        <div className="janela-eras__content" onClick={(e) => e.stopPropagation()}>
            <h1>{ocupacao.nome}</h1>
            <h3>Nivel de credito: {ocupacao.credito}</h3>
            <h3>Pontos de Pericia: {ocupacao.Pts} = {totalPts}</h3>
                <div className='Janela-baixo'>
                <h3>
                    {ocupacao.descricao}
                </h3>
                <ul>
                    {colunaEsquerda.map((pericias, i ) =>(
                        <li key={`${pericias}-${i}`}>{pericias}</li>
                    ))}
                </ul>
                  <ul>
                    {colunaDireita.map((pericias, i ) =>(
                        <li key={`${pericias}-${i}`}>{pericias}</li>
                    ))}
                </ul>
                </div>
                <button
                    type="button"
                    className="btn-Escolher-Ocupacao"
                    onClick={() => onConfirmar(ocupacao)}>
                Escolher ocupação e avançar
                </button>
        </div>
        <button className="janela-eras__close" onClick={onClose}>
            ✕
        </button>
    </div>

    )


}

export default JanelaEras;
export { JanelaOcupacao };