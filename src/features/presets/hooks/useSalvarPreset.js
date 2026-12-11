import { useContext } from "react"

import { useGerarCodigo } from "../../../shared/hooks/useGerarCodigo"
import { useNotificacao } from "../../../shared/hooks/useNotificacao"

import { EditorContext } from "../../../context/EditorContext"
import { SavedLogsContext } from "../../../context/SavedLogsContext"

export const useSalvarPreset = () => {
    const { editorConfig } = useContext(EditorContext)
    const { setSavedLogs } = useContext(SavedLogsContext)

    const codigoGerado = useGerarCodigo()
    const notificar = useNotificacao()

    return (nomePreset) => {
        const novoPreset = {
            nomePreset,
            ...editorConfig,
            id: crypto.randomUUID(),
            codigoGerado: codigoGerado
        }

        setSavedLogs(savedLogs => [...savedLogs, novoPreset])
        notificar("Log salvo!")
    }
}