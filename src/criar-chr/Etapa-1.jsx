import "./Etapa-1.css";
import { useState } from "react";
import Fotochr from "./foto-chr";
import Atributo from "./Atributo";
function Etapa1() {
  
  const [modoAtual, setModoAtual] = useState("manual");
  function handleTrocarModo(novoModo) {
    setModoAtual(novoModo);
    
  }
  const [atributos, setAtributos] = useState({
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

  function handleMudarAtributo(nomeAtributo, novoValor) {
    setAtributos((prev) => ({
      ...prev,
      [nomeAtributo]: novoValor,
    }));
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
  handleMudarAtributo(nomeAtributo, novoValor);
  
}



  const opcoesQuickFire = [40, 50, 50, 50, 60, 60, 70, 80];
  const [indicesQuickFire, setIndicesQuickFire] = useState({
    FOR: "",
    CON: "",
    TAM: "",
    DES: "",
    APA: "",
    INT: "",
    POD: "",
    EDU: "",
  });
  const indicesOcupados = Object.values(indicesQuickFire).filter(
    (idx) => idx !== "",
  );
  function handleEscolherQuickFire(nomeAtributo, IndiceEscolhido) {
    setIndicesQuickFire((prev) => ({
      ...prev,
      [nomeAtributo]: IndiceEscolhido,
    }));
    const novoValor =
      IndiceEscolhido === "" ? 0 : opcoesQuickFire[Number(IndiceEscolhido)];
    handleMudarAtributo(nomeAtributo, novoValor);
  }

  const ptsTotal = 460;
  const atrCompra = ["FOR", "CON", "TAM", "DES", "APA", "INT", "POD", "EDU"];

  const ptsGasto = atrCompra.reduce((soma, nome) => soma + (Number(atributos[nome]) || 0), 0);
  const ptsRestante = ptsTotal - ptsGasto;

  function handleComprarPts(nomeAtributo, valorDigitado){
    const valorAtual = Number(atributos[nomeAtributo]) || 15;
    const outrosGastos = ptsGasto - valorAtual;
    const gastoMax = ptsTotal - outrosGastos;

    const teto = Math.min(90, gastoMax);
    const valorAjustado = Math.max(0, Math.min(valorDigitado, teto));

    handleMudarAtributo(nomeAtributo, valorAjustado);
  }





  const [idade, setIdade] = useState("");

  const [foto, setFoto] = useState("./src/assets/Avatar-Default.avif");

    function handleTrocarFoto(event){
        const arquivo = event.target.files[0];
    
        if(arquivo){
            const urlTemporaria = URL.createObjectURL(arquivo);
            setFoto(urlTemporaria);
        }
    }

  const[nome, setNome] = useState("");
  
  const modoSor = modoAtual === "manual" ? "manual" : "rolagem";

console.log("Nome do personagem ", nome);
console.log("Idade do personagem ", idade);
console.log("Atributos do personagem\n ", atributos);
console.log("Link da foto do personagem \n", foto);


  return (
    <>
      <main className="Etapa1-main">
        
          <a href="/"><button className="btn-Voltar">Voltar</button></a>
          <a href="/Etapa2"><button className="btn-Avancar"
          onClick={(e) => {
            const nomeVazio = (nome || "" ).trim();
            const idadeVazio = Number(idade);
            const atributosValidos = Object.values(atributos || {}).every(
            (val) => typeof val === "number" && !Number.isNaN(val) && val > 0);

              if (!nomeVazio || Number.isNaN(idadeVazio) || idadeVazio < 15 || !atributosValidos ){
                e.preventDefault();
                alert("Preencha o nome, uma idade válida (15+) e os atributos antes de avançar.");
              }
              
          }
          }
          >
            
            Avançar
            
            </button></a>
        <article className="Etapa1-article">
          <article className="Etapa1-cima">
            <section>
              <form className="Info-Basica">
                <label>Nome</label>
                <br></br>
                <br></br>
                <input className="input-Etapa1" value={nome} placeholder="Nyarlathotep" onChange={(e) => setNome(String(e.target.value))}></input>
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
                  value={idade}
                  placeholder="99"
                  onChange={(e) => setIdade(Number(e.target.value))}
                  onBlur={(e) => {
                    const num = Number(e.target.value);
                      if (num < 15) {
                      setIdade(15);
                    } 
                    else if (num > 100) {
                      setIdade(100);  
                    }
                   }
                  }
                  
                ></input>
              </form>
            </section>
            <section className="foto">
              <Fotochr foto={foto} onTrocarFoto={handleTrocarFoto} />
            </section>
          </article>

          <article className="Etapa1-baixo">
            <section className="Atributo-opcao">
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("manual");
                  setAtributos({
                    FOR: "",
                    CON: "",
                    TAM: "",
                    DES: "",
                    APA: "",
                    INT: "",
                    POD: "",
                    EDU: "",
                    SOR: "",
                  });
                }}
              >
                LIVRE
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("rolagem");
                  setAtributos({
                    FOR: "",
                    CON: "",
                    TAM: "",
                    DES: "",
                    APA: "",
                    INT: "",
                    POD: "",
                    EDU: "",
                    SOR: "",
                  });
                }}
              >
                ROLAGEM
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("quickFire");
                  setAtributos({
                    FOR: "",
                    CON: "",
                    TAM: "",
                    DES: "",
                    APA: "",
                    INT: "",
                    POD: "",
                    EDU: "",
                    SOR: "",
                  });
                }}
              >
                TIRO RÁPIDO
              </button>
              <button
                className="Etapa1-button"
                onClick={() => {
                  handleTrocarModo("compra");
                  setAtributos({
                    FOR: "",
                    CON: "",
                    TAM: "",
                    DES: "",
                    APA: "",
                    INT: "",
                    POD: "",
                    EDU: "",
                    SOR: "",
                  });
                }}
              >
                COMPRA DE PONTOS
              </button>
            </section>
            {modoAtual === "compra" && (<p className="contadorPts">Pontos: <strong>{ptsRestante}</strong>/<strong>{ptsTotal}</strong></p>)}
            <section className="Atributos">
              <Atributo
                nome="FOR"
                modo={modoAtual}
                valor={atributos.FOR}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.FOR}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="CON"
                modo={modoAtual}
                valor={atributos.CON}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.CON}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="EDU"
                modo={modoAtual}
                valor={atributos.EDU}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.EDU}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="TAM"
                modo={modoAtual}
                valor={atributos.TAM}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.TAM}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="DES"
                modo={modoAtual}
                valor={atributos.DES}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.DES}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="APA"
                modo={modoAtual}
                valor={atributos.APA}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.APA}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="POD"
                modo={modoAtual}
                valor={atributos.POD}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.POD}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="INT"
                modo={modoAtual}
                valor={atributos.INT}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.INT}
                indicesOcupados={indicesOcupados}
                onRolar={handleRolagem}
                onCompra={handleComprarPts}
                onEscolherQuickFire={handleEscolherQuickFire}
              >
                {" "}
              </Atributo>
              <Atributo
                nome="SOR"
                modo={modoSor}
                valor={atributos.SOR}
                onChange={handleMudarAtributo}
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
