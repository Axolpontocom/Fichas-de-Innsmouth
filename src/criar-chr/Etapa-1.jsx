import "./Etapa-1.css";
import { useState } from "react";
import Fotochr from "./foto-chr";
import Atributo from "./Atributo";
function Etapa1() {
  const modos = ["manual", "quickFire", "rolagem", "compra"];
  const [modoAtual, setModoAtual] = useState("manual");
  function handleTrocarModo(novoModo) {
    setModoAtual(novoModo);
  }
  const [atributos, setAtributos] = useState({
    FOR: 15,
    CON: 15,
    TAM: 15,
    DES: 15,
    APA: 15,
    INT: 15,
    POD: 15,
    EDU: 15,
  });

  function handleMudarAtributo(nomeAtributo, novoValor) {
    setAtributos((prev) => ({
      ...prev,
      [nomeAtributo]: novoValor,
    }));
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

  return (
    <>
      <main className="Etapa1-main">
        <article className="Etapa1-article">
          <article className="Etapa1-cima">
            <section>
              <form className="Info-Basica">
                <label>Nome</label>
                <br></br>
                <br></br>
                <input className="input-Etapa1"></input>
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
                ></input>
              </form>
            </section>
            <section className="foto">
              <Fotochr />
            </section>
          </article>

          <article className="Etapa1-baixo">
            <section className="Atributo-opcao">
              <button
                className="Etapa1-button"
                onClick={() => handleTrocarModo("manual")}
              >
                LIVRE
              </button>
              <button
                className="Etapa1-button"
                onClick={() => handleTrocarModo("rolagem")}
              >
                ROLAGEM
              </button>
              <button
                className="Etapa1-button"
                onClick={() => handleTrocarModo("quickFire")}
              >
                TIRO RÁPIDO
              </button>
              <button
                className="Etapa1-button"
                onClick={() => handleTrocarModo("compra")}
              >
                COMPRA DE PONTOS
              </button>
            </section>
            <section className="Atributos">
              <Atributo
                nome="FOR"
                modo={modoAtual}
                valor={atributos.FOR}
                onChange={handleMudarAtributo}
                opcoes={opcoesQuickFire}
                indiceSelecionado={indicesQuickFire.FOR}
                indicesOcupados={indicesOcupados}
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
                onEscolherQuickFire={handleEscolherQuickFire}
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
