import { useContext } from "react"

import { useGenerateCode } from "../../../shared/hooks/useGenerateCode"
import { useNotification } from "../../../shared/hooks/useNotification"

import { EditorContext } from "../../../context/EditorContext"
import { SavedLogsContext } from "../../../context/SavedLogsContext"

export const useSaveLog = () => {
    const { editorConfig } = useContext(EditorContext)
    const { setSavedLogs } = useContext(SavedLogsContext)
   
    const generatedCode = useGenerateCode()
    const notify = useNotification()

    return (logNameInputRef, setError, closeModal) => {
        const logName = logNameInputRef.current.value.trim()

        if (!logName) {
            setError("O campo está vazio, digite um nome para o log.")
            return
        }

        const novoPreset = {
            nomePreset: logName,
            ...editorConfig,
            id: crypto.randomUUID(),
            codigoGerado: generatedCode
        }

        setSavedLogs(savedLogs => [...savedLogs, novoPreset])
        notify("Log salvo!")
        logNameInputRef.current.value = ""
        closeModal()
    }
}