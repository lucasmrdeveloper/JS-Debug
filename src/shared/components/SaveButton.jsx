import AddIcon from "../icons/AddIcon"

import "../styles/SaveButton.css"

const SaveButton = ({ onClick }) => (
    <button className="save-button" onClick={onClick}>
        <AddIcon />
        Salvar Preset
    </button>
)

export default SaveButton