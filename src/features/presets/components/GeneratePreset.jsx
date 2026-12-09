import { useState } from "react"
import { useHandlePresetGenerate } from "../hooks/useHandlePresetGenerate"

import "../styles/GeneratePreset.css"

const GeneratePresetForm = () => {
    const [description, setDescription] = useState("")
    const handleGeneratePreset = useHandlePresetGenerate(description)

    return (
        <form className="generate-preset-form" onSubmit={handleGeneratePreset}>
            <input
                type="text"
                placeholder="Descreva o log que você precisa"
                onChange={(e) => setDescription(e.target.value)}
                className="generate-preset-form__input"
            />
            <button
                className="generate-preset-form__button"
                type="submit"
            >
                Gerar com IA
            </button>
        </form>
    )
}

export default GeneratePresetForm