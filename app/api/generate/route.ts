import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generateVideoPlan } from '@/lib/generator';
import type { GeneratorInput } from '@/lib/types';

const payloadSchema = z.object({
  topic: z.string().min(4),
  targetAudience: z.string().min(3),
  nicheFocus: z.string().min(3),
  persona: z.string().min(3),
  tone: z.enum(['motivational', 'educational', 'controversial', 'curiosity']),
  duration: z.enum(['short', 'medium', 'long']),
  pacing: z.enum(['fast', 'dynamic', 'steady']),
  distributionGoal: z.enum(['subscribe', 'clickthrough', 'watchtime']),
  primaryPlatform: z.enum(['youtube-shorts', 'long-form-youtube', 'tiktok']),
  velocityPreference: z.enum(['trending', 'evergreen', 'hybrid']),
  includeCTA: z.boolean()
});

export async function POST(req: Request) {
  const data = await req.json();
  const parsed = payloadSchema.safeParse(data);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Invalid payload',
        issues: parsed.error.flatten()
      },
      { status: 400 }
    );
  }

  const plan = generateVideoPlan(parsed.data as GeneratorInput);
  return NextResponse.json(plan);
}
