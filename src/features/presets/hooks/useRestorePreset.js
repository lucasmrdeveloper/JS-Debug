import { useContext } from "react"

import { EstadoContext } from "../../../context/EstadoContext"

import { initialEditorConfig } from "../../editor/data/initialEditorConfig"

export const useRestorePreset = () => {
    const { setEstado } = useContext(EstadoContext)

    return () => setEstado(initialEditorConfig)
}
