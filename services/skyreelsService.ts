// Hardcoded API key as requested by user
const API_KEY = 'sk-7817c7bae3244d90b6e96974ea3e3935';
const BASE_URL = 'https://api.skyreels.ai/v1'; // Assumed endpoint based on standard practices

export interface SkyreelsResponse {
  id: string;
  status: string;
  video_url?: string;
  error?: string;
}

export const generateSkyreelsVideo = async (prompt: string): Promise<SkyreelsResponse> => {
  try {
    // Note: This endpoint is hypothetical based on common API structures. 
    // If Skyreels uses a different endpoint (e.g. /video/generate), update it here.
    const response = await fetch(`${BASE_URL}/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        prompt: prompt,
        model: 'skyreels-v1', // Optional: infer or default
        aspect_ratio: '16:9'
      })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`Skyreels API Error: ${response.statusText} - ${err}`);
    }

    const data = await response.json();
    return data as SkyreelsResponse;
  } catch (error) {
    console.error("Failed to generate video:", error);
    throw error;
  }
};