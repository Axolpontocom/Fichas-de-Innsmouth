import './App.css'
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PaginaInicial from './Pagina-Inicial/PaginaInicial'
import Etapa1 from './pages/Etapa-1'
import Etapa2 from './pages/Etapa-2';
import { NotFound } from './pages/Not-Found';

const ficha_base ={
  era: "",
  nome:"",
  idade: "",
  nascimento:"",
  residencia:"",
  foto:"./src/assets/Avatar-Default.avif",
  modoAtributo:"manual",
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
  
  function atualizarAtributo(atributo, novoValor){
    setFicha((prev) => ({
      ...prev, atributos:{...prev.atributos, [atributo]: novoValor,},
    }))
  }

console.log("para de olhar krl, eu tenho vergonha");
console.log("Nome do personagem ", ficha.nome);
console.log("Idade do personagem ", ficha.idade);
console.log("Atributos do personagem\n ", ficha.atributos);
console.log("Link da foto do personagem \n", ficha.foto);


  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PaginaInicial/>}/>
        <Route path='/Etapa1' element={<Etapa1
          ficha = {ficha}
          onAtualizarFicha = {atualizarFicha}
          onAtualizarAtributo = {atualizarAtributo}
        
        />}/>
        <Route path='/Etapa2' element={<Etapa2/>}/>
        <Route path='*' element ={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
      <div className="Noise-Overlay" aria-hidden="true" />
    </>
  )
}

export default App
