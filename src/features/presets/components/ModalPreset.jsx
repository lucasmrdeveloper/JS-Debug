import { useRef, useState } from "react"

import { useModalToggle } from "../hooks/useModalToggle"
import { useHandleSalvar } from "../hooks/useHandleSalvar"

import SaveButton from "../../../shared/components/SaveButton"

import CloseIcon from "../../../shared/icons/CloseIcon"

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
                <p className="preset-modal__descricao">Dê um nome a esse estilo para encontrá-lo facilmente. Ele ficará disponível na páginas de Meus Presets.</p>

                <label htmlFor="preset-modal__label">Nome do Preset</label>
                
                <input 
                    type="text" 
                    id="preset-nome" 
                    ref={inputRef} 
                    onChange={() => setErro("")}
                    className={`preset-modal__input${erro ? "--erro" : ""}`}
                ></input>

                {erro && <p className="preset-modal__erro">{erro}</p>}

                <CloseIcon  className="preset-modal__fechar" onClick={fechar} />
                <SaveButton className="preset-modal__salvar" onClick={() => handleSalvar(inputRef, setErro, fechar)}/>
            </dialog>

            <SaveButton onClick={abrir} />
        </>
    )
}

export default Modal
