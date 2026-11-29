import { presetsIniciais } from "../data/presetsIniciais"

import ItemPreset from "./ItemPreset"

import "../styles/Presets.css"

const Presets = () => {
    return (
        <div className="presets">
            <div className="presets__itens">
                {presetsIniciais.map(({ id, tipo, mensagem, cor }) =>
                    <ItemPreset
                        key={id}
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