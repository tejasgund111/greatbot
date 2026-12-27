import { createOpenRouter } from "@openrouter/ai-sdk-provider"

// connect to openrouter LLM provider
export function getLanguageModel(){
    const apiKey = process.env.OPENROUTER_API_KEY

    if(!apiKey){
        throw new Error("OPENROUTER_API_KEY is not configured.")
    }

    const baseURL = process.env.OPENROUTER_BASE_URL

    const openrouter = createOpenRouter({ apiKey, ...(baseURL ? { baseURL } : {}) })

    return openrouter(process.env.OPENROUTER_MODEL_NAME)
}

// connect to openrouter image generation model
export function getImageModel(){
    const apiKey = process.env.OPENROUTER_API_KEY

    if(!apiKey){
        throw new Error("OPENROUTER_API_KEY is not configured.")
    }

    const baseURL = process.env.OPENROUTER_BASE_URL
    const openrouter = createOpenRouter({ apiKey, ...(baseURL ? { baseURL } : {}) })
    return openrouter.imageModel(process.env.OPENROUTER_IMAGE_MODEL)

}