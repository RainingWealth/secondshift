import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import caps from '../data/captions.json';
import {C, CAP, FONT} from '../config/theme';
import production from '../config/production.json';
import {clamp01} from '../lib/anim';
import {FPS} from '../lib/timeline';

type Page = {onScreen: boolean; speaker?: string; start: number; end: number; text: string; words: Array<{t: string; s: number; e: number; tone: string}>};
const PAGES = (caps as unknown as {pages: Page[]}).pages.filter((p) => p.onScreen);
const TONE: Record<string, string> = {cyan: C.cyan, amber: C.amber, red: C.red, none: C.white, amount: C.white};
type SpeakerSpec = {label?: string; accent?: 'cyan' | 'red' | 'amber' | 'white'};
const SPEAKERS = (production as {speakers?: Record<string, SpeakerSpec>}).speakers ?? {};
const SPEAKER_ACCENT: Record<NonNullable<SpeakerSpec['accent']>, string> = {cyan: C.cyan, red: C.red, amber: C.amber, white: C.white};

/** Display only: typographic apostrophes and quotes. The caption data keeps the script's own characters. */
const curly = (t: string) => t.replace(/(^|[\s(\[])"/g, '$1“').replace(/"/g, '”').replace(/(^|[\s(\[])'/g, '$1‘').replace(/'/g, '’');

/** band: the grey strip behind the words. ink: navy words, for a white frame. */
export const Captions: React.FC<{hidden?: boolean; band?: boolean; ink?: boolean}> = ({hidden, band = true, ink = false}) => {
  const g = useCurrentFrame();
  const page = PAGES.find((p) => g >= p.start * FPS - 1 && g < p.end * FPS);
  if (!page || hidden) return null;
  const fadeIn = page.start < 0.1 ? 1 : clamp01((g - page.start * FPS) / 5 + 0.2);
  const fadeOut = clamp01((page.end * FPS - g) / 5);
  const op = Math.min(fadeIn, fadeOut);
  const speakerId = page.speaker;
  const speakerKey = speakerId?.toLowerCase();
  const speakerSpec = speakerKey && speakerKey !== 'narrator' ? SPEAKERS[speakerId!] ?? SPEAKERS[speakerKey] : undefined;
  const speaker = speakerSpec?.label ? {
    label: speakerSpec.label,
    accent: SPEAKER_ACCENT[speakerSpec.accent ?? 'cyan'],
  } : undefined;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {band ? <div style={{position: 'absolute', left: 0, right: 0, top: CAP.top - 70, height: CAP.bottom - CAP.top + 140, background: 'linear-gradient(180deg, rgba(32,44,58,0) 0%, rgba(32,44,58,0.62) 30%, rgba(32,44,58,0.62) 70%, rgba(32,44,58,0) 100%)', opacity: op}} /> : null}
      <div style={{position: 'absolute', left: 70, right: 70, top: CAP.top, height: CAP.bottom - CAP.top, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - op) * 8}px)`}}>
        <div style={{fontFamily: FONT.display, fontWeight: 800, fontSize: 62, lineHeight: 1.2, textAlign: 'center', color: C.white, textWrap: 'balance' as never, letterSpacing: '-0.012em', textShadow: ink ? 'none' : '0 3px 14px rgba(5,10,20,0.7)'}}>
          {page.words.map((w, i) => {
            const spoken = g >= w.s * FPS - 1 || page.start < 0.1;
            const amount = w.tone === 'amount';
            const color = ink ? C.navy : TONE[w.tone] ?? C.white;
            return (
              <span key={i} style={{opacity: spoken ? 1 : 0.4, color, marginRight: '0.26em', display: 'inline-block', padding: amount ? '0 12px' : 0, borderRadius: 14, background: amount ? 'rgba(32,44,58,0.92)' : undefined, boxShadow: amount ? `inset 0 0 0 2px rgba(255,255,255,0.16)` : undefined}}>
                {curly(w.t)}
              </span>
            );
          })}
        </div>
      </div>
      {speaker ? <div style={{position: 'absolute', left: 0, right: 0, top: CAP.top - 35, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${(1 - op) * 4}px)`}}>
        <span style={{fontFamily: FONT.text, fontSize: 26, lineHeight: '32px', fontWeight: 800, letterSpacing: '0.16em', color: speaker.accent,
          padding: '0 16px', borderRadius: 18, border: `1px solid ${speaker.accent}66`, background: 'rgba(16,24,39,0.78)', textShadow: '0 1px 8px rgba(0,0,0,0.55)'}}>{speaker.label}</span>
      </div> : null}
    </AbsoluteFill>
  );
};
