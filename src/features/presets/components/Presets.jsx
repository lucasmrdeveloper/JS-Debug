import { presetsIniciais } from "../data/presetsIniciais"

import ItemPreset from "./ItemPreset"

import "../styles/Presets.css"

const Presets = () => {
    return (
        <div className="presets">
            <div className="presets__itens">
                {presetsIniciais.map(({ id, tipo, descricao, mensagem, cor }) =>
                    <ItemPreset
                        key={id}
                        tipo={tipo}
                        descricao={descricao}
                        mensagem={mensagem}
                        cor={cor}
                    />
                )}
            </div>
        </div>
    )  
}

export default Presets