import { useState, useEffect, createContext } from "react"

import { carregarPresets, salvarPresets } from "../features/presets/services/presetStorage"

export const PresetContext = createContext()

export const PresetProvider = ({ children }) => {
    const [preset, setPreset] = useState(() => carregarPresets())

    useEffect(() => {
        salvarPresets(preset) 
    }, [preset])
    
    return (
        <PresetContext.Provider value={{ preset, setPreset }}>
            {children}
        </PresetContext.Provider>
    )
}