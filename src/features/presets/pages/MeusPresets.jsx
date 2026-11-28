import Header from "../../../layouts/Header/Header"
import PresetSalvo from "../components/PresetSalvo"

import "../styles/MeusPresets.css"

const MeusPresets = () => {
    return (
        <>
            <Header></Header>

            <div className="meus-presets">
                <h2 className="meus-presets__titulo">Meus Presets</h2>

                <PresetSalvo/>
            </div>
        </>
    )
}

export default MeusPresets