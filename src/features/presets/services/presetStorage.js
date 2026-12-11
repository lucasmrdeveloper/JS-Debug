const STORAGE_KEY = "savedLogs"

export const loadSavedLogs = () => {
    const logs = localStorage.getItem(STORAGE_KEY)
    return logs ? JSON.parse(logs) : []
}

export const saveLogs = (logs) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs))
}