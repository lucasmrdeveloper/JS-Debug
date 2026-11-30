const SaveButton = ({ abrir }) => {
    return (
        <button 
            className="preset-modal__trigger" 
            onClick={abrir}
        >
            Salvar Preset
        </button>
    )
}

export default SaveButton