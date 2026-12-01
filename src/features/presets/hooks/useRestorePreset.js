import { useContext } from "react"

import { EstadoContext } from "../../../context/EstadoContext"

import { estadoInicial } from "../../editor/data/estadoInicial"

export const useRestorePreset = () => {
    const { setEstado } = useContext(EstadoContext)

    return () => setEstado(estadoInicial)
}
