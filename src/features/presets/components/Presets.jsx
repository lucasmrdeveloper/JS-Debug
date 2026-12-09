import { useRestorePreset } from "../hooks/useRestorePreset"

import { presetsIniciais } from "../data/presetsIniciais"

import ItemPreset from "./ItemPreset"
import RestoreIcon from "../../../shared/icons/RestoreIcon"

import "../styles/Presets.css"

const Presets = () => {
    const handleRestore = useRestorePreset()

    return (
        <div className="presets">
            <div className="presets__header">
                <h2 className="presets__titulo">Use um modelo de log ou crie um do zero.</h2>
            </div>

            <div className="presets__itens">
                {presetsIniciais.map(({ id, tipo, mensagem, cor }) =>
                    <ItemPreset
                        key={id}
                        id={id}
                        tipo={tipo}
                        mensagem={mensagem}
                        cor={cor}
                    />
                )}
            </div>
        </div>
    )  
}

export default Presets