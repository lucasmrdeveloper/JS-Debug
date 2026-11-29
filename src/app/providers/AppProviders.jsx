import { useEffect, useState } from "react"

import { EstadoProvider } from "../../context/EstadoContext"
import { PresetProvider } from "../../context/PresetContext"
import { NotificacaoContext } from "../../context/NotificacaoContext"

import { 
    salvarPresets 
} from "../../features/presets/services/presetStorage"

export const AppProviders = ({ children }) => {
    const [notificacao, setNotificacao] = useState(false)

    return (
        <EstadoProvider>
            <PresetProvider>
                <NotificacaoContext.Provider value={{ notificacao, setNotificacao }}>
                    {children}
                </NotificacaoContext.Provider>
            </PresetProvider>
        </EstadoProvider>
    )
}