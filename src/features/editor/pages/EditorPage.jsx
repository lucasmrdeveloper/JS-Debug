import Presets from "../../presets/components/Presets"
import Editor from "../components/Editor"
import ColunaDireita from "../../../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Presets />

        <div className="colunas">
          <Editor />
          <ColunaDireita />
        </div>
    </>
)

export default EditorPage