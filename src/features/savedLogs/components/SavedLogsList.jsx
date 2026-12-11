import { useContext } from "react"
import { useRemoveSavedLog } from "../hooks/useRemoveSavedLog"

import { SavedLogsContext } from "../../../context/SavedLogsContext"

import EmptySavedLogs from "./EmptySavedLogs"
import ConsolePreview from "../../../shared/components/ConsolePreview"
import CopyButton from "../../../shared/components/CopyButton"
import DeleteIcon from "../../../shared/icons/DeleteIcon"

const SavedLogsList = () => {
    const { savedLogs, setSavedLogs } = useContext(SavedLogsContext)
    const handleRemoveSavedLog = useRemoveSavedLog()

    return (
        <div className="meus-presets__itens">
            {savedLogs.length === 0 ? (
                <EmptySavedLogs />
            ) : (
                savedLogs.map((item) => {
                    const {id, nomePreset, codigoGerado} = item
                    
                    return (
                        <div key={id} className="preset-salvo">
                            <h2 className="preset-salvo__titulo">{nomePreset}</h2>

                            <div className="preset-salvo__preview">
                                <ConsolePreview item={item} />
                            </div>

                            <div className="preset-salvo__actions">
                                <CopyButton code={codigoGerado}/>

                                <button 
                                    className="preset-salvo__excluir" 
                                    onClick={() => handleRemoveSavedLog(id, setSavedLogs)}
                                >
                                <DeleteIcon />
                                Excluir
                                </button>
                            </div>
                        </div>
                    )
                })
            )}
        </div>
   )
} 

export default SavedLogsList