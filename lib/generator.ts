import { customAlphabet } from 'nanoid';
import {
  ANGLE_LIBRARY,
  AUTOMATION_RECIPES,
  BENCHMARKS,
  CTA_LIBRARY,
  CTA_TEASERS,
  COLOR_PRESETS,
  DISTRIBUTION_PLAYS,
  HOOK_PATTERNS,
  HOOK_STYLES,
  KEYWORD_CLUSTERS,
  MONETIZATION_ANGLES,
  OPTIMIZATION_CHECKLIST,
  PACING_DESCRIPTORS,
  PLAYED_OUT_ANGLES,
  RELEASE_WINDOWS,
  RETENTION_DEVICES,
  SECTION_PATTERNS,
  STEP_LIBRARY,
  SUPPORTING_FACTS,
  THUMBNAIL_HEADLINES,
  THUMBNAIL_VISUALS,
  UNIQUE_ELEMENTS
} from './presets';
import type { GeneratorInput, VideoPlan, VideoSection } from './types';
import { clamp, createRng, formatSeconds, pick, render, shuffle } from './utils';

const nanoid = customAlphabet('1234567890abcdef', 8);

const DURATION_PRESETS = {
  short: { totalSeconds: 60, label: '60-second', sectionCount: 4 },
  medium: { totalSeconds: 180, label: '3-minute', sectionCount: 5 },
  long: { totalSeconds: 420, label: '7-minute', sectionCount: 6 }
} as const;

const AUDIENCE_OUTCOMES = [
  'daily watch time',
  'subscriber velocity',
  'cash-flowing playlists',
  'viral retention curves',
  'channel authority'
];

const SOCIAL_PROOF = [
  '2.3M',
  '540K',
  '1.1M',
  '370K',
  '4.4M',
  '960K'
];

const TIME_CLAIMS = [
  'under 45 minutes',
  'with one-hour batching',
  'before your coffee gets cold',
  'in tonight’s editing sprint',
  'during a single deep work block'
];

const TITLE_PATTERNS = [
  'Faceless {topic}: {hookStyle} Blueprint',
  'How I Automate {topic} for Explosive {audienceOutcome}',
  '{topic} Automation Playbook ({durationLabel} Viral System)',
  'Steal This {topic} Workflow Generating {socialProof}+ Views',
  '{topic} Without Showing Your Face – Complete AI Stack'
];

const DESCRIPTION_SEGMENTS = [
  '► Copy the exact workflow: {ctaTeaser}',
  '► Tools mentioned: {tools}',
  '► Retention levers: {retention}',
  '► Posting cadence: {release}'
];

const HASHTAG_BASE = [
  '#faceless',
  '#youtubetips',
  '#automation',
  '#aicreator',
  '#contentstrategy',
  '#viralvideos'
];

const TOOL_ROLLOUT = [
  'ChatGPT',
  'Airtable',
  'Runway',
  'ElevenLabs',
  'Descript',
  'CapCut',
  'Premiere Pro',
  'DaVinci Resolve'
];

function buildSections(
  input: GeneratorInput,
  sectionCount: number,
  rng: () => number
): VideoSection[] {
  const basePatterns = shuffle(SECTION_PATTERNS, rng);
  const sections: VideoSection[] = [];

  for (let i = 0; i < sectionCount; i += 1) {
    const pattern = basePatterns[i % basePatterns.length];
    const stepPool = shuffle(STEP_LIBRARY, rng);
    const sectionValues = {
      topic: input.topic,
      niche: input.nicheFocus,
      persona: input.persona,
      playedOut: pick(PLAYED_OUT_ANGLES, rng),
      supportingFact: pick(SUPPORTING_FACTS, rng),
      uniqueElement: pick(UNIQUE_ELEMENTS, rng),
      stepOne: stepPool[0],
      stepTwo: stepPool[1] ?? stepPool[0],
      stepThree: stepPool[2] ?? stepPool[1] ?? stepPool[0],
      timeClaim: pick(TIME_CLAIMS, rng),
      retentionDevice: pick(RETENTION_DEVICES, rng),
      benchmark: pick(BENCHMARKS, rng),
      ctaTeaser: pick(CTA_TEASERS, rng)
    };

    const voiceover = render(pattern.voiceover, sectionValues);

    sections.push({
      id: nanoid(),
      title: pattern.title,
      objective: pattern.objective,
      voiceover,
      retentionDevice: sectionValues.retentionDevice,
      timestamp: '',
      brollPrompts: pattern.broll.map((prompt) => render(prompt, sectionValues)),
      overlays: pattern.overlays.map((item) => render(item, sectionValues)),
      motionIdeas: pattern.motionIdeas.map((item) => render(item, sectionValues))
    });
  }

  return sections;
}

function assignTimestamps(
  sections: VideoSection[],
  totalSeconds: number
): VideoSection[] {
  const segmentDuration = totalSeconds / sections.length;
  return sections.map((section, index) => ({
    ...section,
    timestamp: formatSeconds(segmentDuration * index)
  }));
}

export function generateVideoPlan(input: GeneratorInput): VideoPlan {
  const durationPreset = DURATION_PRESETS[input.duration];
  const seed = `${input.topic}-${input.nicheFocus}-${input.persona}-${input.velocityPreference}-${Date.now()}`;
  const rng = createRng(seed);

  const hookStyle = pick(HOOK_STYLES[input.tone], rng);
  const audienceOutcome = pick(AUDIENCE_OUTCOMES, rng);
  const releaseWindow = pick(RELEASE_WINDOWS[input.velocityPreference], rng);

  const hook = render(pick(HOOK_PATTERNS, rng), {
    topic: input.topic,
    niche: input.nicheFocus,
    audience: input.targetAudience,
    persona: input.persona,
    durationLabel: durationPreset.label,
    audienceOutcome,
    socialProof: pick(SOCIAL_PROOF, rng),
    playedOut: pick(PLAYED_OUT_ANGLES, rng)
  });

  const angle = render(pick(ANGLE_LIBRARY[input.velocityPreference], rng), {
    topic: input.topic,
    niche: input.nicheFocus,
    persona: input.persona
  });

  const sections = assignTimestamps(
    buildSections(input, durationPreset.sectionCount, rng),
    durationPreset.totalSeconds
  );

  let timeCursor = 0;
  const timeline = sections.map((section) => {
    const duration = durationPreset.totalSeconds / sections.length;
    const start = timeCursor;
    timeCursor += duration;
    return {
      id: section.id,
      label: section.title,
      start,
      duration,
      voiceover: section.voiceover,
      transitions: pick(section.motionIdeas, rng),
      broll: section.brollPrompts,
      automation: render(
        'Batch with {tool} and auto-sync via {workflow}.',
        {
          tool: pick(TOOL_ROLLOUT, rng),
          workflow: pick(['Zapier', 'Make.com scenario', 'Notion database'], rng)
        }
      )
    };
  });

  const automationPipeline = AUTOMATION_RECIPES.map((step) => ({
    stage: step.stage,
    tool: step.tool,
    prompt: render(step.prompt, {
      topic: input.topic,
      tone: input.tone,
      pacing: input.pacing,
      distributionGoal: input.distributionGoal,
      audience: input.targetAudience,
      duration: durationPreset.label
    }),
    automationNotes: render(step.automationNotes, {
      topic: input.topic,
      tone: input.tone,
      pacing: input.pacing,
      distributionGoal: input.distributionGoal,
      audience: input.targetAudience,
      duration: durationPreset.label
    }),
    output: step.output
  }));

  const keywordCluster = pick(KEYWORD_CLUSTERS, rng);
  const keywords = shuffle(
    [
      ...keywordCluster,
      `${input.topic} automation`,
      `${input.nicheFocus} faceless video`,
      `${input.persona} strategy`
    ],
    rng
  ).slice(0, 8);

  const hashtags = shuffle(
    [
      ...HASHTAG_BASE.slice(0, clamp(Math.round(rng() * 4) + 3, 3, 6)),
      '#facelessyoutube',
      '#aivideo',
      `#${input.nicheFocus.replace(/\s+/g, '').toLowerCase()}`
    ],
    rng
  );

  const description = [
    render('Faceless automation drop: {topic} for {audience}.', {
      topic: input.topic,
      audience: input.targetAudience
    }),
    ...DESCRIPTION_SEGMENTS.map((segment) =>
      render(segment, {
        ctaTeaser: pick(CTA_TEASERS, rng),
        tools: TOOL_ROLLOUT.slice(0, 4).join(' · '),
        retention: pick(RETENTION_DEVICES, rng),
        release: releaseWindow
      })
    ),
    hashtags.join(' ')
  ].join('\n');

  const title = render(pick(TITLE_PATTERNS, rng), {
    topic: input.topic,
    hookStyle,
    durationLabel: durationPreset.label,
    audienceOutcome,
    socialProof: pick(SOCIAL_PROOF, rng)
  });

  const thumbnail = {
    headline: pick(THUMBNAIL_HEADLINES, rng),
    visualDirections: shuffle(THUMBNAIL_VISUALS, rng).slice(0, 2),
    colorPalette: pick(COLOR_PRESETS, rng)
  };

  const monetizationAngles = shuffle(MONETIZATION_ANGLES, rng).slice(0, 3);

  return {
    metadata: {
      videoAngle: angle,
      hookStyle,
      personaPositioning: render(
        '{persona} solves {audience} pain with silent authority.',
        {
          persona: input.persona,
          audience: input.targetAudience
        }
      ),
      pacing: input.pacing,
      tone: input.tone,
      duration: input.duration,
      targetAudience: input.targetAudience,
      niche: input.nicheFocus,
      releaseWindow
    },
    hook,
    title,
    description,
    keywords,
    hashtagStack: hashtags.slice(0, 6),
    thumbnail,
    sections,
    timeline,
    automationPipeline,
    growthPlays: DISTRIBUTION_PLAYS,
    optimizationChecklist: OPTIMIZATION_CHECKLIST,
    monetizationAngles,
    cta: input.includeCTA ? pick(CTA_LIBRARY, rng) : null
  };
}
