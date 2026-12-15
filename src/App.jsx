import './App.css'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PaginaInicial from './Pagina-Inicial/PaginaInicial'
import Etapa1 from './criar-chr/Etapa-1'
import Etapa2 from './criar-chr/Etapa-2';
import Atributo from './criar-chr/Atributo'
function App() {
console.log("para de olhar krl, eu tenho vergonha");
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<PaginaInicial/>}/>
        <Route path='/Etapa1' element={<Etapa1/>}/>
        <Route path='/Etapa2' element={<Etapa2/>}/>
      </Routes>
    </BrowserRouter>
      <div className="Noise-Overlay" aria-hidden="true" />
    </>
  )
}

export default App
