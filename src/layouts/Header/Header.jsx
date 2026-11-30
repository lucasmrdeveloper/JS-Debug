import { NavLink } from "react-router"

import EditorIcon from "../../shared/icons/EditorIcon"
import SavedIcon from "../../shared/icons/SavedIcon"

import "./Header.css"

const links = [
    {
        nome: "Editor",
        icone: <EditorIcon />,
        caminho: "/"
    },
    {
        nome: "Meus Presets",
        icone: <SavedIcon />,
        caminho: "/meus-presets"
    }
]

const Header = () => {
    return (
        <header className="header">
            <NavLink to="/" className="header__brand">
                <div className="header__logo">
                    <img className="header__logo-image" src="./braces.svg" alt="" />
                </div>

                <div className="header__title">
                    <h1>js<span className="header__title-highlight">debug</span>.</h1>
                </div>
            </NavLink>
          
            <nav>
                <ul className="header__menu">
                    {links.map(({nome, icone, caminho}) =>
                        <li key={nome}>
                            <NavLink 
                                to={caminho}
                                className="header__menu-link"
                            >
                                {icone}

                                {nome}
                            </NavLink>
                        </li>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default Header