import AddIcon from "../icons/AddIcon"

const SaveButton = ({ abrir }) => (
    <button className="preset-modal__trigger" onClick={abrir}>
        <AddIcon />
        Salvar Preset
    </button>
)

export default SaveButton