import Presets from "../../presets/components/Presets"
import Editor from "../components/Editor"
import ColunaDireita from "../../../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Presets />

        <main className="colunas">
          <Editor />
          <ColunaDireita />
        </main>
    </>
)

export default EditorPage