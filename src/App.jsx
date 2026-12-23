import './App.css'
import { useState } from 'react';
import { HashRouter, Route, Routes } from "react-router-dom";
import PaginaInicial from './Pagina-Inicial/PaginaInicial'
import Etapa1 from './pages/Etapa-1'
import Etapa2 from './pages/Etapa-2';
import { NotFound } from './pages/Not-Found';
import avatarDefault from './assets/Avatar-Default.avif';

const ficha_base = {
  era: "",
  nome: "",
  idade: "",
  ocupacao:"",
  nascimento: "",
  residencia: "",
  foto: avatarDefault,
  modoAtributo: "manual",
  atributos: {
    FOR: "",
    CON: "",
    TAM: "",
    DES: "",
    APA: "",
    INT: "",
    POD: "",
    EDU: "",
    SOR: "",
  }
}

function App() {
  const [ficha, setFicha] = useState(ficha_base);

  function atualizarFicha(campo, valor) {
    setFicha((prev) => ({
      ...prev, [campo]: valor,
    }))
  }

  function atualizarAtributo(atributo, novoValor) {
    setFicha((prev) => ({
      ...prev, atributos: { ...prev.atributos, [atributo]: novoValor },
    }))
  }
    console.log(ficha);
  return (
    <>
      <HashRouter>
        <Routes>
          <Route path='/' element={<PaginaInicial
            ficha={ficha}
            onAtualizarFicha={atualizarFicha} />} />
          <Route path='/Etapa1' element={<Etapa1
            ficha={ficha}
            onAtualizarFicha={atualizarFicha}
            onAtualizarAtributo={atualizarAtributo}
          />} />
          <Route path='/Etapa2' element={<Etapa2 
          ficha={ficha}
          onAtualizarFicha={atualizarFicha}/>} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </HashRouter>
      <div className="Noise-Overlay" aria-hidden="true" />
    </>
  )
}

export default App
