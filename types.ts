
export enum AISoftware {
  Veo = 'Veo (Google)',
  Sora = 'Sora (OpenAI)',
  Runway = 'Runway Gen-3',
  Pika = 'Pika Labs',
  Hailuo = 'Hailuo AI',
  Luma = 'Luma Dream Machine',
  Kling = 'Kling AI'
}

export interface VideoPromptData {
  coreIdea: string;
  software: AISoftware;
  format: string;
  style: string;
  duration: string;
  audioEffects: string;
  music: string;
  dialogue: string;
  characters: string;
  cameraSpecs: string;
  shotTypes: string;
  lighting: string;
  pacing: string;
  colorGrade: string;
  customNotes: string;
}

export interface GeneratedElement {
  name: string;
  description: string;
  visualPrompt: string;
}

export interface ViralNarrativeStructure {
  hook_context: {
    hook: string;
    context: string;
    description: "Phase 1: Open a curiosity gap immediately and provide context.";
  };
  conclusion_story: {
    story_arc: string;
    conclusion: string;
    description: "Phase 2: Deliver the payoff or main story beat.";
  };
  open_loops: {
    curiosity_gap_1: string;
    context: string;
    curiosity_gap_2: string;
    description: "Phase 3: OO - Open gap -> Provide context -> Open new gap.";
  };
}

export interface GeneratedVideoPrompt {
  metadata: {
    software: string;
    model_version: string;
    estimated_duration: string;
    complexity_score: number;
  };
  narrative_structure: ViralNarrativeStructure;
  main_prompt: string;
  negative_prompt: string;
  technical_specifications: {
    resolution: string;
    aspect_ratio: string;
    fps: string;
    camera_type: string;
    lens_details: string;
    camera_movement: string;
    shutter_angle: string;
    depth_of_field: string;
  };
  visual_details: {
    lighting_setup: string;
    color_palette: string[];
    texture_quality: string;
    environment: {
      weather: string;
      time_of_day: string;
      location_context: string;
    };
    physics_simulation: string;
  };
  audio_design: {
    sound_effects: string[];
    music_mood: string;
    voiceover_script?: string;
    spatial_audio_notes: string;
  };
  scene_breakdown: {
    time_stamp: string;
    action: string;
    visual_details: string;
    camera_move: string;
  }[];
  qa_audit: {
    original_issues_found: string[];
    corrections_applied: string[];
    final_quality_check: string;
  };
}

export type TabView = 'builder' | 'visualizer';

declare global {
  interface AIStudio {
    hasSelectedApiKey(): Promise<boolean>;
    openSelectKey(): Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}
