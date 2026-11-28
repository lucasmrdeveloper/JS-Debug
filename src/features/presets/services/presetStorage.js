const STORAGE_KEY = "presets"

export const carregarPresets = () => {
    const dados = localStorage.getItem(STORAGE_KEY)
    return dados ? JSON.parse(dados) : []
}

export const salvarPresets = (preset) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preset))
}