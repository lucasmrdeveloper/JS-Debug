import { useSalvarPreset } from "./useSalvarPreset"

export const useHandleSalvar = () => {
    const salvarPreset = useSalvarPreset()

    return (inputRef, setError, fechar) => {
        const nomePreset = inputRef.current.value.trim()

        if (!nomePreset) {
            setError("O campo está vazio, digite um nome para o log.")
            return
        }
    
        salvarPreset(nomePreset)
        inputRef.current.value = ""
        fechar()
    }
}