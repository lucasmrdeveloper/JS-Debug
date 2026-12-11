import { useContext } from "react"

import { useGenerateCode } from "../../../shared/hooks/useGenerateCode"
import { useNotification } from "../../../shared/hooks/useNotification"

import { EditorContext } from "../../../context/EditorContext"
import { SavedLogsContext } from "../../../context/SavedLogsContext"

export const useSalvarPreset = () => {
    const { editorConfig } = useContext(EditorContext)
    const { setSavedLogs } = useContext(SavedLogsContext)

    const codigoGerado = useGenerateCode()
    const notify = useNotification()

    return (logName) => {
        const novoPreset = {
            nomePreset: logName,
            ...editorConfig,
            id: crypto.randomUUID(),
            codigoGerado: codigoGerado
        }

        setSavedLogs(savedLogs => [...savedLogs, novoPreset])
        notify("Log salvo!")
    }
}