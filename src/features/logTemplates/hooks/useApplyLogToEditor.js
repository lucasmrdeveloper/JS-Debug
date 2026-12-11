import { useContext } from "react"

import { EditorContext } from "../../../context/EditorContext"

export const useApplyLogToEditor = () => {
    const { setEditorConfig } = useContext(EditorContext)

    return (message, color) => {
        setEditorConfig(currentConfig => ({
            ...currentConfig,
            message: message,
            backgroundColor: color
        }))
    }
}