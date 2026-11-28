import { useNotificacao } from "../../../shared/hooks/notificacao"

export const useHandleRemoverPreset = () => {
    const notificar = useNotificacao()
    
    return (id, setPreset) => {
        setPreset(presetsAtuais => 
            presetsAtuais.filter(preset => preset.id !== id)
        )

        notificar("Preset removido!")
    }
}