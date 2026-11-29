import { useState, createContext } from 'react'
import { estadoInicial } from '../features/editor/data/estadoInicial'

export const EstadoContext = createContext(null)

export const EstadoProvider = ({ children }) => {
    const [estado, setEstado] = useState(estadoInicial)

    return (
        <EstadoContext.Provider value={{ estado, setEstado }}>
            {children}
        </EstadoContext.Provider>
    )
}