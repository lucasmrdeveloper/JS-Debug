import PresetSalvo from "../components/PresetSalvo"

import "../styles/MeusPresets.css"

const MeusPresets = () => {
    return (
        <div className="meus-presets">
            <h2 className="meus-presets__titulo">Meus Presets</h2>
            <p className="meus-presets__descricao">Sua coleção de estilos salvos localmente para reutilização rápida.</p>

            <PresetSalvo/>
        </div>
    )
}

export default MeusPresets