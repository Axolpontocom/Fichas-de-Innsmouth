import './Janela-Eras.css'

function JanelaEras({ isOpen, onClose, children}){
    if(!isOpen) return null;
    
    return(
    <div className="janela-eras__overlay" onClick={onClose} >
            
        <div className="janela-eras__content" onClick={(e) => e.stopPropagation()}>
            {children}
        </div>
        <button className="janela-eras__close" onClick={onClose}>
            ✕
        </button>
    </div>

    )


}

export default JanelaEras;