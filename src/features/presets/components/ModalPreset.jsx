import { useRef, useState } from "react"

import { useModalToggle } from "../hooks/useModalToggle"
import { useHandleSalvar } from "../hooks/useHandleSalvar"

import "../styles/ModalPreset.css"

const Modal = () => {
    const [erro, setErro] = useState("")
    const inputRef = useRef(null)

    const { abrir, fechar, dialogRef } = useModalToggle()
    const handleSalvar = useHandleSalvar()

    return (
        <>
            <dialog className="preset-modal" ref={dialogRef}>
                <h2 className="preset-modal__titulo">Salvar Preset</h2>
                <p className="preset-modal__descricao">Salve o estilo para usar novamente depois.</p>

                <label htmlFor="preset-modal__label">Nome do Preset</label>
                
                <input 
                    type="text" 
                    id="preset-nome" 
                    ref={inputRef} 
                    onChange={() => setErro("")}
                    className={`preset-modal__input${erro ? "--erro" : ""}`}
                ></input>

                {erro && <p className="preset-modal__erro">{erro}</p>}

                <div className="preset-modal__actions">
                    <button 
                        className="preset-modal__cancelar" 
                        onClick={fechar}
                    >
                        Cancelar
                    </button>

                    <button 
                        className="preset-modal__salvar"
                        onClick={() => handleSalvar(inputRef, setErro, fechar)}
                    >
                        Salvar Preset
                    </button>
                </div>
            </dialog>

            <button 
                className="preset-modal__trigger" 
                onClick={abrir}
            >
                Salvar Preset
            </button>
        </>
    )
}

export default Modal
