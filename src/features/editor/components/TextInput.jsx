import { useUpdateEditorConfig } from "../hooks/useUpdateEditorConfig"

const TextInput = ({ label, id, value }) => {
    const handleChange = useUpdateEditorConfig()

    return (
        <div>
            <label htmlFor={id}>{label}</label>
            
            <input 
                type="text"
                id={id}
                value={value}
                onChange={handleChange}
            />
        </div>
    )
}

export default TextInput