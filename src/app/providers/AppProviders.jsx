import { useEffect, useState } from "react"

import { EstadoContext } from "../../context/EstadoContext"
import { PresetContext } from "../../context/PresetContext"
import { NotificacaoContext } from "../../context/NotificacaoContext"

import { 
    carregarPresets, 
    salvarPresets 
} from "../../features/presets/services/presetStorage"

export const AppProviders = ({ children }) => {
    const [estado, setEstado] = useState(estadoInicial)

    const [preset, setPreset] = useState(() => carregarPresets())

    const [notificacao, setNotificacao] = useState(false)

    useEffect(() => {
      salvarPresets(preset) 
    }, [preset])

    return (
        <EstadoContext.Provider value={{ estado, setEstado }}>
          <PresetContext.Provider value={{ preset, setPreset }}>
            <NotificacaoContext.Provider value={{ notificacao, setNotificacao }}>
                {children}
            </NotificacaoContext.Provider>
          </PresetContext.Provider>
        </EstadoContext.Provider>
    )
}