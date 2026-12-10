import Intro from "../layouts/Intro/Intro"
import Presets from "../features/presets/components/Presets"
import GeneratePresetForm from "../features/presets/components/GeneratePreset"
import Editor from "../features/editor/components/Editor"
import ColunaDireita from "../layouts/ColunaDireita/ColunaDireita"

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
