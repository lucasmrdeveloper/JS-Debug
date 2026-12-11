import { useState, useEffect, createContext } from "react"

import { loadSavedLogs, saveLogs } from "../features/savedLogs/services/presetStorage"

export const SavedLogsContext = createContext()

export const SavedLogsProvider = ({ children }) => {
    const [savedLogs, setSavedLogs] = useState(() => loadSavedLogs())

    useEffect(() => {
        saveLogs(savedLogs)
    }, [savedLogs])
    
    return (
        <SavedLogsContext.Provider value={{ savedLogs, setSavedLogs }}>
            {children}
        </SavedLogsContext.Provider>
    )
}