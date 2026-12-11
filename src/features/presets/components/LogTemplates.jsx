import { presetsIniciais } from "../data/presetsIniciais"

import LogTemplateItem from "./LogTemplateItem"

import "../styles/LogTemplates.css"

const LogTemplates = () => {
    return (
        <div className="presets">
            <div className="presets__header">
                <h2 className="presets__titulo">Use um modelo de log ou crie um do zero.</h2>
            </div>

            <div className="presets__itens">
                {presetsIniciais.map(({ id, tipo, mensagem, cor }) =>
                    <LogTemplateItem
                        key={id}
                        id={id}
                        tipo={tipo}
                        mensagem={mensagem}
                        cor={cor}
                    />
                )}
            </div>
        </div>
    )  
}

export default LogTemplates