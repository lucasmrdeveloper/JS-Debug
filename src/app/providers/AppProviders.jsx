import { useEffect, useState } from "react"

import { EstadoContext } from "../../context/EstadoContext"
import { PresetContext } from "../../context/PresetContext"
import { NotificacaoContext } from "../../context/NotificacaoContext"

import { 
    carregarPresets, 
    salvarPresets 
} from "../../features/presets/services/presetStorage"

const estadoInicial = {
    mensagem: "Debug: Verificando o código",
    corTexto: "#FFFFFF",
    corFundo: "#000000",
    tamanhoFonte: "16px",
    pesoFonte: "600",
    espacamento: "10px 10px",
    raioBorda: "5px",
    borda: "none",
    codigoGerado: ``
}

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