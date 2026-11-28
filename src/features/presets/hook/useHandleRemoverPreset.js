import { useNotificacao } from "../../../shared/hooks/useNotificacao"

export const useHandleRemoverPreset = () => {
    const notificar = useNotificacao()
    
    return (id, setPreset) => {
        setPreset(presetsAtuais => 
            presetsAtuais.filter(preset => preset.id !== id)
        )

        notificar("Preset removido!")
    }
}