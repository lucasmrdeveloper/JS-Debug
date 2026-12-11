const STORAGE_KEY = "savedLogs"

export const loadSavedLogs = () => {
    const logs = localStorage.getItem(STORAGE_KEY)
    return logs ? JSON.parse(logs) : []
}

export const salvarPresets = (preset) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preset))
}