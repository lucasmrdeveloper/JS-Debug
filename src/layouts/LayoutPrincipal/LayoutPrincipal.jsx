import { useContext } from "react"
import { Outlet } from "react-router"

import { NotificationContext } from "../../context/NotificationContext"

import Notificacao from "../../shared/components/Notificacao"
import Header from "../Header/Header"

const LayoutPrincipal = () => {
    const { notification } = useContext(NotificationContext)
    
    return (
        <>
            {notification && (<Notificacao texto={notification}/>)}

            <Header />
            <Outlet />
        </>
    )
}

export default LayoutPrincipal