import { useSalvarPreset } from "./useSalvarPreset"

export const useHandleSalvar = () => {
    const salvarPreset = useSalvarPreset()

    return (logNameInputRef, setError, closeModal) => {
        const nomePreset = logNameInputRef.current.value.trim()

        if (!nomePreset) {
            setError("O campo está vazio, digite um nome para o log.")
            return
        }
    
        salvarPreset(nomePreset)
        logNameInputRef.current.value = ""
        closeModal()
    }
}