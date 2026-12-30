import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from 'remotion';

export interface PromoScene {
  readonly id: string;
  readonly kind: 'HOOK' | 'SOLUTION' | 'BONUSES' | 'OFFER' | 'CTA';
  readonly badge: string;
  readonly headline: string;
  readonly subtext: string;
  readonly imageFile?: string;
  readonly imageCaption?: string;
  readonly isPhoneMockup?: boolean;
  readonly bullets?: ReadonlyArray<string>;
  readonly priceMain?: string;
  readonly priceSub?: string;
  readonly ctaKeyword?: string;
  readonly durationInFrames: number;
  readonly audioFile?: string;
}

export interface PromoVideoProps {
  readonly campaignId: string;
  readonly brandName: string;
  readonly format: '9x16' | '16x9';
  readonly fps: number;
  readonly scenes: ReadonlyArray<PromoScene>;
}

const ACCENT_BY_KIND: Record<PromoScene['kind'], { bg: string; badgeBg: string; border: string }> = {
  HOOK: {
    bg: 'radial-gradient(circle at 20% 20%, #7f1d1d 0%, #0f172a 55%, #020617 100%)',
    badgeBg: 'linear-gradient(90deg, #ef4444, #f97316)',
    border: 'rgba(248, 113, 113, 0.45)'
  },
  SOLUTION: {
    bg: 'radial-gradient(circle at 80% 20%, #0e7490 0%, #0f172a 55%, #020617 100%)',
    badgeBg: 'linear-gradient(90deg, #06b6d4, #14b8a6)',
    border: 'rgba(34, 211, 238, 0.45)'
  },
  BONUSES: {
    bg: 'radial-gradient(circle at 50% 20%, #5b21b6 0%, #0f172a 60%, #020617 100%)',
    badgeBg: 'linear-gradient(90deg, #a855f7, #ec4899)',
    border: 'rgba(192, 132, 252, 0.45)'
  },
  OFFER: {
    bg: 'radial-gradient(circle at 30% 25%, #065f46 0%, #0f172a 58%, #020617 100%)',
    badgeBg: 'linear-gradient(90deg, #10b981, #22c55e)',
    border: 'rgba(52, 211, 153, 0.5)'
  },
  CTA: {
    bg: 'radial-gradient(circle at 50% 30%, #115e59 0%, #0f172a 60%, #020617 100%)',
    badgeBg: 'linear-gradient(90deg, #22c55e, #06b6d4)',
    border: 'rgba(45, 212, 191, 0.55)'
  }
};

const PromoSceneView: React.FC<{
  readonly scene: PromoScene;
  readonly isVertical: boolean;
}> = ({ scene, isVertical }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 }
  });

  const translateY = interpolate(enter, [0, 1], [36, 0]);
  const opacity = interpolate(enter, [0, 1], [0, 1]);
  const theme = ACCENT_BY_KIND[scene.kind];

  return (
    <AbsoluteFill
      style={{
        background: theme.bg,
        color: '#f8fafc',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        padding: isVertical ? '64px 44px 88px' : '48px 72px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      }}
    >
      {/* Top Brand Pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          opacity
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 16px',
            borderRadius: 999,
            background: 'rgba(15, 23, 42, 0.85)',
            border: '1px solid rgba(148, 163, 184, 0.25)',
            fontSize: isVertical ? 21 : 18,
            fontWeight: 800,
            letterSpacing: 0.4
          }}
        >
          <Img
            src={staticFile('promo-assets/logo-proyectoedu.png')}
            style={{ width: 32, height: 32, borderRadius: 8, objectFit: 'cover', background: '#fff' }}
          />
          <span>proyectoedu.cloud</span>
        </div>
        <div
          style={{
            padding: '10px 20px',
            borderRadius: 999,
            background: theme.badgeBg,
            color: '#020617',
            fontSize: isVertical ? 20 : 17,
            fontWeight: 900,
            textTransform: 'uppercase'
          }}
        >
          {scene.badge}
        </div>
      </div>

      {/* Main Content Card */}
      <div
        style={{
          transform: `translateY(${translateY}px)`,
          opacity,
          background: 'rgba(15, 23, 42, 0.78)',
          border: `2px solid ${theme.border}`,
          borderRadius: 36,
          padding: isVertical ? '44px 36px' : '36px 48px',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
          display: 'flex',
          flexDirection: 'column',
          gap: isVertical ? 24 : 18
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: isVertical ? 54 : 46,
            lineHeight: 1.12,
            fontWeight: 900,
            letterSpacing: -0.8,
            color: '#ffffff'
          }}
        >
          {scene.headline}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: isVertical ? 30 : 24,
            lineHeight: 1.38,
            color: '#cbd5e1',
            fontWeight: 600
          }}
        >
          {scene.subtext}
        </p>

        {scene.imageFile && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              marginTop: 4
            }}
          >
            <div
              style={{
                width: scene.isPhoneMockup ? (isVertical ? 290 : 220) : '100%',
                height: scene.isPhoneMockup ? (isVertical ? 360 : 260) : (isVertical ? 240 : 190),
                borderRadius: scene.isPhoneMockup ? 28 : 22,
                overflow: 'hidden',
                border: scene.isPhoneMockup
                  ? '5px solid rgba(56, 189, 248, 0.65)'
                  : '2px solid rgba(148, 163, 184, 0.35)',
                boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
                background: '#020617'
              }}
            >
              <Img
                src={staticFile(scene.imageFile)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: scene.isPhoneMockup ? 'cover' : 'cover',
                  objectPosition: scene.isPhoneMockup ? 'top center' : 'center'
                }}
              />
            </div>
            {scene.imageCaption && (
              <span style={{ fontSize: isVertical ? 18 : 15, fontWeight: 700, color: '#94a3b8' }}>
                {scene.imageCaption}
              </span>
            )}
          </div>
        )}

        {scene.bullets && scene.bullets.length > 0 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              marginTop: 8
            }}
          >
            {scene.bullets.map((bullet, idx) => {
              const itemSpring = spring({
                frame: Math.max(0, frame - idx * 6),
                fps,
                config: { damping: 18, stiffness: 130 }
              });
              return (
                <div
                  key={bullet}
                  style={{
                    opacity: itemSpring,
                    transform: `translateX(${interpolate(itemSpring, [0, 1], [-24, 0])}px)`,
                    padding: isVertical ? '16px 20px' : '12px 18px',
                    borderRadius: 20,
                    background: 'rgba(30, 41, 59, 0.9)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    fontSize: isVertical ? 26 : 21,
                    fontWeight: 800,
                    color: '#f1f5f9'
                  }}
                >
                  {bullet}
                </div>
              );
            })}
          </div>
        )}

        {scene.priceMain && (
          <div
            style={{
              marginTop: 8,
              padding: '24px 28px',
              borderRadius: 24,
              background: 'linear-gradient(135deg, rgba(16,185,129,0.2), rgba(6,182,212,0.2))',
              border: '2px solid rgba(52, 211, 153, 0.5)',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: isVertical ? 52 : 44, fontWeight: 900, color: '#6ee7b7' }}>
              {scene.priceMain}
            </div>
            {scene.priceSub && (
              <div style={{ fontSize: isVertical ? 24 : 20, fontWeight: 700, color: '#e2e8f0', marginTop: 6 }}>
                {scene.priceSub}
              </div>
            )}
          </div>
        )}

        {scene.ctaKeyword && (
          <div
            style={{
              marginTop: 8,
              padding: '22px 26px',
              borderRadius: 24,
              background: 'linear-gradient(90deg, #10b981, #06b6d4)',
              color: '#020617',
              textAlign: 'center',
              fontSize: isVertical ? 32 : 26,
              fontWeight: 900
            }}
          >
            {scene.ctaKeyword}
          </div>
        )}
      </div>

      {/* Bottom Footer Hint */}
      <div
        style={{
          textAlign: 'center',
          fontSize: isVertical ? 22 : 18,
          fontWeight: 700,
          color: '#94a3b8'
        }}
      >
        Radiografía gratis en 2 min · Pago por QR sin tarjeta
      </div>
    </AbsoluteFill>
  );
};

export const PromoVideoComposition: React.FC<PromoVideoProps> = ({ format, scenes }) => {
  const isVertical = format === '9x16';
  let cursor = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#020617' }}>
      {scenes.map(scene => {
        const from = cursor;
        cursor += scene.durationInFrames;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={scene.durationInFrames}>
            <PromoSceneView scene={scene} isVertical={isVertical} />
            {scene.audioFile ? <Audio src={staticFile(scene.audioFile)} /> : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
