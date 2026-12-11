import { generatePreset } from "../../src/features/aiLogGenerator/services/generatePreset.js"

export default async (req, res) => {
    if (req.method !== "POST") {
        res.setHeader("Allow", "POST")
        return res.status(405).json({ error: "Use POST" })
    }

    const description =
        typeof req.body?.description === "string"
            ? req.body.description.trim()
            : ""

    try {
        const preset = await generatePreset(description)
        
        return res.status(200).json(preset)
    } catch (error) {
        console.error("Erro ao gerar preset:", error)
        
        return res.status(502).json({
            message: "Não foi possível gerar o preset.",
        })
    }
}

