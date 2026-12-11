const presetSchema = {
    type: "object",
    properties: {
        type: { type: "string" },
        message: { type: "string" },
        textColor: { type: "string" },
        backgroundColor: { type: "string" },
    },
    required: ["type", "message", "textColor", "backgroundColor"],
    additionalProperties: false,
}

export const generatePreset = async (description) => {
    const apiKey = process.env.GROQ_API_KEY

    if (!apiKey) {
        throw new Error("GROQ_API_KEY não está configurada.")
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content:
                        "Gere um preset visual para console.log em português. " +
                        "A mensagem deve ser curta e as cores devem estar em hexadecimal com seis dígitos.",
                },
                {
                    role: "user",
                    content: description,
                },
            ],
            response_format: {
                type: "json_schema",
                json_schema: {
                    name: "console_log_preset",
                    strict: true,
                    schema: presetSchema,
                },
            },
        }),
    })

    if (!response.ok) {
        throw new Error(`A API do Groq respondeu com status ${response.status}.`)
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content
    console.log("content", content)

    if (typeof content !== "string" || !content) {
        throw new Error("O Groq não retornou o conteúdo do preset.")
    }

    let preset

    try {
        preset = JSON.parse(content)
    } catch (error) {
        throw new Error("O Groq retornou um JSON inválido.", { cause: error })
    }

    const validColor = /^#[0-9A-Fa-f]{6}$/

    if (
        typeof preset.type !== "string" ||
        typeof preset.message !== "string" ||
        !validColor.test(preset.textColor) ||
        !validColor.test(preset.backgroundColor)
    ) {
        throw new Error("O Groq retornou um preset inválido.")
    }

    return preset
}
