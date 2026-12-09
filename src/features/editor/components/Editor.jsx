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
                id="mensagem"
                value={estado.mensagem}
            />

            <hr />

            <BoxInputs>
                <CorInput 
                    label="Cor do Texto"
                    id="corTexto"
                    value={estado.corTexto}
                />

                <CorInput 
                    label="Cor do Fundo"
                    id="corFundo"
                    value={estado.corFundo}
                />
            </BoxInputs>

            <hr />

            <BoxInputs>
                <TextoInput
                    label="Tamanho da fonte"
                    id="tamanhoFonte"
                    value={estado.tamanhoFonte}
                />

                <TextoInput
                    label="Peso da fonte"
                    id="pesoFonte"
                    value={estado.pesoFonte}
                />
            </BoxInputs>

            <hr />

            <TextoInput
                label="Espaçamento"
                id="espacamento"
                value={estado.espacamento}
            />

            <hr />
      
            <BoxInputs>
                <TextoInput
                    label="Raio da Borda"
                    id="raioBorda"
                    value={estado.raioBorda}
                />

                <TextoInput
                    label="Borda"
                    id="borda"
                    value={estado.borda}
                />
            </BoxInputs>
        </div>
    )
}

export default Editor