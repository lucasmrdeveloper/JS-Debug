import { useContext } from "react"

import { SavedLogsContext } from "../../../context/SavedLogsContext"

import EmptySavedLogs from "./EmptySavedLogs"
import SavedLogItem from "./SavedLogItem"

const SavedLogsList = () => {
    const { savedLogs, setSavedLogs } = useContext(SavedLogsContext)

    return (
        <div className="meus-presets__itens">
            {savedLogs.length === 0 ? (
                <EmptySavedLogs />
            ) : (
                savedLogs.map(item => (
                    <SavedLogItem
                        key={item.id}
                        item={item}
                        setSavedLogs={setSavedLogs}
                    />
                ))
            )}
        </div>
   )
} 

export default SavedLogsList