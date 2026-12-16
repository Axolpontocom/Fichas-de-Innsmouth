import './Ocupacao.css'

function Ocupacao({ocupacao, onClick}){

    return(
      <>
    <div className='main-ocupacao' onClick={onClick}>
            <h1>{ocupacao}</h1>
    </div>
      </>  
    );

}

export default Ocupacao;