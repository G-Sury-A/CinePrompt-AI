
import { GoogleGenAI, Type } from "@google/genai";
import { VideoPromptData, GeneratedVideoPrompt } from "../types";

export const generateDetailedJsonPrompt = async (data: VideoPromptData): Promise<GeneratedVideoPrompt> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY is missing from environment variables");

  const ai = new GoogleGenAI({ apiKey });

  // Detailed System Instruction with "Critique & Correct" Loop
  const systemInstruction = `
    You are an elite Video Prompt Engineer and AI Technical Director. 
    Your task is to generate the most technically precise, visually rich, and software-optimized video generation prompt possible.

    # CORE NARRATIVE ARCHITECTURE (MANDATORY):
    You MUST structure the generated content based on the following viral storytelling framework:
    
    1. **HOOK--CONTEXT**: 
       - Open a curiosity gap immediately (The Hook).
       - Provide context to ground the viewer.
    2. **CONCLUSION—STORY**: 
       - Deliver the main story beat.
       - Provide the conclusion/payoff.
    3. **OO (Open Loops)**: 
       - Open a curiosity gap.
       - Provide context.
       - Open a NEW curiosity gap (to create a loop).

    Apply this structure to the 'narrative_structure' field and ensure the 'main_prompt' and 'scene_breakdown' reflect this flow.

    # EXECUTION PROTOCOL:
    1. **Analyze**: Deconstruct the user's Core Idea and constraints.
    2. **Infer & Expand**: The user may not provide every detail. You MUST fill in the gaps for:
       - **Physics & Simulation**: How does hair move? How does cloth react to wind? How does light interact with surfaces (subsurface scattering, caustics)?
       - **Camera Gear**: Specific lenses (e.g., 35mm anamorphic), sensor types (IMAX, Super 16mm), and shutter angles.
       - **Atmosphere**: Volumetrics, air density, humidity, dust particles.
    3. **Software Optimization**: Tailor the prompt for ${data.software}. 
       - If Veo: Focus on cinematic quality, physics, and temporal coherence.
       - If Sora: Focus on temporal consistency and complex scenes.
       - If Runway/Pika: Focus on motion brushes and specific style keywords.
    4. **QA & Self-Correction**: Before outputting, you must critique your own draft.
       - Check for logical fallacies (e.g., "sunny night").
       - Check for technical contradictions (e.g., "shallow depth of field" with "f/22").
       - Check for style clashes.
       - **CORRECT these issues** and log them in the 'qa_audit' section.
    
    The output must be pure JSON.
  `;

  const userPrompt = `
    GENERATE PROMPT FOR: ${data.software}
    
    CORE CONCEPT:
    "${data.coreIdea}"

    USER CONSTRAINTS:
    - Format: ${data.format}
    - Style: ${data.style}
    - Duration: ${data.duration}
    - Audio: ${data.music} (Effects: ${data.audioEffects})
    - Dialogue: ${data.dialogue}
    - Characters: ${data.characters}
    - Camera: ${data.cameraSpecs} (Shots: ${data.shotTypes})
    - Lighting: ${data.lighting}
    - Pacing: ${data.pacing}
    - Grading: ${data.colorGrade}
    - Notes: ${data.customNotes}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metadata: {
              type: Type.OBJECT,
              properties: {
                software: { type: Type.STRING },
                model_version: { type: Type.STRING },
                estimated_duration: { type: Type.STRING },
                complexity_score: { type: Type.NUMBER },
              }
            },
            narrative_structure: {
              type: Type.OBJECT,
              description: "The mandatory viral storytelling framework.",
              properties: {
                hook_context: {
                   type: Type.OBJECT,
                   properties: {
                     hook: { type: Type.STRING, description: "Open a curiosity gap" },
                     context: { type: Type.STRING, description: "Provide context" },
                     description: { type: Type.STRING }
                   }
                },
                conclusion_story: {
                   type: Type.OBJECT,
                   properties: {
                     story_arc: { type: Type.STRING, description: "The main story beat" },
                     conclusion: { type: Type.STRING, description: "The payoff" },
                     description: { type: Type.STRING }
                   }
                },
                open_loops: {
                   type: Type.OBJECT,
                   properties: {
                     curiosity_gap_1: { type: Type.STRING, description: "Open a curiosity gap" },
                     context: { type: Type.STRING, description: "Provide context" },
                     curiosity_gap_2: { type: Type.STRING, description: "Open a NEW curiosity gap" },
                     description: { type: Type.STRING }
                   }
                }
              }
            },
            main_prompt: { type: Type.STRING, description: "The highly detailed, corrected master prompt." },
            negative_prompt: { type: Type.STRING },
            technical_specifications: {
              type: Type.OBJECT,
              properties: {
                resolution: { type: Type.STRING },
                aspect_ratio: { type: Type.STRING },
                fps: { type: Type.STRING },
                camera_type: { type: Type.STRING },
                lens_details: { type: Type.STRING },
                camera_movement: { type: Type.STRING },
                shutter_angle: { type: Type.STRING },
                depth_of_field: { type: Type.STRING }
              }
            },
            visual_details: {
              type: Type.OBJECT,
              properties: {
                lighting_setup: { type: Type.STRING },
                color_palette: { type: Type.ARRAY, items: { type: Type.STRING } },
                texture_quality: { type: Type.STRING },
                environment: {
                  type: Type.OBJECT,
                  properties: {
                    weather: { type: Type.STRING },
                    time_of_day: { type: Type.STRING },
                    location_context: { type: Type.STRING }
                  }
                },
                physics_simulation: { type: Type.STRING, description: "Description of movement dynamics, gravity, wind, fluid, etc." }
              }
            },
            audio_design: {
              type: Type.OBJECT,
              properties: {
                sound_effects: { type: Type.ARRAY, items: { type: Type.STRING } },
                music_mood: { type: Type.STRING },
                voiceover_script: { type: Type.STRING },
                spatial_audio_notes: { type: Type.STRING }
              }
            },
            scene_breakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time_stamp: { type: Type.STRING },
                  action: { type: Type.STRING },
                  visual_details: { type: Type.STRING },
                  camera_move: { type: Type.STRING }
                }
              }
            },
            qa_audit: {
              type: Type.OBJECT,
              description: "Log of self-corrections made by the model.",
              properties: {
                original_issues_found: { type: Type.ARRAY, items: { type: Type.STRING } },
                corrections_applied: { type: Type.ARRAY, items: { type: Type.STRING } },
                final_quality_check: { type: Type.STRING }
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedVideoPrompt;
    }
    throw new Error("No response text generated");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateElementImage = async (elementDescription: string): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API_KEY is missing from environment variables");

  const ai = new GoogleGenAI({ apiKey });

  const model = 'gemini-2.5-flash-image'; 

  const prompt = `
    Concept art, high detailed, cinematic lighting. 
    Subject: ${elementDescription}. 
    Style: Neutral, high fidelity, suitable for reference in a video production.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [{ text: prompt }]
      }
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

export const generateVeoVideo = async (prompt: string, aspectRatioRaw: string = '16:9'): Promise<string> => {
  // Create a new instance to ensure we pick up the latest API key if it was just selected
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Map user aspect ratio string to Veo supported formats (16:9 or 9:16)
  let aspectRatio = '16:9';
  if (aspectRatioRaw.includes('9:16') || aspectRatioRaw.toLowerCase().includes('portrait') || aspectRatioRaw.toLowerCase().includes('social')) {
    aspectRatio = '9:16';
  }

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: aspectRatio
    }
  });

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5 seconds
    operation = await ai.operations.getVideosOperation({operation: operation});
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) {
    throw new Error("Video generation completed but no download link was provided.");
  }

  // Fetch the video content using the API key
  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!response.ok) {
    throw new Error(`Failed to download video: ${response.statusText}`);
  }
  
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
