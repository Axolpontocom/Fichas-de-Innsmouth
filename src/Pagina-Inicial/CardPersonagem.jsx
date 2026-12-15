import './CardPersonagem.css'

function CardPersonagem() {
    return (
    <section className="card-personagem">
        <img className="card-personagem__imagem" src="https://via.placeholder.com/avatar/default.png" alt="Imagem do Personagem" />
        <h2 className="card-personagem__titulo">Nome do Personagem</h2>
        <p className="card-personagem__descricao">Descrição do personagem...</p>
        <button className="card-personagem__button">Editar</button>
        <button className="card-personagem__button2">Excluir</button>
    </section>
        
    )
         }

export default CardPersonagem;