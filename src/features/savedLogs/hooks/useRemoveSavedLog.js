import { useNotificacao } from "../../../shared/hooks/useNotificacao"

export const useRemoveSavedLog = () => {
    const notificar = useNotificacao()
    
    return (id, setSavedLogs) => {
        setSavedLogs(savedLogs => 
            savedLogs.filter(savedLog => savedLog.id !== id)
        )

        notificar("Log removido!")
    }
}