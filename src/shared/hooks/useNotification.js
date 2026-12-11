import { useContext } from "react"

import { NotificationContext } from "../../context/NotificationContext"

export const useNotification = () => {
    const { setNotification } = useContext(NotificationContext)

    return (message) => {
        setNotification(message)
        
        setTimeout(() => {
            setNotification(null)
        }, 3000)
    }
}