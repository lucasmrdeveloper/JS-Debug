import { useContext } from "react"
import { useRemoveSavedLog } from "../hooks/useRemoveSavedLog"

import { SavedLogsContext } from "../../../context/SavedLogsContext"

import EmptySavedLogs from "./EmptySavedLogs"
import SavedLogItem from "./SavedLogItem"

const SavedLogsList = () => {
    const { savedLogs, setSavedLogs } = useContext(SavedLogsContext)
    const handleRemoveSavedLog = useRemoveSavedLog()

    return (
        <div className="meus-presets__itens">
            {savedLogs.length === 0 ? (
                <EmptySavedLogs />
            ) : (
                savedLogs.map(item => (
                    <SavedLogItem
                        key={item.id}
                        item={item}
                        onRemove={() => handleRemoveSavedLog(item.id, setSavedLogs)}
                    />
                ))
            )}
        </div>
   )
} 

export default SavedLogsList