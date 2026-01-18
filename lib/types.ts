export type ToneOption = 'motivational' | 'educational' | 'controversial' | 'curiosity';
export type DurationOption = 'short' | 'medium' | 'long';
export type VelocityOption = 'trending' | 'evergreen' | 'hybrid';
export type PacingOption = 'fast' | 'dynamic' | 'steady';

export interface GeneratorInput {
  topic: string;
  targetAudience: string;
  nicheFocus: string;
  persona: string;
  tone: ToneOption;
  duration: DurationOption;
  pacing: PacingOption;
  distributionGoal: 'subscribe' | 'clickthrough' | 'watchtime';
  primaryPlatform: 'youtube-shorts' | 'long-form-youtube' | 'tiktok';
  velocityPreference: VelocityOption;
  includeCTA: boolean;
}

export interface VideoSection {
  id: string;
  title: string;
  objective: string;
  voiceover: string;
  retentionDevice: string;
  timestamp: string;
  brollPrompts: string[];
  overlays: string[];
  motionIdeas: string[];
}

export interface TimelineSegment {
  id: string;
  label: string;
  start: number;
  duration: number;
  voiceover: string;
  transitions: string;
  broll: string[];
  automation: string;
}

export interface AutomationStage {
  stage: string;
  tool: string;
  prompt: string;
  automationNotes: string;
  output: string;
}

export interface DistributionPlay {
  headline: string;
  cadence: string;
  execution: string;
}

export interface OptimizationChecklistItem {
  label: string;
  tip: string;
}

export interface VideoPlan {
  metadata: {
    videoAngle: string;
    hookStyle: string;
    personaPositioning: string;
    pacing: PacingOption;
    tone: ToneOption;
    duration: DurationOption;
    targetAudience: string;
    niche: string;
    releaseWindow: string;
  };
  hook: string;
  title: string;
  description: string;
  keywords: string[];
  hashtagStack: string[];
  thumbnail: {
    headline: string;
    visualDirections: string[];
    colorPalette: string[];
  };
  sections: VideoSection[];
  timeline: TimelineSegment[];
  automationPipeline: AutomationStage[];
  growthPlays: DistributionPlay[];
  optimizationChecklist: OptimizationChecklistItem[];
  monetizationAngles: string[];
  cta: string | null;
}
