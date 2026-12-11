import { NavLink } from "react-router"

import BracesIcon from "../../shared/icons/BracesIcon"
import EditorIcon from "../../shared/icons/EditorIcon"
import SavedIcon from "../../shared/icons/SavedIcon"

import "./Header.css"

const links = [
    {
        name: "Editor",
        icon: <EditorIcon />,
        path: "/"
    },
    {
        name: "Meus Logs",
        icon: <SavedIcon />,
        path: "/meus-logs"
    }
]

const Header = () => (
    <header className="header">
        <NavLink to="/" className="header__brand">
            <div className="header__logo">
                <BracesIcon className="header__logo-image" />
            </div>

            <div className="header__title">
                <h1>js<span className="header__title-highlight">debug</span>.</h1>
            </div>
        </NavLink>

        <nav>
            <ul className="header__menu">
                {links.map(({ name, icon, path }) =>
                    <li key={name}>
                        <NavLink
                            to={path}
                            className="header__menu-link"
                        >
                            {icon}
                            {name}
                        </NavLink>
                    </li>
                )}
            </ul>
        </nav>
    </header>
)

export default Header