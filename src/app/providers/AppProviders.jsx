import { useEffect, useState } from "react"

import { EstadoProvider } from "../../context/EstadoContext"
import { PresetProvider } from "../../context/PresetContext"
import { NotificacaoProvider} from "../../context/NotificacaoContext"

import { 
    salvarPresets 
} from "../../features/presets/services/presetStorage"

export const AppProviders = ({ children }) => {
    return (
        <EstadoProvider>
            <PresetProvider>
                <NotificacaoProvider>
                    {children}
                </NotificacaoProvider>
            </PresetProvider>
        </EstadoProvider>
    )
}