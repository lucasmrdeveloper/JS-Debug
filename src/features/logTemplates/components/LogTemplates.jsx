import { initialLogTemplates } from "../data/initialLogTemplates"

import LogTemplateItem from "./LogTemplateItem"

import "../styles/LogTemplates.css"

const LogTemplates = () => {
    return (
        <div className="presets">
            <div className="presets__header">
                <h2 className="presets__titulo">Use um modelo de log ou crie um do zero.</h2>
            </div>

            <div className="presets__itens">
                {initialLogTemplates.map(({ id, type, message, color }) =>
                    <LogTemplateItem
                        key={id}
                        id={id}
                        type={type}
                        message={message}
                        color={color}
                    />
                )}
            </div>
        </div>
    )  
}

export default LogTemplates