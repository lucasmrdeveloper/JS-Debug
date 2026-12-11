import { useContext } from "react"
import { useResetEditorConfig } from "../../presets/hooks/useResetEditorConfig"

import { EditorContext } from "../../../context/EditorContext"

import TextInput from "./TextInput"
import ColorInput from "./ColorInput"
import BoxInputs from "./BoxInputs"

import RestoreIcon from "../../../shared/icons/RestoreIcon"

import "../styles/Editor.css"

const Editor = () => {
    const { editorConfig } = useContext(EditorContext)
    const resetEditorConfig = useResetEditorConfig()
    
    return (
        <div className="editor">
            <button 
                    className="editor__restore"
                    type="button"
                    onClick={resetEditorConfig}
                >
                    <RestoreIcon/>
                    Restaurar
            </button>

            <TextInput
                label="Mensagem"
                id="message"
                value={editorConfig.message}
            />

            <hr />

            <BoxInputs>
                <ColorInput 
                    label="Cor do Texto"
                    id="textColor"
                    value={editorConfig.textColor}
                />

                <ColorInput 
                    label="Cor do Fundo"
                    id="backgroundColor"
                    value={editorConfig.backgroundColor}
                />
            </BoxInputs>

            <hr />

            <BoxInputs>
                <TextInput
                    label="Tamanho da fonte"
                    id="fontSize"
                    value={editorConfig.fontSize}
                />

                <TextInput
                    label="Peso da fonte"
                    id="fontWeight"
                    value={editorConfig.fontWeight}
                />
            </BoxInputs>

            <hr />

            <TextInput
                label="Espaçamento"
                id="padding"
                value={editorConfig.padding}
            />

            <hr />
      
            <BoxInputs>
                <TextInput
                    label="Raio da Borda"
                    id="borderRadius"
                    value={editorConfig.borderRadius}
                />

                <TextInput
                    label="Borda"
                    id="borderStyle"
                    value={editorConfig.borderStyle}
                />
            </BoxInputs>
        </div>
    )
}

export default Editor