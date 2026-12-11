import { useContext } from "react"
import { useRestorePreset } from "../../presets/hooks/useRestorePreset"

import { EstadoContext } from "../../../context/EstadoContext"

import TextoInput from "./TextoInput"
import CorInput from "./CorInput"
import BoxInputs from "./BoxInputs"

import RestoreIcon from "../../../shared/icons/RestoreIcon"

import "../styles/Editor.css"

const Editor = () => {
    const { estado } = useContext(EstadoContext)
    const handleRestore = useRestorePreset()
    
    return (
        <div className="editor">
            <button 
                    className="editor__restore"
                    type="button"
                    onClick={() => handleRestore()}
                >
                    <RestoreIcon/>
                    Restaurar
            </button>

            <TextoInput
                label="Mensagem"
                id="message"
                value={estado.message}
            />

            <hr />

            <BoxInputs>
                <CorInput 
                    label="Cor do Texto"
                    id="textColor"
                    value={estado.textColor}
                />

                <CorInput 
                    label="Cor do Fundo"
                    id="backgroundColor"
                    value={estado.backgroundColor}
                />
            </BoxInputs>

            <hr />

            <BoxInputs>
                <TextoInput
                    label="Tamanho da fonte"
                    id="fontSize"
                    value={estado.fontSize}
                />

                <TextoInput
                    label="Peso da fonte"
                    id="fontWeight"
                    value={estado.fontWeight}
                />
            </BoxInputs>

            <hr />

            <TextoInput
                label="Espaçamento"
                id="padding"
                value={estado.padding}
            />

            <hr />
      
            <BoxInputs>
                <TextoInput
                    label="Raio da Borda"
                    id="borderRadius"
                    value={estado.borderRadius}
                />

                <TextoInput
                    label="Borda"
                    id="borderStyle"
                    value={estado.borderStyle}
                />
            </BoxInputs>
        </div>
    )
}

export default Editor