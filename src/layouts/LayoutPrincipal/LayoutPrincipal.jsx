import { useContext } from "react"
import { Outlet } from "react-router"

import { NotificationContext } from "../../context/NotificationContext"

import Notification from "../../shared/components/Notification"
import Header from "../Header/Header"

const LayoutPrincipal = () => {
    const { notification } = useContext(NotificationContext)
    
    return (
        <>
            {notification && (<Notification message={notification}/>)}

            <Header />
            <Outlet />
        </>
    )
}

export default LayoutPrincipal