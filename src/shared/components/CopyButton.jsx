import { useHandleCopiar } from "../hooks/useHandleCopiar"

import CopyIcon from "../icons/CopyIcon"

import "../styles/CopyButton.css"

const CopyButton = ({ codigo }) => {
    const { handleCopiar, copiado } = useHandleCopiar()

    return (
        <button 
            className="botao__copiar" 
            onClick={() => handleCopiar(codigo)}
        >
            <CopyIcon />

            <span>{copiado ? "Copiado!" : "Copiar"}</span>
        </button>
    )
}

export default CopyButton