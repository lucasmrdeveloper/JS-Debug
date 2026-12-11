import { useNotification } from "../../../shared/hooks/useNotification"

export const useRemoveSavedLog = () => {
    const notify = useNotification()
    
    return (id, setSavedLogs) => {
        setSavedLogs(savedLogs => 
            savedLogs.filter(savedLog => savedLog.id !== id)
        )

        notify("Log removido!")
    }
}