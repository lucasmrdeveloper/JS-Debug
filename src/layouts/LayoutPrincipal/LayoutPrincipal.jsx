import { useContext } from "react"
import { Outlet } from "react-router"

import { NotificacaoContext } from "../../context/NotificacaoContext"

import Notificacao from "../../shared/components/Notificacao"
import Header from "../Header/Header"

const LayoutPrincipal = () => {
    const { notificacao } = useContext(NotificacaoContext)
    
    return (
        <>
            {notificacao && (<Notificacao texto={notificacao}/>)}

            <Header />
            <Outlet />
        </>
    )
}

export default LayoutPrincipal