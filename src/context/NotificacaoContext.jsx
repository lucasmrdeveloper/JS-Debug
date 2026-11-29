import { useState, createContext } from "react";

export const NotificacaoContext = createContext()

export const NotificacaoProvider = ({ children }) => {
    const [notificacao, setNotificacao] = useState(false)

    return (
        <NotificacaoContext.Provider value={{ notificacao, setNotificacao }}>
            {children}
        </NotificacaoContext.Provider>
    )
}