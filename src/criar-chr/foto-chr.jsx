function Fotochr ({foto, onTrocarFoto}){
  
        return(
            <>
            <label htmlFor="input-foto" style={{cursor:"pointer", display:"inline-block"}}>
                <img className="FotoChr" src={foto} alt='Foto Do Personagem'></img>
            </label>
            <input id="input-foto" type="file" accept="image/*" onChange={onTrocarFoto} style={{display:"none"}}/>
            </>
        )


}
export default Fotochr;