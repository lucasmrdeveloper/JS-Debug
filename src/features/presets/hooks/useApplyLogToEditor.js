import { useContext } from "react"

import { EditorContext } from "../../../context/EditorContext"

export const useApplyLogToEditor = () => {
    const { setEditorConfig } = useContext(EditorContext)

    return (mensagem, cor) => {
        setEditorConfig(currentConfig => ({
            ...currentConfig,
            message: mensagem,
            backgroundColor: cor
        }))
    }
}