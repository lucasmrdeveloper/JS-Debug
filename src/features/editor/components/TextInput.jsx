import { useAtualizarEstado } from "../hooks/useAtualizarEstado"

const TextInput = ({ label, id, value }) => {
    const handleChange = useAtualizarEstado()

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