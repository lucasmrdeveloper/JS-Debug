import { useContext } from "react"

import { NotificationContext } from "../../context/NotificationContext"

export const useNotificacao = () => {
    const { setNotification } = useContext(NotificationContext)

    return (mensagem) => {
        setNotification(mensagem)
        
        setTimeout(() => {
            setNotification(null)
        }, 3000)
    }
}