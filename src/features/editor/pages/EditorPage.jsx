import Intro from "../../../layouts/Intro/Intro"
import Presets from "../../presets/components/Presets"
import GeneratePresetForm from "../../presets/components/GeneratePreset"
import Editor from "../components/Editor"
import ColunaDireita from "../../../layouts/ColunaDireita/ColunaDireita"

const EditorPage = () => (
    <>
        <Intro />
        <Presets />
        <GeneratePresetForm />

        <main className="editor-layout">
          <Editor />
          <ColunaDireita />
        </main>
    </>
)

export default EditorPage