'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Download,
  Loader2,
  Play,
  Rocket,
  Sparkles,
  Target
} from 'lucide-react';
import type { GeneratorInput, VideoPlan } from '@/lib/types';

const DEFAULT_FORM: GeneratorInput = {
  topic: 'AI faceless storytelling that builds obsessive watch time',
  targetAudience: 'ambitious YouTube creators',
  nicheFocus: 'automation storytelling',
  persona: 'ex-agency strategist',
  tone: 'curiosity',
  duration: 'medium',
  pacing: 'dynamic',
  distributionGoal: 'watchtime',
  primaryPlatform: 'youtube-shorts',
  velocityPreference: 'hybrid',
  includeCTA: true
};

type FieldKey = keyof GeneratorInput;

function Field({
  label,
  description,
  children
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="form-field">
      <label>{label}</label>
      {children}
      {description ? <span className="muted">{description}</span> : null}
    </div>
  );
}

function PillToggle<K extends FieldKey>({
  value,
  options,
  onChange
}: {
  value: GeneratorInput[K];
  options: { label: string; value: GeneratorInput[K] }[];
  onChange: (next: GeneratorInput[K]) => void;
}) {
  return (
    <div className="radio-group">
      {options.map((option) => (
        <button
          key={`${option.label}-${option.value}`}
          type="button"
          className="radio-pill"
          data-active={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function useDownload(plan: VideoPlan | null) {
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!plan) {
      setDownloadUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
      return;
    }
    const blob = new Blob([JSON.stringify(plan, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [plan]);

  return downloadUrl;
}

export default function HomePage() {
  const [form, setForm] = useState<GeneratorInput>(DEFAULT_FORM);
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<VideoPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const downloadUrl = useDownload(plan);

  const metaRows = useMemo(() => {
    if (!plan) return [];
    return [
      {
        label: 'Angle',
        value: plan.metadata.videoAngle
      },
      {
        label: 'Hook Style',
        value: plan.metadata.hookStyle
      },
      {
        label: 'Persona Role',
        value: plan.metadata.personaPositioning
      },
      {
        label: 'Release Window',
        value: plan.metadata.releaseWindow
      },
      {
        label: 'Pacing & Tone',
        value: `${plan.metadata.pacing.toUpperCase()} • ${plan.metadata.tone.toUpperCase()}`
      }
    ];
  }, [plan]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!response.ok) {
        throw new Error('Unable to generate automation plan.');
      }
      const json: VideoPlan = await response.json();
      setPlan(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="grid">
      <header className="card">
        <div className="card-header">
          <div className="card-title">
            <Sparkles size={24} strokeWidth={1.8} />
            <span>Atlas Automator • Faceless Video Intelligence</span>
          </div>
          <span className="badge">
            <BrainCircuit size={16} /> Agentic AI Pipeline
          </span>
        </div>
        <div className="grid" style={{ gap: '0.75rem' }}>
          <h1 style={{ fontSize: '2.2rem', letterSpacing: '-0.01em' }}>
            Launch faceless AI videos with a complete viral-ready automation
            stack.
          </h1>
          <p className="muted">
            Input your niche and the system will architect hooks, scripts,
            visual prompts, voice automation, monetization angles, and a
            cross-platform rollout engineered for YouTube traction.
          </p>
        </div>
      </header>

      <form className="card" onSubmit={handleSubmit}>
        <div className="card-header">
          <div className="card-title">
            <Target size={22} strokeWidth={1.8} />
            <span>Video Blueprint Inputs</span>
          </div>
          <span className="badge">High-Retention Configurator</span>
        </div>
        <div className="grid" style={{ gap: '1.75rem' }}>
          <div className="form-grid">
            <Field label="Core Topic">
              <input
                value={form.topic}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, topic: event.target.value }))
                }
                placeholder="AI storytelling automation for viral faceless videos"
              />
            </Field>
            <Field label="Target Audience">
              <input
                value={form.targetAudience}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    targetAudience: event.target.value
                  }))
                }
                placeholder="bootstrapped creators scaling faceless brands"
              />
            </Field>
            <Field label="Niche Focus">
              <input
                value={form.nicheFocus}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    nicheFocus: event.target.value
                  }))
                }
                placeholder="automation storytelling"
              />
            </Field>
            <Field label="Persona Positioning">
              <input
                value={form.persona}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    persona: event.target.value
                  }))
                }
                placeholder="ex-agency strategist"
              />
            </Field>
          </div>

          <div className="two-column">
            <Field label="Tone">
              <PillToggle
                value={form.tone}
                options={[
                  { label: 'Curiosity', value: 'curiosity' },
                  { label: 'Motivational', value: 'motivational' },
                  { label: 'Educational', value: 'educational' },
                  { label: 'Controversial', value: 'controversial' }
                ]}
                onChange={(value) =>
                  setForm((prev) => ({ ...prev, tone: value as typeof prev.tone }))
                }
              />
            </Field>
            <Field label="Pacing">
              <PillToggle
                value={form.pacing}
                options={[
                  { label: 'Fast', value: 'fast' },
                  { label: 'Dynamic', value: 'dynamic' },
                  { label: 'Steady', value: 'steady' }
                ]}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    pacing: value as typeof prev.pacing
                  }))
                }
              />
            </Field>
            <Field label="Video Duration">
              <PillToggle
                value={form.duration}
                options={[
                  { label: 'Short', value: 'short' },
                  { label: '3 Min', value: 'medium' },
                  { label: 'Long', value: 'long' }
                ]}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    duration: value as typeof prev.duration
                  }))
                }
              />
            </Field>
            <Field label="Growth Velocity">
              <PillToggle
                value={form.velocityPreference}
                options={[
                  { label: 'Trending', value: 'trending' },
                  { label: 'Evergreen', value: 'evergreen' },
                  { label: 'Hybrid', value: 'hybrid' }
                ]}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    velocityPreference: value as typeof prev.velocityPreference
                  }))
                }
              />
            </Field>
          </div>

          <div className="form-grid">
            <Field label="Distribution Goal">
              <select
                value={form.distributionGoal}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    distributionGoal: event.target.value as typeof prev.distributionGoal
                  }))
                }
              >
                <option value="watchtime">Maximize Watch Time</option>
                <option value="subscribe">Drive Subscribers</option>
                <option value="clickthrough">Push Click-Through</option>
              </select>
            </Field>
            <Field label="Primary Platform">
              <select
                value={form.primaryPlatform}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    primaryPlatform: event.target.value as typeof prev.primaryPlatform
                  }))
                }
              >
                <option value="youtube-shorts">YouTube Shorts</option>
                <option value="long-form-youtube">Long Form YouTube</option>
                <option value="tiktok">TikTok</option>
              </select>
            </Field>
            <Field label="Include Direct CTA">
              <select
                value={String(form.includeCTA)}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    includeCTA: event.target.value === 'true'
                  }))
                }
              >
                <option value="true">Yes - push a conversion action</option>
                <option value="false">No - keep it open loop</option>
              </select>
            </Field>
          </div>

          {error ? (
            <div className="card" style={{ background: 'rgba(255, 77, 109, 0.12)', borderColor: 'rgba(255,77,109,0.35)' }}>
              <strong style={{ color: 'var(--danger)' }}>Generation Error</strong>
              <p className="muted">{error}</p>
            </div>
          ) : null}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="spin" size={18} />
                Generating Automation Blueprint
              </>
            ) : (
              <>
                <Rocket size={18} />
                Generate Viral Faceless System
              </>
            )}
          </button>
        </div>
      </form>

      {plan ? (
        <>
          <section className="card">
            <div className="card-header">
              <div className="card-title">
                <Play size={22} strokeWidth={1.8} />
                <span>Viral Hook & Metadata Stack</span>
              </div>
              <span className="badge">YouTube-Optimized</span>
            </div>
            <div className="grid" style={{ gap: '1.5rem' }}>
              <div className="section">
                <h3>Hook Script</h3>
                <p style={{ fontSize: '1.05rem' }}>{plan.hook}</p>
                <button
                  className="ghost-button"
                  type="button"
                  onClick={() => copyToClipboard(plan.hook)}
                >
                  Copy Hook
                </button>
              </div>
              <div className="two-column">
                <div className="card-stack">
                  <div className="section">
                    <h3>Title</h3>
                    <p>{plan.title}</p>
                  </div>
                  <div className="section">
                    <h3>Description</h3>
                    <pre
                      style={{
                        margin: 0,
                        whiteSpace: 'pre-wrap',
                        fontFamily: 'inherit',
                        background: 'rgba(0,0,0,0.2)',
                        padding: '0.9rem 1rem',
                        borderRadius: '12px'
                      }}
                    >
                      {plan.description}
                    </pre>
                  </div>
                </div>
                <div className="card-stack">
                  <div className="section">
                    <h3>Keywords</h3>
                    <div className="pill-list">
                      {plan.keywords.map((keyword) => (
                        <span key={keyword} className="pill">
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="section">
                    <h3>Hashtag Stack</h3>
                    <div className="pill-list">
                      {plan.hashtagStack.map((tag) => (
                        <span key={tag} className="pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="section">
                    <h3>Thumbnail Direction</h3>
                    <p style={{ fontWeight: 600 }}>{plan.thumbnail.headline}</p>
                    <ul style={{ margin: 0, paddingLeft: '1.1rem', color: 'var(--muted)', display: 'grid', gap: '0.35rem', fontSize: '0.95rem' }}>
                      {plan.thumbnail.visualDirections.map((direction) => (
                        <li key={direction}>{direction}</li>
                      ))}
                    </ul>
                    <div className="pill-list" style={{ marginTop: '0.5rem' }}>
                      {plan.thumbnail.colorPalette.map((color) => (
                        <span
                          key={color}
                          className="pill"
                          style={{ background: color, color: '#050510' }}
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="toolbar">
                <div className="pill-list">
                  {metaRows.map((row) => (
                    <span key={row.label} className="pill">
                      <strong>{row.label}:</strong> {row.value}
                    </span>
                  ))}
                </div>
                <div className="toolbar-buttons">
                  {plan.cta ? (
                    <button
                      className="ghost-button"
                      type="button"
                      onClick={() => copyToClipboard(plan.cta!)}
                    >
                      Copy CTA
                    </button>
                  ) : null}
                  {downloadUrl ? (
                    <a className="primary-button" href={downloadUrl} download="faceless-automation-plan.json">
                      <Download size={18} />
                      Export JSON Blueprint
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div className="card-title">
                <Sparkles size={22} strokeWidth={1.8} />
                <span>Shotlist Timeline & Visual Prompts</span>
              </div>
              <span className="badge">Editor Workflow</span>
            </div>
            <div className="timeline">
              {plan.sections.map((section) => (
                <div key={section.id} className="timeline-item">
                  <strong>
                    {section.timestamp} · {section.title}
                  </strong>
                  <p className="muted">{section.objective}</p>
                  <p>{section.voiceover}</p>
                  <div className="pill-list">
                    {section.brollPrompts.map((prompt) => (
                      <span key={prompt} className="pill">
                        {prompt}
                      </span>
                    ))}
                  </div>
                  <div className="pill-list">
                    {section.overlays.map((overlay) => (
                      <span key={overlay} className="pill">
                        {overlay}
                      </span>
                    ))}
                  </div>
                  <div className="pill-list">
                    {section.motionIdeas.map((motion) => (
                      <span key={motion} className="pill">
                        {motion}
                      </span>
                    ))}
                  </div>
                  <span className="muted">
                    Retention Device: {section.retentionDevice}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div className="card-title">
                <Rocket size={22} strokeWidth={1.8} />
                <span>Automation Pipeline</span>
              </div>
              <span className="badge">AI-Stack Execution</span>
            </div>
            <div className="grid" style={{ gap: '1.25rem' }}>
              {plan.automationPipeline.map((stage) => (
                <div key={stage.stage} className="timeline-item">
                  <strong>{stage.stage}</strong>
                  <p className="muted">
                    Tool: {stage.tool} • Output: {stage.output}
                  </p>
                  <p>{stage.prompt}</p>
                  <p style={{ color: 'var(--muted)' }}>{stage.automationNotes}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="card-header">
              <div className="card-title">
                <ArrowRight size={22} strokeWidth={1.8} />
                <span>Growth Plays & Monetization</span>
              </div>
              <span className="badge">Channel Expansion</span>
            </div>
            <div className="two-column">
              <div className="card-stack">
                <h3>Growth Loops</h3>
                {plan.growthPlays.map((play) => (
                  <div key={play.headline} className="timeline-item">
                    <strong>{play.headline}</strong>
                    <p className="muted">{play.cadence}</p>
                    <p>{play.execution}</p>
                  </div>
                ))}
              </div>
              <div className="card-stack">
                <h3>Monetization Angles</h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
                  {plan.monetizationAngles.map((angle) => (
                    <li key={angle} className="timeline-item">
                      {angle}
                    </li>
                  ))}
                </ul>
                <h3>Optimization Checklist</h3>
                <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
                  {plan.optimizationChecklist.map((item) => (
                    <li key={item.label} className="timeline-item">
                      <strong>{item.label}</strong>
                      <p>{item.tip}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}
