import React from 'react';
import { Composition } from 'remotion';
import { LessonVideoComposition } from './LessonVideoComposition';
import { PromoVideoComposition, PromoVideoProps } from './PromoVideoComposition';
import type { LessonVideoProps } from './types';

const DEFAULT_PROPS: LessonVideoProps = {
  topicId: 'demo',
  campName: '3. Fracciones desde Cero',
  title: 'Fracciones Propias, Impropias y Mixtas',
  subtitle: 'Método Mashal · Cero Saltos',
  format: '16x9',
  fps: 30,
  scenes: [
    {
      id: 'intro',
      kind: 'INTRO',
      durationInFrames: 150,
      badge: 'Introducción',
      heading: 'Fracciones Propias, Impropias y Mixtas',
      bodyLatex: 'Aprende paso a paso sin saltarte nada con el Método Mashal.'
    }
  ]
};

const DEFAULT_PROMO_PROPS: PromoVideoProps = {
  campaignId: 'mate',
  brandName: 'proyectoedu.cloud',
  format: '9x16',
  fps: 30,
  scenes: [
    {
      id: 'hook',
      kind: 'HOOK',
      badge: '¿Problemas en Mate?',
      headline: '¿Tu hijo sufre con Fracciones o Álgebra?',
      subtext: 'No gastes Bs. 400 al mes en clases particulares.',
      durationInFrames: 150
    }
  ]
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SelahMathLesson"
        component={LessonVideoComposition as unknown as React.FC<Record<string, unknown>>}
        defaultProps={DEFAULT_PROPS as unknown as Record<string, unknown>}
        fps={30}
        width={1280}
        height={720}
        durationInFrames={150}
        calculateMetadata={({ props }) => {
          const p = props as unknown as LessonVideoProps;
          const totalFrames = Math.max(
            90,
            (p.scenes || []).reduce((acc, s) => acc + (s.durationInFrames || 90), 0)
          );
          const isVertical = p.format === '9x16';
          return {
            fps: p.fps || 30,
            durationInFrames: totalFrames,
            width: isVertical ? 720 : 1280,
            height: isVertical ? 1280 : 720
          };
        }}
      />
      <Composition
        id="SelahPromo"
        component={PromoVideoComposition as unknown as React.FC<Record<string, unknown>>}
        defaultProps={DEFAULT_PROMO_PROPS as unknown as Record<string, unknown>}
        fps={30}
        width={720}
        height={1280}
        durationInFrames={150}
        calculateMetadata={({ props }) => {
          const p = props as unknown as PromoVideoProps;
          const totalFrames = Math.max(
            90,
            (p.scenes || []).reduce((acc, s) => acc + (s.durationInFrames || 90), 0)
          );
          const isVertical = p.format === '9x16';
          return {
            fps: p.fps || 30,
            durationInFrames: totalFrames,
            width: isVertical ? 720 : 1280,
            height: isVertical ? 1280 : 720
          };
        }}
      />
    </>
  );
};
