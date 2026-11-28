import { useContext } from "react"

import { NotificacaoContext } from "../../context/NotificacaoContext"

export const useNotificacao = () => {
    const { setNotificacao } = useContext(NotificacaoContext)

    return (mensagem) => {
        setNotificacao(mensagem)
        
        setTimeout(() => {
            setNotificacao(null)
        }, 3000)
    }
}