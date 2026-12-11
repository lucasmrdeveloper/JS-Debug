import { useContext } from "react"

import { EditorContext } from "../../../context/EditorContext"

import { initialEditorConfig } from "../data/initialEditorConfig"

export const useResetEditorConfig = () => {
    const { setEditorConfig } = useContext(EditorContext)

    return () => setEditorConfig(initialEditorConfig)
}
