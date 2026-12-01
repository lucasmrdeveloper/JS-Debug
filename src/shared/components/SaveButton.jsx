import AddIcon from "../icons/AddIcon"

import "../styles/SaveButton.css"

const SaveButton = ({ onClick, className }) => (
    <button className={`save-button ${className}`} onClick={onClick}>
        <AddIcon />
        Salvar log
    </button>
)

export default SaveButton