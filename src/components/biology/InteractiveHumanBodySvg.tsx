import React from 'react';
import { ANATOMY_BODY_ORGANS_CATALOG, AnatomyOrganItem } from '../../data/medicalAnatomyAtlasData';

interface InteractiveHumanBodySvgProps {
  readonly selectedOrganId: string;
  readonly onSelectOrgan: (organ: AnatomyOrganItem) => void;
}

/**
 * Mapa corporal SVG interactivo inspirado en repositorios open-source de GitHub
 * (eMahtab/human-anatomy y vulovix/body-muscles): regiones clicables con estado activo.
 */
export const InteractiveHumanBodySvg: React.FC<InteractiveHumanBodySvgProps> = ({
  selectedOrganId,
  onSelectOrgan
}) => {
  const selectById = (id: string) => {
    const found = ANATOMY_BODY_ORGANS_CATALOG.find(o => o.id === id);
    if (found) onSelectOrgan(found);
  };

  const isSelected = (id: string) => selectedOrganId === id;

  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        viewBox="0 0 260 410"
        className="w-full max-w-[240px] sm:max-w-[260px] h-auto select-none drop-shadow-sm"
        role="img"
        aria-label="Mapa corporal interactivo de anatomía humana"
      >
        {/* Silueta base del cuerpo humano */}
        <g className="fill-slate-100 dark:fill-slate-800/90 stroke-slate-300 dark:stroke-slate-700" strokeWidth="2">
          {/* Cabeza y cuello */}
          <ellipse cx="130" cy="42" rx="28" ry="32" />
          <rect x="118" y="70" width="24" height="18" rx="6" />
          {/* Torso y pelvis */}
          <path d="M84,92 Q130,82 176,92 L184,188 Q182,220 166,232 L94,232 Q78,220 76,188 Z" />
          {/* Brazos */}
          <path d="M84,94 L52,155 L42,216 Q40,224 48,226 Q56,227 59,218 L72,162 L84,132" />
          <path d="M176,94 L208,155 L218,216 Q220,224 212,226 Q204,227 201,218 L188,162 L176,132" />
          {/* Piernas */}
          <path d="M94,232 L86,315 L84,386 Q84,395 96,395 Q107,395 108,386 L114,312 L124,235" />
          <path d="M166,232 L174,315 L176,386 Q176,395 164,395 Q153,395 152,386 L146,312 L136,235" />
        </g>

        {/* Columna vertebral (fondo anatómico) */}
        <g
          onClick={() => selectById('columna')}
          className="cursor-pointer transition-opacity hover:opacity-100"
        >
          <rect
            x="125"
            y="84"
            width="10"
            height="136"
            rx="4"
            fill={isSelected('columna') ? '#64748B' : '#94A3B8'}
            opacity={isSelected('columna') ? 0.95 : 0.45}
            stroke={isSelected('columna') ? '#0F172A' : 'none'}
            strokeWidth="2"
          />
        </g>

        {/* Encéfalo / Cerebro */}
        <g onClick={() => selectById('cerebro')} className="cursor-pointer">
          <ellipse
            cx="130"
            cy="36"
            rx="20"
            ry="18"
            fill={isSelected('cerebro') ? '#8B5CF6' : '#C4B5FD'}
            stroke={isSelected('cerebro') ? '#4C1D95' : '#7C3AED'}
            strokeWidth={isSelected('cerebro') ? 2.5 : 1.5}
          />
          <path d="M130,20 L130,52" stroke="#5B21B6" strokeWidth="1" strokeDasharray="2 2" />
        </g>

        {/* Pulmones */}
        <g onClick={() => selectById('pulmones')} className="cursor-pointer">
          <path
            d="M124,104 C104,102 92,118 92,142 C92,155 104,160 120,156 Z"
            fill={isSelected('pulmones') ? '#0EA5E9' : '#7DD3FC'}
            stroke={isSelected('pulmones') ? '#0369A1' : '#0284C7'}
            strokeWidth={isSelected('pulmones') ? 2.5 : 1.5}
          />
          <path
            d="M136,104 C156,102 168,118 168,142 C168,155 156,160 140,156 Z"
            fill={isSelected('pulmones') ? '#0EA5E9' : '#7DD3FC'}
            stroke={isSelected('pulmones') ? '#0369A1' : '#0284C7'}
            strokeWidth={isSelected('pulmones') ? 2.5 : 1.5}
          />
        </g>

        {/* Corazón */}
        <g onClick={() => selectById('corazon')} className="cursor-pointer">
          <path
            d="M134,126 C127,118 118,124 121,134 C124,143 135,152 135,152 C135,152 146,143 148,134 C150,124 140,118 134,126 Z"
            fill={isSelected('corazon') ? '#EF4444' : '#FCA5A5'}
            stroke={isSelected('corazon') ? '#991B1B' : '#DC2626'}
            strokeWidth={isSelected('corazon') ? 2.5 : 1.5}
          />
        </g>

        {/* Hígado */}
        <g onClick={() => selectById('higado')} className="cursor-pointer">
          <path
            d="M95,160 L132,160 Q124,178 96,176 Z"
            fill={isSelected('higado') ? '#B45309' : '#FCD34D'}
            stroke={isSelected('higado') ? '#78350F' : '#D97706'}
            strokeWidth={isSelected('higado') ? 2.5 : 1.5}
          />
        </g>

        {/* Estómago */}
        <g onClick={() => selectById('estomago')} className="cursor-pointer">
          <path
            d="M136,160 Q158,158 156,176 Q146,184 132,174 Z"
            fill={isSelected('estomago') ? '#F59E0B' : '#FDE68A'}
            stroke={isSelected('estomago') ? '#92400E' : '#D97706'}
            strokeWidth={isSelected('estomago') ? 2.5 : 1.5}
          />
        </g>

        {/* Riñones */}
        <g onClick={() => selectById('rinones')} className="cursor-pointer">
          <ellipse
            cx="108"
            cy="184"
            rx="7"
            ry="10"
            fill={isSelected('rinones') ? '#14B8A6' : '#5EEAD4'}
            stroke={isSelected('rinones') ? '#0F766E' : '#0D9488'}
            strokeWidth={isSelected('rinones') ? 2.5 : 1.5}
          />
          <ellipse
            cx="152"
            cy="184"
            rx="7"
            ry="10"
            fill={isSelected('rinones') ? '#14B8A6' : '#5EEAD4'}
            stroke={isSelected('rinones') ? '#0F766E' : '#0D9488'}
            strokeWidth={isSelected('rinones') ? 2.5 : 1.5}
          />
        </g>

        {/* Intestinos */}
        <g onClick={() => selectById('intestinos')} className="cursor-pointer">
          <rect
            x="104"
            y="194"
            width="52"
            height="28"
            rx="10"
            fill={isSelected('intestinos') ? '#EC4899' : '#F9A8D4'}
            stroke={isSelected('intestinos') ? '#9D174D' : '#DB2777'}
            strokeWidth={isSelected('intestinos') ? 2.5 : 1.5}
          />
        </g>

        {/* Húmero */}
        <g onClick={() => selectById('humero')} className="cursor-pointer">
          <line
            x1="74"
            y1="104"
            x2="58"
            y2="152"
            stroke={isSelected('humero') ? '#6366F1' : '#A5B4FC'}
            strokeWidth={isSelected('humero') ? 7 : 5}
            strokeLinecap="round"
          />
          <line
            x1="186"
            y1="104"
            x2="202"
            y2="152"
            stroke={isSelected('humero') ? '#6366F1' : '#A5B4FC'}
            strokeWidth={isSelected('humero') ? 7 : 5}
            strokeLinecap="round"
          />
        </g>

        {/* Fémur */}
        <g onClick={() => selectById('femur')} className="cursor-pointer">
          <line
            x1="108"
            y1="242"
            x2="100"
            y2="306"
            stroke={isSelected('femur') ? '#10B981' : '#6EE7B7'}
            strokeWidth={isSelected('femur') ? 8 : 6}
            strokeLinecap="round"
          />
          <line
            x1="152"
            y1="242"
            x2="160"
            y2="306"
            stroke={isSelected('femur') ? '#10B981' : '#6EE7B7'}
            strokeWidth={isSelected('femur') ? 8 : 6}
            strokeLinecap="round"
          />
        </g>
      </svg>

      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 text-center">
        Toca cualquier órgano o hueso en el cuerpo para inspeccionarlo
      </span>
    </div>
  );
};
