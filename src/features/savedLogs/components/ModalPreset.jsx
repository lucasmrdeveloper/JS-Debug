import { useRef, useState } from "react"

import { useModalToggle } from "../hooks/useModalToggle"
import { useHandleSalvar } from "../hooks/useHandleSalvar"

import SaveButton from "../../../shared/components/SaveButton"

import CloseIcon from "../../../shared/icons/CloseIcon"

import "../styles/ModalPreset.css"

const Modal = () => {
    const [error, setError] = useState("")
    const logNameInputRef = useRef(null)

    const { openModal, closeModal, dialogRef } = useModalToggle()
    const handleSalvar = useHandleSalvar()

    return (
        <>
            <dialog className="preset-modal" ref={dialogRef}>
                <h2 className="preset-modal__titulo">Salvar Log</h2>
                <p className="preset-modal__descricao">Dê um nome a esse estilo para encontrá-lo facilmente. Ele ficará disponível em Meus Logs.</p>

                <label htmlFor="preset-modal__label">Nome do log</label>
                
                <input 
                    type="text" 
                    id="preset-nome" 
                    ref={logNameInputRef} 
                    onChange={() => setError("")}
                    className={`preset-modal__input${error ? "--erro" : ""}`}
                ></input>

                {error && <p className="preset-modal__erro">{error}</p>}

                <CloseIcon  className="preset-modal__fechar" onClick={closeModal} />
                <SaveButton className="preset-modal__salvar" onClick={() => handleSalvar(logNameInputRef, setError, closeModal)}/>
            </dialog>

            <SaveButton onClick={openModal} />
        </>
    )
}

export default Modal
