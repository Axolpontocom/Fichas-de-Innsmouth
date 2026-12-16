import "./Etapa-1.css";
import { useState } from "react";
import Fotochr from "./foto-chr";
import Atributo from "./Atributo";
import { Link, useNavigate } from "react-router-dom";
function Etapa1({ficha, onAtualizarFicha,onAtualizarAtributo}) {
  
  const [modoAtual, setModoAtual] = useState(ficha.modoAtributo || "manual");
  
    const opcoesQuickFire = [40, 50, 50, 50, 60, 60, 70, 80];  
    const [indiceQuickFire, setIndiceQuickFire  ] = useState({
    FOR: "",
    CON: "",
    TAM: "",
    DES: "",
    APA: "",
    INT: "",
    POD: "",
    EDU: "",
    SOR: ""
  });

    const indicesOcupados = Object.values(indiceQuickFire).filter(
    (idx) => idx !== "",
  );

  function handleTrocarModo(novoModo){
    setModoAtual(novoModo);
    onAtualizarFicha("modoAtributo", novoModo)
  }


  function handleEscolherQuickFire(nomeAtributo, IndiceEscolhido) {
    setIndiceQuickFire((prev) => ({
      ...prev,
      [nomeAtributo]: IndiceEscolhido,
    }));
    const novoValor =
      IndiceEscolhido === "" ? 0 : opcoesQuickFire[Number(IndiceEscolhido)];
    onAtualizarAtributo(nomeAtributo, novoValor);
  }
  const navigate = useNavigate();
  function handleAvançar(){
        const nomeVazio = (ficha.nome || "" ).trim();
        const idadeVazio = Number(ficha.idade);
        const atributosValidos = Object.values(ficha.atributos).every(
          (val) => typeof val === "number" && !Number.isNaN(val) && val > 0);
            if (!nomeVazio || Number.isNaN(idadeVazio) || idadeVazio < 15 || !atributosValidos ){
              alert("Etapa incompleta");
              return;
              }
        navigate("/Etapa2");
  }



function rolarDados(lados){
  return Math.floor(Math.random() * lados) + 1
}
function rolarAtributos(nomeAtributo){
  const Atr2d6 = ["TAM", "INT", "EDU"];
  if (Atr2d6.includes(nomeAtributo)){
    const soma2d6 = rolarDados(6) + rolarDados(6);
    return (soma2d6 + 6) * 5;
  }
  
  const soma3d6 = rolarDados(6) + rolarDados(6) + rolarDados(6);
  return soma3d6 *5;
}
function handleRolagem(nomeAtributo) {
  const novoValor = rolarAtributos(nomeAtributo);
  onAtualizarAtributo(nomeAtributo, novoValor);
  
}




  const ptsTotal = 460;
  const atrCompra = ["FOR", "CON", "TAM", "DES", "APA", "INT", "POD", "EDU"];

  const ptsGasto = atrCompra.reduce((soma, nome) => soma + (Number(ficha.atributos[nome]) || 0), 0);
  const ptsRestante = ptsTotal - ptsGasto;

  function handleComprarPts(nomeAtributo, valorDigitado){
    const valorAtual = Number(Atributo[nomeAtributo]) || 15;
    const outrosGastos = ptsGasto - valorAtual;
    const gastoMax = ptsTotal - outrosGastos;

    const teto = Math.min(90, gastoMax);
    const valorAjustado = Math.max(15, Math.min(valorDigitado, teto));

    onAtualizarAtributo(nomeAtributo, valorAjustado);
  }
  
  const modoSor = modoAtual === "manual" ? "manual" : "rolagem";

console.log("Nome do personagem ", ficha.nome);
console.log("Idade do personagem ", ficha.idade);
console.log("Atributos do personagem\n ", ficha.atributos);
console.log("Link da foto do personagem \n", ficha.foto);


  return (
    <>
      <main className="Etapa1-main">
        
        <article className="Etapa1-article">
          <Link to="/"><button type="button" className="btn-Voltar">Voltar</button></Link>
          <button
            type="button"
            className="btn-Avancar"
            onClick={handleAvançar}
          >
            Avançar
          </button>
          <article className="Etapa1-cima">
            <section>
              <form className="Info-Basica" onSubmit={(e) => e.preventDefault()}>
                <label>Nome</label>
                <br></br>
                <br></br>
                <input className="input-Etapa1" value={ficha.nome} placeholder="Nyarlathotep" onChange={(e) => onAtualizarFicha("nome", e.target.value)}></input>
                <br></br>
                <br></br>

                <label>Idade</label>
                <br></br>
                <br></br>
                <input
                  className="input-Etapa1"
                  type="number"
                  max={100}
                  min={15}
                  value={ficha.idade}
                  placeholder="99"
                  onChange={(e) => onAtualizarFicha("idade", Number(e.target.value))}
                  onBlur={(e) => {
                    const num = Number(e.target.value);
                      if (num < 15) {
                      onAtualizarFicha("idade", 15);
                    } 
                    else if (num > 100) {
                      onAtualizarFicha("idade", 100);  
                    }
                   }
                  }
                  
                ></input>
              </form>
            </section>
            <section className="foto">
              <Fotochr foto={ficha.foto} onTrocarFoto={(novaUrl) => onAtualizarFicha("foto", novaUrl)} />
            </section>
          </article>

          <article className="Etapa1-baixo">
            <section className="Atributo-opcao">
              <button
                type="button"
                className="Etapa1-button"
                onClick={() => { handleTrocarModo("manual")}}>
                LIVRE
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("rolagem")}}>
                ROLAGEM
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("quickFire")}}>
                TIRO RÁPIDO
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("compra")}}>
                COMPRA DE PONTOS
              </button>
            </section>

            {modoAtual === "compra" && (<p className="contadorPts">Pontos: <strong>{ptsRestante}</strong>/<strong>{ptsTotal}</strong></p>)}
            <section className="Atributos">
              <Atributo
              nome="FOR"
              modo={modoAtual}
              valor={ficha.atributos.FOR}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.FOR}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="CON"
              modo={modoAtual}
              valor={ficha.atributos.CON}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.CON}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="EDU"
              modo={modoAtual}
              valor={ficha.atributos.EDU}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.EDU}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="TAM"
              modo={modoAtual}
              valor={ficha.atributos.TAM}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.TAM}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="DES"
              modo={modoAtual}
              valor={ficha.atributos.DES}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.DES}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="APA"
              modo={modoAtual}
              valor={ficha.atributos.APA}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.APA}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="POD"
              modo={modoAtual}
              valor={ficha.atributos.POD}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.POD}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="INT"
              modo={modoAtual}
              valor={ficha.atributos.INT}
              onChange={onAtualizarAtributo}
              opcoes={opcoesQuickFire}
              indiceSelecionado={indiceQuickFire.INT}
              indicesOcupados={indicesOcupados}
              onEscolherQuickFire={handleEscolherQuickFire}
              onRolar={handleRolagem}
              onCompra={handleComprarPts}
              >
                {" "}
              </Atributo>
              <Atributo
              nome="SOR"
              modo={modoSor}
              valor={ficha.atributos.SOR}
              onChange={onAtualizarAtributo}
              onRolar={handleRolagem}
              >
                {" "}
              </Atributo>



            </section>
          </article>
        </article>
      </main>
      
    </>

  );
  
}

export default Etapa1;
