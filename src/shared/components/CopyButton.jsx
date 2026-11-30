import { useHandleCopiar } from "../hooks/useHandleCopiar"

import CopyIcon from "../icons/CopyIcon"

const CopyButton = ({ codigo }) => {
    const { handleCopiar, copiado } = useHandleCopiar()

    return (
        <button onClick={() => handleCopiar(codigo)}>
            <CopyIcon />

            <span>{copiado ? "Copiado!" : "Copiar"}</span>
        </button>
    )
}

export default CopyButton