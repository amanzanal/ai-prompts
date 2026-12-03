const API_URL = 'http://127.0.0.1:8000/api/generate';

export async function generateProfessionalPrompt(payload) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const detailMsg = typeof errorData.detail === 'string' 
            ? errorData.detail 
            : JSON.stringify(errorData.detail || 'Error desconocido');
        throw new Error(`Error del servidor: ${detailMsg}`);
    }
    return await response.json();
}