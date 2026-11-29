import { useContext } from "react"

import { useGerarCodigo } from "../../../shared/hooks/useGerarCodigo"
import { useNotificacao } from "../../../shared/hooks/useNotificacao"

import { EstadoContext } from "../../../context/EstadoContext"
import { PresetContext } from "../../../context/PresetContext"

export const useSalvarPreset = () => {
    const { estado } = useContext(EstadoContext)
    const { setPreset } = useContext(PresetContext)

    const codigoGerado = useGerarCodigo()
    const notificar = useNotificacao()

    return (nomePreset) => {
        const novoPreset = {
            nomePreset,
            ...estado,
            id: crypto.randomUUID(),
            codigoGerado: codigoGerado
        }

        setPreset(preset => [...preset, novoPreset])
        notificar("Preset salvo com sucesso!")
    }
}