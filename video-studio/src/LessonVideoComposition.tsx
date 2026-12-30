import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';
import type { LessonVideoProps, LessonVideoScene } from './types';
import { MathText } from './components/MathText';

const TOKENS = {
  bgFrom: '#0f172a',
  bgTo: '#1e293b',
  cardBg: 'rgba(15, 23, 42, 0.85)',
  cardBorder: 'rgba(148, 163, 184, 0.28)',
  accentEmerald: '#10b981',
  accentAmber: '#f59e0b',
  accentSky: '#38bdf8',
  accentRose: '#fb7185',
  textPrimary: '#f8fafc',
  textMuted: '#cbd5e1'
} as const;

const SceneCard: React.FC<{
  readonly scene: LessonVideoScene;
  readonly isVertical: boolean;
  readonly campName: string;
  readonly topicTitle: string;
}> = ({ scene, isVertical, campName, topicTitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 }
  });

  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(enter, [0, 1], [28, 0]);

  const titleSize = isVertical ? 40 : 42;
  const bodySize = isVertical ? 28 : 29;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${TOKENS.bgFrom} 0%, ${TOKENS.bgTo} 100%)`,
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        color: TOKENS.textPrimary,
        padding: isVertical ? '54px 44px' : '44px 64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      {/* Header bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 18px',
            borderRadius: 999,
            background: 'rgba(16, 185, 129, 0.16)',
            border: '1.5px solid rgba(16, 185, 129, 0.5)',
            fontSize: 18,
            fontWeight: 900,
            color: '#6ee7b7',
            letterSpacing: 0.6
          }}
        >
          <span>📐 SELAH PASAU</span>
          <span style={{ opacity: 0.5 }}>•</span>
          <span style={{ color: '#fde68a' }}>{campName}</span>
        </div>
        {scene.badge && (
          <div
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              background: 'rgba(245, 158, 11, 0.18)',
              border: '1.5px solid rgba(245, 158, 11, 0.5)',
              fontSize: 18,
              fontWeight: 800,
              color: '#fcd34d'
            }}
          >
            {scene.badge}
          </div>
        )}
      </div>

      {/* Main content */}
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 24,
          marginTop: 18,
          marginBottom: 18
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: titleSize,
            fontWeight: 900,
            lineHeight: 1.18,
            color: '#ffffff'
          }}
        >
          <MathText text={scene.heading} />
        </h1>

        {scene.kind === 'COMIC' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {scene.mateoAsk && (
              <div
                style={{
                  padding: '20px 26px',
                  borderRadius: 22,
                  background: 'rgba(245, 158, 11, 0.14)',
                  border: '2px solid rgba(245, 158, 11, 0.45)',
                  fontSize: bodySize - 3,
                  lineHeight: 1.45
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 900, color: '#fbbf24', marginBottom: 6 }}>
                  🙋‍♂️ MATEO PREGUNTA:
                </div>
                <MathText text={scene.mateoAsk} />
              </div>
            )}
            {scene.profeExplain && (
              <div
                style={{
                  padding: '20px 26px',
                  borderRadius: 22,
                  background: 'rgba(56, 189, 248, 0.14)',
                  border: '2px solid rgba(56, 189, 248, 0.45)',
                  fontSize: bodySize - 3,
                  lineHeight: 1.45
                }}
              >
                <div style={{ fontSize: 17, fontWeight: 900, color: '#38bdf8', marginBottom: 6 }}>
                  👨‍🏫 EL PROFE EXPLICA:
                </div>
                <MathText text={scene.profeExplain} />
              </div>
            )}
          </div>
        )}

        {(scene.kind === 'INTRO' || scene.kind === 'STEP' || scene.kind === 'OUTRO') && scene.bodyLatex && (
          <div
            style={{
              padding: '28px 34px',
              borderRadius: 24,
              background: TOKENS.cardBg,
              border: `2px solid ${TOKENS.cardBorder}`,
              fontSize: bodySize,
              lineHeight: 1.5,
              color: TOKENS.textPrimary
            }}
          >
            <MathText text={scene.bodyLatex} />
          </div>
        )}

        {scene.kind === 'EXAMPLE' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {scene.bodyLatex && (
              <div
                style={{
                  padding: '18px 24px',
                  borderRadius: 18,
                  background: 'rgba(99, 102, 241, 0.18)',
                  border: '2px solid rgba(129, 140, 248, 0.5)',
                  fontSize: bodySize - 2,
                  fontWeight: 800
                }}
              >
                <MathText text={scene.bodyLatex} />
              </div>
            )}
            {scene.subItemsLatex?.map((st, idx) => {
              const stepDelay = idx * 24;
              const stepOpacity = interpolate(frame, [stepDelay, stepDelay + 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              });
              return (
                <div
                  key={idx}
                  style={{
                    opacity: stepOpacity,
                    padding: '14px 22px',
                    borderRadius: 16,
                    background: 'rgba(15, 23, 42, 0.85)',
                    border: '1.5px solid rgba(148, 163, 184, 0.3)',
                    fontSize: bodySize - 5,
                    lineHeight: 1.4,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14
                  }}
                >
                  <span
                    style={{
                      minWidth: 32,
                      height: 32,
                      borderRadius: 999,
                      background: TOKENS.accentEmerald,
                      color: '#022c22',
                      fontWeight: 900,
                      fontSize: 18,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {idx + 1}
                  </span>
                  <MathText text={st} />
                </div>
              );
            })}
            {scene.finalAnswerLatex && (
              <div
                style={{
                  padding: '14px 24px',
                  borderRadius: 16,
                  background: 'rgba(16, 185, 129, 0.22)',
                  border: '2px solid #10b981',
                  fontSize: bodySize - 2,
                  fontWeight: 900,
                  color: '#a7f3d0'
                }}
              >
                ✅ Respuesta: <MathText text={scene.finalAnswerLatex} />
              </div>
            )}
          </div>
        )}

        {scene.kind === 'TRAP' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isVertical ? '1fr' : '1fr 1fr',
              gap: 20
            }}
          >
            <div
              style={{
                padding: '24px 26px',
                borderRadius: 22,
                background: 'rgba(244, 63, 94, 0.14)',
                border: '2px solid rgba(251, 113, 133, 0.6)',
                fontSize: bodySize - 4,
                lineHeight: 1.45
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 900, color: '#fda4af', marginBottom: 10 }}>
                ❌ {scene.wrongTitle || 'Qué NO hacer'}
              </div>
              <MathText text={scene.wrongLatex || ''} />
            </div>
            <div
              style={{
                padding: '24px 26px',
                borderRadius: 22,
                background: 'rgba(16, 185, 129, 0.14)',
                border: '2px solid rgba(52, 211, 153, 0.6)',
                fontSize: bodySize - 4,
                lineHeight: 1.45
              }}
            >
              <div style={{ fontSize: 19, fontWeight: 900, color: '#6ee7b7', marginBottom: 10 }}>
                ✅ {scene.rightTitle || 'Forma correcta'}
              </div>
              <MathText text={scene.rightLatex || ''} />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 17,
          color: TOKENS.textMuted,
          fontWeight: 700
        }}
      >
        <span>{topicTitle}</span>
        <span>Método Mashal · Cero Saltos</span>
      </div>
    </AbsoluteFill>
  );
};

export const LessonVideoComposition: React.FC<LessonVideoProps> = ({
  campName,
  title,
  format,
  scenes
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const isVertical = format === '9x16';

  let cursor = 0;
  const progressPct = Math.min(100, Math.max(0, (frame / Math.max(1, durationInFrames)) * 100));

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.bgFrom }}>
      {scenes.map(scene => {
        const from = cursor;
        cursor += scene.durationInFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={scene.durationInFrames}>
            <SceneCard
              scene={scene}
              isVertical={isVertical}
              campName={campName}
              topicTitle={title}
            />
            {scene.audioFile && <Audio src={staticFile(scene.audioFile)} />}
          </Sequence>
        );
      })}

      {/* Progress bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: 'rgba(255,255,255,0.12)'
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, #10b981, #f59e0b)'
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
