import { useState } from "react";

function Fotochr (){
    const [foto, setFoto] = useState("https://via.placeholder.com/150");

    function handleTrocarFoto(event){
        const arquivo = event.target.files[0];
    
        if(arquivo){
            const urlTemporaria = URL.createObjectURL(arquivo);
            setFoto(urlTemporaria);
        }
    }

        return(
            <>
            <label htmlFor="input-foto" style={{cursor:"pointer", display:"inline-block"}}>
                <img className="FotoChr" src={foto} alt='Foto Do Personagem'></img>
            </label>
            <input id="input-foto" type="file" accept="image/*" onChange={handleTrocarFoto} style={{display:"none"}}/>
            </>
        )



}
export default Fotochr;