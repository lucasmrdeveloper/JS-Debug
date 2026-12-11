import { useContext } from "react"

import { useGerarCodigo } from "../../../shared/hooks/useGerarCodigo"
import { useNotificacao } from "../../../shared/hooks/useNotificacao"

import { EditorContext } from "../../../context/EditorContext"
import { PresetContext } from "../../../context/PresetContext"

export const useSalvarPreset = () => {
    const { editorConfig } = useContext(EditorContext)
    const { setPreset } = useContext(PresetContext)

    const codigoGerado = useGerarCodigo()
    const notificar = useNotificacao()

    return (nomePreset) => {
        const novoPreset = {
            nomePreset,
            ...editorConfig,
            id: crypto.randomUUID(),
            codigoGerado: codigoGerado
        }

        setPreset(preset => [...preset, novoPreset])
        notificar("Log salvo!")
    }
}