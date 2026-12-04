import { NavLink } from "react-router"

import BracesIcon from "../../shared/icons/BracesIcon"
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
        nome: "Meus Logs",
        icone: <SavedIcon />,
        caminho: "/meus-logs"
    }
]

const Header = () => {
    return (
        <>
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

            <section className="intro">
                <div className="intro__content">
                    <p className="intro__label">Seus logs, do seu jeito</p>
                    <h2 className="intro__title">
                        Depure seu código com mais clareza.
                    </h2>
                </div>
                <p className="intro__description">
                    Personalize console.logs, confira o preview em tempo real e copie o código pronto para usar.
                </p>
            </section>
        </>
    )
}

export default Header