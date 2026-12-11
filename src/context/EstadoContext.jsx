import { useState, createContext } from 'react'
import { initialEditorConfig } from '../features/editor/data/initialEditorConfig'

export const EstadoContext = createContext(null)

export const EstadoProvider = ({ children }) => {
    const [estado, setEstado] = useState(initialEditorConfig)

    return (
        <EstadoContext.Provider value={{ estado, setEstado }}>
            {children}
        </EstadoContext.Provider>
    )
}