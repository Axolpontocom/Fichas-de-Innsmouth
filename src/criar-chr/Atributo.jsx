import "./Atributo.css";

const OPCOES_QUICK_FIRE_PADRAO = [40, 50, 50, 50, 60, 60, 70, 80];

function Atributo({ 
  modo,
  nome,
  valor,
  onRolar,
  onCompra,
  opcoes = OPCOES_QUICK_FIRE_PADRAO,
  indiceSelecionado = "",
  indicesOcupados = [],
  onChange,
  onEscolherQuickFire,
}) {
  let campoAtributo;
  let botaoAtributo;
  if (modo === "manual") {
    campoAtributo = (
      <input
        className="input-Atr"
        type="number"
        style={{ fontSize: "3rem" }}
        max={99}
        min={15}
        placeholder="99"
        value={valor}   
        onChange={(e) => onChange(nome, Number(e.target.value))}
        onBlur={(e) => {
          const num = Number(e.target.value);
          if (Number.isNaN(num) || num < 15) {
            onChange(nome, 15);
          } else if (num > 99) {
            onChange(nome, 99);
          }
        }}
      />
    );
  } else if (modo === 'quickFire') {
  campoAtributo = (
    <select
      className="Select-Atr"
      name={nome}
      value={indiceSelecionado}
      onChange={(e) => onEscolherQuickFire(nome, e.target.value)}
      
    >
      <option value="">--</option>
      {opcoes.map((opcao, index) => {
        const indexStr = String(index);
        // Só bloqueia se outro atributo já pegou este índice exato
        const jaGastoPorOutro =
          indicesOcupados.includes(indexStr) && indiceSelecionado !== indexStr;
        return (
          <option className="Option-Atr" key={index} value={indexStr} disabled={jaGastoPorOutro} > 
            {opcao}
          </option>
        );
      })}
    </select>
  );
} else if (modo === 'rolagem'){
    botaoAtributo = (
    <div className="rolagem-Atr">
      <button
        type="button"
        className="btn-Rolar"
        onClick={(e) => onRolar(nome)}
      >
        Rolar
      </button>
      
    </div>
     );
     campoAtributo = (
      <input
        className="input-Atr"
        type="number"
        style={{ fontSize: "3rem" }}
        max={99}
        min={15}
        placeholder="99"
        value={valor}   
      /> 
     )
} else if (modo === 'compra') {

  campoAtributo = (
      <input
        className="input-Atr"
        type="number"
        style={{ fontSize: "3rem" }}
        max={99}
        min={15}
        placeholder="99"
        value={valor}   
        onChange={(e) => onChange(nome, Number(e.target.value))}
        onBlur={(e) =>  onCompra(nome, Number(e.target.value))}
      />
    );



}
  return (
    <div className="main">
      <h2 className="AtrNome">{nome}</h2>
      {botaoAtributo}
      <div className="ConteinerAtr">
        <div className="AtrCheio">{campoAtributo}</div>
        <div className="AtrLateral">
          <div className="AtrMeio">
            <h3>{Math.floor((Number(valor) || 0) / 2)}</h3>
          </div>
          <div className="AtrQuinto">
            <h3>{Math.floor((Number(valor) || 0) / 5)}</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Atributo;
