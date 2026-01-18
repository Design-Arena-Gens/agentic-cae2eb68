import type {
  DurationOption,
  PacingOption,
  ToneOption,
  VelocityOption
} from './types';

export const HOOK_PATTERNS = [
  'Everyone in {niche} is chasing {playedOut}, but {persona} quietly used {topic} to triple {audienceOutcome}.',
  'Stop scrolling: the fastest way to get {audienceOutcome} without showing your face is this {durationLabel} playbook on {topic}.',
  '{audience}, you are 15 seconds away from copying the faceless system powering {socialProof} daily views.',
  'The algorithm is rewarding this exact {topic} pattern right now—here is how to hijack it before it cools off.',
  'Hook viewers who think they have seen everything about {topic}; you are about to flip the script with one silent move.'
];

export const HOOK_STYLES: Record<ToneOption, string[]> = {
  motivational: [
    'High-energy transformation',
    'Bold promise + payoff',
    'Momentum building narrative'
  ],
  educational: ['Problem agitate solve', 'Visual framework drop', 'Blueprint reveal'],
  controversial: [
    'Contrarian truth bomb',
    'Myth busting reveal',
    'Algorithm glitch expose'
  ],
  curiosity: [
    'Pattern interrupt mystery',
    'Unexpected data point',
    'Locked vault teaser'
  ]
};

export const ANGLE_LIBRARY: Record<VelocityOption, string[]> = {
  trending: [
    'Ride the {topic} spike with a swipeable carousel of micro-stories pulled from fresh data.',
    'Hijack trending conversation with rapid hook-stack transitions and high-contrast captions.',
    'Position {persona} as the algorithm insider leaking the newest {niche} exploit.'
  ],
  evergreen: [
    'Anchor {topic} to a timeless transformation path designed for bingeable playlists.',
    'Deliver a faceless masterclass with modular chapters optimized for binge retention.',
    'Turn {topic} into a flagship evergreen series with narrative callbacks and serialized hooks.'
  ],
  hybrid: [
    'Blend news-jack hooks with evergreen mentorship to own both spikes and long-tail audience.',
    'Launch a hybrid micro documentary that pairs fresh stats with evergreen frameworks.',
    'Design a faceless signature show mixing timely proof with lasting transformation pillars.'
  ]
};

export const RETENTION_DEVICES = [
  'On-screen question that teases payoff at the timestamp marker.',
  'Hard cuts with motion blur every 1.4 seconds synced to percussion hits.',
  'Stacked captions with a curiosity gap and emoji anchor.',
  'Swipe-worthy B-roll with hyper zooms to reset visual interest.',
  'Micro cliffhanger every 8 seconds using “but here’s the twist…” overlay.',
  'AI-generated diagram reveal timed to voice inflection peak.'
];

export const CTA_LIBRARY = [
  'Drop “UNLOCK” in the comments and the automation workflow DM lands instantly.',
  'Hit subscribe so you don’t miss the weekly faceless drop sequences.',
  'Download the free motion template pack linked below and remix it in 5 minutes.',
  'Join the private dashboard (link in bio) to clone today’s prompt stack.',
  'Comment “SYSTEM” and I’ll send the Zapier blueprint for this automation.'
];

export const THUMBNAIL_HEADLINES = [
  'This Silent System Prints Views',
  'Faceless + Viral = Blueprint',
  'Copy My Automated Cashflow',
  'They Missed This Faceless Cheat',
  '0 Talking, 100% Watch Time'
];

export const THUMBNAIL_VISUALS = [
  'Ultra bold typography with duotone gradients, faceless silhouette in neon outline.',
  'Split screen showing analytics dashboard spike versus faceless avatar.',
  'Glitch aesthetic with play button overlay and blurred currency stacking.',
  'Minimalist dark background with neon arrows pointing at 3-step diagram.',
  'Countdown timer motif with faceless mannequin and bold promise text.'
];

export const COLOR_PRESETS = [
  ['#7c5bff', '#0b0b21', '#f3f3ff'],
  ['#ff4d6d', '#070712', '#ffe066'],
  ['#3acfff', '#05051a', '#ffffff'],
  ['#45d483', '#041410', '#89ffb3'],
  ['#ffc857', '#0e091b', '#f8f7ff']
];

export const KEYWORD_CLUSTERS = [
  ['faceless youtube automation', 'youtube cash cow scripts', 'viral faceless video'],
  ['ai video generator workflow', 'automation content strategy', 'youtube automation niche research'],
  ['high retention shorts script', 'caption generator faceless', 'youtube storyteller ai'],
  ['passive income faceless', 'ai broll prompts', 'viral hook formulas'],
  ['keyword cluster faceless', 'youtube thumbnails ai', 'viral content formula']
];

export const MONETIZATION_ANGLES = [
  'Affiliate stack: Layer in three affiliate CTAs inside description targeting gear/software.',
  'Digital products: Offer a Notion dashboard template for automation tracking.',
  'Sponsorship magnet: Build media kit with retention graphs to pitch faceless-friendly brands.',
  'Newsletter funnel: Capture email with “weekly faceless drops” opt-in micro-site.',
  'Community upsell: Launch private Discord for automation swaps charged monthly.'
];

export const OPTIMIZATION_CHECKLIST = [
  {
    label: 'Hook Loop',
    tip: 'Ensure first 3 seconds feature motion, overlay promise, and waveform to feel alive.'
  },
  {
    label: 'Caption Velocity',
    tip: 'Use mixed-case, outlined keyword captions synced within ±250ms of speech.'
  },
  {
    label: 'Beat Mapping',
    tip: 'Align drum hits with visual resets using auto beat detection from your editor.'
  },
  {
    label: 'Retention Cue',
    tip: 'Add progress bar or kinetic timer to signal upcoming payoff moments.'
  },
  {
    label: 'End Screen Push',
    tip: 'Add 2-card end slate pointing to next episode & evergreen binge starter.'
  }
];

export const DISTRIBUTION_PLAYS = [
  {
    headline: 'Community Spike Launch',
    cadence: 'Within first hour of publish',
    execution:
      'Submit clip to 3 relevant subreddits, schedule Twitter thread with hook variations, and ping Discord automation hub.'
  },
  {
    headline: 'Midweek Evergreen Stack',
    cadence: 'Day 3 post-launch',
    execution:
      'Clip section 2 into vertical short, schedule YouTube Shorts + TikTok with CTA driving back to full video.'
  },
  {
    headline: 'Retention Remix',
    cadence: 'Day 7 refresh',
    execution:
      'Create carousel summarising key frameworks on LinkedIn/Instagram to pull long-tail viewers.'
  }
];

export const AUTOMATION_RECIPES = [
  {
    stage: 'Research Pulse',
    tool: 'ChatGPT + Glasp highlights',
    prompt:
      'Extract contrarian stats and anecdotal hooks around {topic} for {audience}. Focus on scroll-stopping patterns.',
    automationNotes:
      'Set up Zapier trigger to pull daily high performing posts into Airtable idea board.',
    output: '10 contrarian proof points and content sparks.'
  },
  {
    stage: 'Script Engine',
    tool: 'Notion AI storyboards',
    prompt:
      'Draft 120-second faceless script using hook > proof > system > CTA arc. Mirror tone: {tone}.',
    automationNotes:
      'Use Notion template with synced timelines to auto-populate editor checklist.',
    output: 'Script broken into 8 punchy blocks with timestamp markers.'
  },
  {
    stage: 'Visual Assembly',
    tool: 'Runway Gen-2 + Pexels API',
    prompt:
      'Generate kinetic B-roll matching each script block. Style: {pacing} pacing, dramatic lighting, futurist textures.',
    automationNotes:
      'Automate download into Google Drive folder sorted by scene using Make.com scenario.',
    output: '6-8 clips with file naming aligned to shotlist.'
  },
  {
    stage: 'Voice System',
    tool: 'ElevenLabs Studio',
    prompt:
      'Synthesize calm authoritative voice with subtle urgency. Input script, speed set to match {duration} runtime.',
    automationNotes:
      'Webhooks push rendered voiceover straight into Descript project for waveform captions.',
    output: 'Mastered voiceover WAV synced to timeline.'
  },
  {
    stage: 'Distribution Autopilot',
    tool: 'Hypefury + YouTube API',
    prompt:
      'Repurpose final script into multi-platform captions. Include hook, teaser, CTA. Emphasize {distributionGoal}.',
    automationNotes:
      'Auto-schedule cross-posts with staggered timezones and add comment reminders.',
    output: '7-day promo calendar with platform-specific copy.'
  }
];

export const SECTION_PATTERNS = [
  {
    title: 'Pattern Interrupt Hook',
    objective: 'Grab attention with unexpected payoff',
    voiceover:
      'Most creators in {niche} are doing {playedOut}, but the faceless brands owning the algorithm weaponize {topic}.',
    broll: [
      'Glitch transitions with analytics dashboard surge',
      'Fast-cut sequence of faceless avatars and neon outlines'
    ],
    overlays: [
      '“Faceless Growth Hack” stacked typography',
      'Animated stats counter climbing rapidly'
    ],
    motionIdeas: ['1.2x speed zoom push-ins', 'J-cut from hook to proof clip']
  },
  {
    title: 'Prove the Opportunity',
    objective: 'Deliver data-backed proof and urgency',
    voiceover:
      'Here is why this works: {supportingFact}. TikTok just boosted retention on clips that {uniqueElement}.',
    broll: [
      'Screen recording style shot of analytics line graph breakout',
      'AI-generated newsroom visuals with floating data widgets'
    ],
    overlays: ['“Watch Time Spike” badge', 'Comparison bar chart with highlight glow'],
    motionIdeas: ['Floating parallax graph', 'Pop-in bullet points timed to beats']
  },
  {
    title: 'Reveal the System',
    objective: 'Map the automation workflow',
    voiceover:
      'Copy this sequence: {stepOne}, then {stepTwo}, and finish with {stepThree}. Entire workflow takes {timeClaim}.',
    broll: [
      'Over-the-shoulder style macro shot of automation dashboard',
      'Abstract AI visuals with neon particle flows'
    ],
    overlays: ['Numbered step labels', 'Animated arrows connecting steps'],
    motionIdeas: ['Split screen with checklist reveal', 'Swipe transition into each step']
  },
  {
    title: 'Retention Boost',
    objective: 'Stack emotional payoff and storyboard tease',
    voiceover:
      'Layer this with {retentionDevice}. It keeps average view duration above {benchmark} and primes binge loops.',
    broll: ['Kinetic text build', 'Slow pan across mission board or storyboard'],
    overlays: ['Progress bar overlay with milestone markers', 'Countdown timer'],
    motionIdeas: ['Overlay flicker effects', 'Speed ramp on timeline zoom']
  },
  {
    title: 'The CTA Close',
    objective: 'Direct action without breaking faceless style',
    voiceover:
      'Run this tonight, screenshot the spike, and drop it in the comments. Want the automation template? {ctaTeaser}.',
    broll: ['Animated DM notification pop-ups', 'Zoom into template preview'],
    overlays: ['“Template Link in Bio” tag', 'Comment callout bubble'],
    motionIdeas: ['Pulse animation on CTA', 'Reverse zoom ending on logo']
  }
];

export const PLAYED_OUT_ANGLES = [
  'copying MrBeast pacing',
  'generic motivational quotes',
  'stock footage montages with no purpose',
  'reading blog posts over lo-fi music',
  'using overused CapCut templates'
];

export const SUPPORTING_FACTS = [
  'YouTube just expanded Shorts shelf placement for faceless tutorials.',
  'Retention data shows faceless explainers outperform talking head videos by 23%.',
  'Watch time doubled when creators layered automation frameworks over voiceover scripts.',
  'Community posts featuring behind-the-scenes automation pull 2x comment rate.',
  'Clips with AI diagrams see 31% higher rewatch loops compared to pure stock footage.'
];

export const UNIQUE_ELEMENTS = [
  'combine hero captions with animated diagrams',
  'front-load solve-before-story voiceovers',
  'chain together AI b-roll with kinetic captions',
  'flash the payoff screenshot before telling the story',
  'mix motion design overlays with moody lighting stock'
];

export const STEP_LIBRARY = [
  'Draft hook variants with GPT using your top KPI narrative',
  'Auto-generate shot list using Airtable scripting',
  'Batch produce B-roll via Runway collections',
  'Route script into ElevenLabs voice cloning',
  'Layer subtitles in Descript with autocaption styling',
  'Schedule release via TubeBuddy A/B testing'
];

export const CTA_TEASERS = [
  'Type “blueprint” below',
  'Grab the Notion board in the description',
  'Hit follow so you can duplicate the workflow',
  'Join the Discord drop zone tonight',
  'Check the first pinned comment for the prompt pack'
];

export const BENCHMARKS = ['68%+ average view duration', '1.8x subscriber velocity', '45% click-through rate on Shorts shelf', 'session time over 5 minutes', 'repeat viewer rate >42%'];

export const RELEASE_WINDOWS: Record<VelocityOption, string[]> = {
  trending: ['Launch within 24 hours of trend spike', 'Stack 3 uploads in 72 hours to signal velocity'],
  evergreen: ['Release Tuesdays 11AM PST for long-tail discovery', 'Batch publish in series sets every Sunday'],
  hybrid: ['Drop during trend spike and retarget evergreen playlist next week', 'Post twice within 48 hours then pivot to weekly cadence']
};

export const PACING_DESCRIPTORS: Record<PacingOption, string> = {
  fast: 'Rapid cut velocity with <1.5s scene length and aggressive zooms.',
  dynamic: 'Mix of energetic montage and breathing room for emphasis with 2.3s average cuts.',
  steady: 'Cinematic pacing with deliberate cuts and emotionally resonant builds.'
};
