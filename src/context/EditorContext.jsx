import { useState, createContext } from 'react'
import { initialEditorConfig } from '../features/editor/data/initialEditorConfig'

export const EditorContext = createContext(null)

export const EditorProvider = ({ children }) => {
    const [editorConfig, setEditorConfig] = useState(initialEditorConfig)

    return (
        <EditorContext.Provider value={{ editorConfig, setEditorConfig }}>
            {children}
        </EditorContext.Provider>
    )
}