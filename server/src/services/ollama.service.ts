import axios from 'axios';

// Ensure Ollama is running locally: `ollama run mistral` or similar
const OLLAMA_URL = 'http://localhost:11434/api/generate';

export async function generateWithOllama(prompt: string, model: string = 'qwen3:1.7b'): Promise<string> {
    try {
        const response = await axios.post(OLLAMA_URL, {
            model: model,
            prompt: `Generate a detailed professional prompt based on this idea: ${prompt}`,
            stream: false
        });
        return response.data.response;
    } catch (error) {
        console.error('Ollama API Error:', error);
        return 'Failed to generate prompt from local LLM.';
    }
}
