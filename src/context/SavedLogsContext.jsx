import { useState, useEffect, createContext } from "react"

import { loadSavedLogs, salvarPresets } from "../features/presets/services/presetStorage"

export const SavedLogsContext = createContext()

export const SavedLogsProvider = ({ children }) => {
    const [savedLogs, setSavedLogs] = useState(() => loadSavedLogs())

    useEffect(() => {
        salvarPresets(savedLogs)
    }, [savedLogs])
    
    return (
        <SavedLogsContext.Provider value={{ savedLogs, setSavedLogs }}>
            {children}
        </SavedLogsContext.Provider>
    )
}