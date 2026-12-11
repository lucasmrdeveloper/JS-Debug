import { useRemoveSavedLog } from "../hooks/useRemoveSavedLog"

import ConsolePreview from "../../../shared/components/ConsolePreview"
import CopyButton from "../../../shared/components/CopyButton"
import DeleteIcon from "../../../shared/icons/DeleteIcon"

const SavedLogItem = ({ item, setSavedLogs }) => {
    const handleRemoveSavedLog = useRemoveSavedLog()
    const { nomePreset, codigoGerado } = item

    return (
        <div className="preset-salvo">
            <h2 className="preset-salvo__titulo">{nomePreset}</h2>

            <div className="preset-salvo__preview">
                <ConsolePreview item={item} />
            </div>

            <div className="preset-salvo__actions">
                <CopyButton code={codigoGerado} />

                <button
                    className="preset-salvo__excluir"
                    onClick={() => handleRemoveSavedLog(item.id, setSavedLogs)}
                >
                    <DeleteIcon />
                    Excluir
                </button>
            </div>
        </div>
    )
}

export default SavedLogItem
