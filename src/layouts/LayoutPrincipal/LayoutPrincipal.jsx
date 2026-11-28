import { Outlet } from "react-router"
import Header from "../Header/Header"

const LayoutPrincipal = () => {
    return (
        <>
            <Header />
            <Outlet />
        </>
    )
}

export default LayoutPrincipal