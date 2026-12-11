import { useContext } from "react"
import { useRestorePreset } from "../../presets/hooks/useRestorePreset"

import { EditorContext } from "../../../context/EditorContext"

import TextoInput from "./TextoInput"
import CorInput from "./CorInput"
import BoxInputs from "./BoxInputs"

import RestoreIcon from "../../../shared/icons/RestoreIcon"

import "../styles/Editor.css"

const Editor = () => {
    const { editorConfig } = useContext(EditorContext)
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
                value={editorConfig.message}
            />

            <hr />

            <BoxInputs>
                <CorInput 
                    label="Cor do Texto"
                    id="textColor"
                    value={editorConfig.textColor}
                />

                <CorInput 
                    label="Cor do Fundo"
                    id="backgroundColor"
                    value={editorConfig.backgroundColor}
                />
            </BoxInputs>

            <hr />

            <BoxInputs>
                <TextoInput
                    label="Tamanho da fonte"
                    id="fontSize"
                    value={editorConfig.fontSize}
                />

                <TextoInput
                    label="Peso da fonte"
                    id="fontWeight"
                    value={editorConfig.fontWeight}
                />
            </BoxInputs>

            <hr />

            <TextoInput
                label="Espaçamento"
                id="padding"
                value={editorConfig.padding}
            />

            <hr />
      
            <BoxInputs>
                <TextoInput
                    label="Raio da Borda"
                    id="borderRadius"
                    value={editorConfig.borderRadius}
                />

                <TextoInput
                    label="Borda"
                    id="borderStyle"
                    value={editorConfig.borderStyle}
                />
            </BoxInputs>
        </div>
    )
}

export default Editor