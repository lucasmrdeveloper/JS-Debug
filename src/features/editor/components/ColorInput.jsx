import { useUpdateEditorConfig } from "../hooks/useUpdateEditorConfig"

import "../styles/ColorInput.css"

const ColorInput = ({ label, id, value }) => {
    const handleChange = useUpdateEditorConfig()

    return (
        <div>
            <label htmlFor={id}>{label}</label>
            
            <div className="editor-color__box">
                <input 
                    type="color"  
                    id={id}
                    value={value}
                    onChange={handleChange}
                />
                
                <input 
                    type="text" 
                    id={id}
                    value={value} 
                    onChange={handleChange}
                />
            </div>
        </div>
    )
}

export default ColorInput