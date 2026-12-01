import { useHandleCopiar } from "../hooks/useHandleCopiar"

import CopyIcon from "../icons/CopyIcon"

import "../styles/CopyButton.css"

const CopyButton = ({ codigo, className }) => {
    const { handleCopiar, copiado } = useHandleCopiar()

    return (
        <button onClick={() => handleCopiar(codigo)} className={`copy-button ${className ?? ""}`}>
            <CopyIcon />

            <span>{copiado ? "Copiado!" : "Copiar"}</span>
        </button>
    )
}

export default CopyButton