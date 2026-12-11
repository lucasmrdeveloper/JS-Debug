import { useCopyToClipboard } from "../hooks/useCopyToClipboard"

import CopyIcon from "../icons/CopyIcon"

import "../styles/CopyButton.css"

const CopyButton = ({ code, className }) => {
    const { handleCopy, copied } = useCopyToClipboard()

    return (
        <button onClick={() => handleCopy(code)} className={`copy-button ${className ?? ""}`}>
            <CopyIcon />

            <span>{copied ? "Copiado!" : "Copiar"}</span>
        </button>
    )
}

export default CopyButton