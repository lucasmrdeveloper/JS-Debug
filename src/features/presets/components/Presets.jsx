import { presetsIniciais } from "../data/presetsIniciais"

import ItemPreset from "./ItemPreset"

import "../styles/Presets.css"

const Presets = () => {
    return (
        <div className="presets">
            <h2 className="presets__titulo">Presets Iniciais</h2>

            <div className="presets__itens">
                {presetsIniciais.map(({ id, tipo, mensagem, cor }) =>
                    <ItemPreset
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

export default Presets