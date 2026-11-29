import { useContext } from "react"
import { useHandleRemoverPreset } from "../hooks/useHandleRemoverPreset"

import { PresetContext } from "../../../context/PresetContext"

import ConsolePreview from "../../../shared/components/ConsolePreview"
import BotaoCopiar from "../../../shared/components/BotãoCopiar"

const PresetSalvo = () => {
    const { preset, setPreset } = useContext(PresetContext)
    const handleRemoverPreset = useHandleRemoverPreset()

    return (
        <div className="meus-presets__itens">
            {preset.map((item) => {
                const {id, nomePreset, codigoGerado} = item
                
                return (
                    <div key={id} className="preset-salvo">
                        <h2 className="preset-salvo__titulo">{nomePreset}</h2>

                        <div className="preset-salvo__preview">
                            <ConsolePreview item={item} />
                        </div>

                        <div className="preset-salvo__actions">
                            <BotaoCopiar codigo={codigoGerado}/>

                            <button 
                                className="preset-salvo__excluir" 
                                onClick={() => handleRemoverPreset(id, setPreset)}
                            >
                                <img src="/excluir.svg" alt="Ícone de excluir" />
                                Excluir
                            </button>
                        </div>
                    </div>
                )
            })}
        </div>
   )
} 

export default PresetSalvo