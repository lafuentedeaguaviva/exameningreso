import React, { useMemo, useState } from 'react';
import { Shapes, Trash2, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { QuestionDiagramImage } from '../shared/QuestionDiagramImage';

interface SvgDiagramPickerProps {
  readonly value?: string;
  readonly onChange: (nextUrl: string | undefined) => void;
}

interface RecipeFieldDef {
  readonly key: string;
  readonly label: string;
  readonly defaultValue: string;
  readonly placeholder?: string;
}

interface RecipePresetDef {
  readonly type: string;
  readonly group: 'FÍSICA' | 'QUÍMICA' | 'MATEMÁTICA' | 'LÓGICA' | 'BIOLOGÍA';
  readonly label: string;
  readonly fields: ReadonlyArray<RecipeFieldDef>;
}

const SVG_RECIPE_PRESETS: ReadonlyArray<RecipePresetDef> = [
  {
    type: 'vector-2d',
    group: 'FÍSICA',
    label: 'Vector 2D (Fx, Fy, Resultante)',
    fields: [
      { key: 'fx', label: 'Componente Fx', defaultValue: '4' },
      { key: 'fy', label: 'Componente Fy', defaultValue: '3' },
      { key: 'label', label: 'Etiqueta', defaultValue: 'R = 5 N' }
    ]
  },
  {
    type: 'inclined-plane',
    group: 'FÍSICA',
    label: 'Plano Inclinado (Dinámica)',
    fields: [
      { key: 'angle', label: 'Ángulo (°)', defaultValue: '30' },
      { key: 'mass', label: 'Masa', defaultValue: '5 kg' },
      { key: 'f', label: 'Fuerza', defaultValue: 'F' }
    ]
  },
  {
    type: 'ohm-circuit',
    group: 'FÍSICA',
    label: 'Circuito Simple (Ley de Ohm)',
    fields: [
      { key: 'v', label: 'Voltaje', defaultValue: '12 V' },
      { key: 'r', label: 'Resistencia', defaultValue: '4 Ω' },
      { key: 'i', label: 'Corriente', defaultValue: 'I = ?' }
    ]
  },
  {
    type: 'projectile-motion',
    group: 'FÍSICA',
    label: 'Movimiento Parabólico / Proyectil',
    fields: [
      { key: 'v0', label: 'Vel. Inicial', defaultValue: '20 m/s' },
      { key: 'angle', label: 'Ángulo (°)', defaultValue: '45' },
      { key: 'h', label: 'Altura', defaultValue: 'h máx' }
    ]
  },
  {
    type: 'element-card',
    group: 'QUÍMICA',
    label: 'Ficha de Elemento Químico',
    fields: [
      { key: 'sym', label: 'Símbolo', defaultValue: 'Fe' },
      { key: 'z', label: 'Núm. Atómico Z', defaultValue: '26' },
      { key: 'mass', label: 'Masa Atómica', defaultValue: '56' },
      { key: 'name', label: 'Nombre', defaultValue: 'Hierro' },
      { key: 'val', label: 'Valencias', defaultValue: '+2, +3' }
    ]
  },
  {
    type: 'bohr-atom',
    group: 'QUÍMICA',
    label: 'Modelo Atómico de Bohr',
    fields: [
      { key: 'sym', label: 'Símbolo', defaultValue: 'C' },
      { key: 'z', label: 'Z', defaultValue: '6' },
      { key: 'shells', label: 'Capas (ej. 2,8,1)', defaultValue: '2,4' }
    ]
  },
  {
    type: 'chem-reaction',
    group: 'QUÍMICA',
    label: 'Esquema de Reacción Química',
    fields: [
      { key: 'reactants', label: 'Reactivos', defaultValue: '2H2 + O2' },
      { key: 'products', label: 'Productos', defaultValue: '2H2O' },
      { key: 'label', label: 'Tipo de reacción', defaultValue: 'Síntesis' }
    ]
  },
  {
    type: 'pitagoras',
    group: 'MATEMÁTICA',
    label: 'Triángulo Rectángulo (Pitágoras)',
    fields: [
      { key: 'a', label: 'Cateto a', defaultValue: '3 cm' },
      { key: 'b', label: 'Cateto b', defaultValue: '4 cm' },
      { key: 'c', label: 'Hipotenusa c', defaultValue: 'c = ?' }
    ]
  },
  {
    type: 'trig-circle',
    group: 'MATEMÁTICA',
    label: 'Círculo Trigonométrico',
    fields: [{ key: 'deg', label: 'Ángulo (°)', defaultValue: '60' }]
  },
  {
    type: 'triangle-area',
    group: 'MATEMÁTICA',
    label: 'Triángulo Base y Altura',
    fields: [
      { key: 'b', label: 'Base', defaultValue: '10 cm' },
      { key: 'h', label: 'Altura', defaultValue: '6 cm' }
    ]
  },
  {
    type: 'cartesian-line',
    group: 'MATEMÁTICA',
    label: 'Recta en Plano Cartesiano',
    fields: [
      { key: 'm', label: 'Pendiente m', defaultValue: '2' },
      { key: 'b', label: 'Ordenada b', defaultValue: '-2' },
      { key: 'label', label: 'Etiqueta', defaultValue: 'y=2x-2' }
    ]
  },
  {
    type: 'cartesian-parabola',
    group: 'MATEMÁTICA',
    label: 'Parábola en Plano Cartesiano',
    fields: [
      { key: 'a', label: 'Coef. a (1 o -1)', defaultValue: '1' },
      { key: 'h', label: 'Vértice h', defaultValue: '1' },
      { key: 'k', label: 'Vértice k', defaultValue: '-2' },
      { key: 'label', label: 'Etiqueta', defaultValue: 'V(1,-2)' }
    ]
  },
  {
    type: 'circle-geometry',
    group: 'MATEMÁTICA',
    label: 'Circunferencia y Sector Circular',
    fields: [
      { key: 'r', label: 'Radio', defaultValue: '6 cm' },
      { key: 'angle', label: 'Ángulo (°)', defaultValue: '60' }
    ]
  },
  {
    type: 'logic-domino',
    group: 'LÓGICA',
    label: 'Secuencia de Fichas de Dominó',
    fields: [{ key: 'seq', label: 'Fichas (arriba-abajo)', defaultValue: '1-6,2-5,3-4' }]
  },
  {
    type: 'logic-clock-rot',
    group: 'LÓGICA',
    label: 'Secuencia de Rotación de Flecha',
    fields: [{ key: 'angles', label: 'Ángulos en grados', defaultValue: '0,90,180' }]
  },
  {
    type: 'punnett-square',
    group: 'BIOLOGÍA',
    label: 'Cuadro de Punnett 2×2 (Genética)',
    fields: [
      { key: 'p1', label: 'Progenitor 1 (ej. A,a)', defaultValue: 'A,a' },
      { key: 'p2', label: 'Progenitor 2 (ej. A,a)', defaultValue: 'A,a' }
    ]
  },
  {
    type: 'dna-transcription',
    group: 'BIOLOGÍA',
    label: 'Transcripción ADN → ARNm',
    fields: [
      { key: 'dna', label: 'Cadena ADN (A,C,G,T)', defaultValue: 'TACGGA' },
      { key: 'rna', label: 'ARNm (o ??????)', defaultValue: '??????' }
    ]
  },
  {
    type: 'bio-cell',
    group: 'BIOLOGÍA',
    label: 'Célula Eucariota (Organelos)',
    fields: [
      { key: 'highlight', label: 'Resaltar (mitocondria/lisosoma/ribosoma/nucleo)', defaultValue: 'mitocondria' },
      { key: 'label', label: 'Título', defaultValue: 'Célula Eucariota' }
    ]
  },
  {
    type: 'bio-division',
    group: 'BIOLOGÍA',
    label: 'Mitosis / Meiosis (2n → n)',
    fields: [
      { key: 'mode', label: 'Tipo (mitosis / meiosis)', defaultValue: 'meiosis' },
      { key: 'n2', label: 'Cromosomas 2n', defaultValue: '46' }
    ]
  },
  {
    type: 'bio-heart',
    group: 'BIOLOGÍA',
    label: 'Circulación Cardíaca (Corazón)',
    fields: [{ key: 'highlight', label: 'Foco (aorta / pulmón)', defaultValue: 'Aorta' }]
  },
  {
    type: 'bio-energy',
    group: 'BIOLOGÍA',
    label: 'Fotosíntesis / Respiración Celular',
    fields: [{ key: 'mode', label: 'Proceso (fotosintesis / respiracion)', defaultValue: 'fotosintesis' }]
  },
  {
    type: 'bio-skull',
    group: 'BIOLOGÍA',
    label: 'Osteología: Cráneo Humano (8 huesos)',
    fields: [
      {
        key: 'highlight',
        label: 'Resaltar (frontal/parietal/temporal/occipital/esfenoides/mandibula)',
        defaultValue: 'esfenoides'
      },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-spine',
    group: 'BIOLOGÍA',
    label: 'Osteología: Columna Vertebral (33 vértebras)',
    fields: [
      {
        key: 'highlight',
        label: 'Región (cervicales/toracicas/lumbares/sacro/coxis)',
        defaultValue: 'toracicas'
      },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-long-bone',
    group: 'BIOLOGÍA',
    label: 'Osteología: Anatomía de Hueso Largo',
    fields: [
      {
        key: 'highlight',
        label: 'Parte (epifisis/diafisis/metafisis/medula/periostio)',
        defaultValue: 'epifisis'
      },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-neuron',
    group: 'BIOLOGÍA',
    label: 'Anatomía: Neurona y Sinapsis',
    fields: [
      { key: 'highlight', label: 'Parte (dendritas/mielina/ranvier/axon/sinapsis)', defaultValue: 'mielina' },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-nephron',
    group: 'BIOLOGÍA',
    label: 'Anatomía: Nefrona Renal',
    fields: [
      { key: 'highlight', label: 'Parte (glomerulo/tubulo/henle/colector)', defaultValue: 'glomerulo' },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-respiratory',
    group: 'BIOLOGÍA',
    label: 'Anatomía: Sistema Respiratorio / Alvéolo',
    fields: [
      { key: 'highlight', label: 'Parte (traquea/bronquios/alveolo/diafragma)', defaultValue: 'alveolo' },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  },
  {
    type: 'bio-digestive',
    group: 'BIOLOGÍA',
    label: 'Anatomía: Sistema Digestivo y Enzimas',
    fields: [
      { key: 'highlight', label: 'Órgano (higado/estomago/pancreas/intestino)', defaultValue: 'estomago' },
      { key: 'blind', label: 'Sin spoiler (1 = oculta nombre, 0 = normal)', defaultValue: '1' }
    ]
  }
];

function parseCurrentRecipe(raw?: string): {
  readonly type: string;
  readonly values: Record<string, string>;
} {
  if (!raw || !raw.trim().toLowerCase().startsWith('svg://')) {
    const def = SVG_RECIPE_PRESETS[0];
    return {
      type: def.type,
      values: Object.fromEntries(def.fields.map(f => [f.key, f.defaultValue]))
    };
  }
  const withoutScheme = raw.trim().slice('svg://'.length);
  const [rawType, rawQuery = ''] = withoutScheme.split('?');
  const type = rawType.trim().toLowerCase();
  const preset = SVG_RECIPE_PRESETS.find(p => p.type === type) || SVG_RECIPE_PRESETS[0];
  const params = new URLSearchParams(rawQuery);
  const values: Record<string, string> = {};
  preset.fields.forEach(f => {
    values[f.key] = params.get(f.key) ?? f.defaultValue;
  });
  return { type: preset.type, values };
}

export const SvgDiagramPicker: React.FC<SvgDiagramPickerProps> = ({ value, onChange }) => {
  const initial = useMemo(() => parseCurrentRecipe(value), [value]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedType, setSelectedType] = useState<string>(initial.type);
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(initial.values);

  const activePreset = useMemo(
    () => SVG_RECIPE_PRESETS.find(p => p.type === selectedType) || SVG_RECIPE_PRESETS[0],
    [selectedType]
  );

  const builtRecipeUrl = useMemo(() => {
    const params = new URLSearchParams();
    activePreset.fields.forEach(f => {
      const val = (fieldValues[f.key] ?? f.defaultValue).trim();
      if (val) params.set(f.key, val);
    });
    return `svg://${activePreset.type}?${params.toString()}`;
  }, [activePreset, fieldValues]);

  const handleSelectType = (nextType: string) => {
    setSelectedType(nextType);
    const preset = SVG_RECIPE_PRESETS.find(p => p.type === nextType) || SVG_RECIPE_PRESETS[0];
    setFieldValues(Object.fromEntries(preset.fields.map(f => [f.key, f.defaultValue])));
  };

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-[11px] font-black transition-colors"
        >
          <Shapes className="w-3.5 h-3.5" />
          <span>Constructor Visual de Gráficos SVG (Física / Química / Mate)</span>
          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-[11px] font-bold transition-colors"
          >
            <Trash2 className="w-3 h-3" />
            Quitar gráfico
          </button>
        )}
      </div>

      {isOpen && (
        <div className="p-3 rounded-2xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-start">
            <div className="space-y-2.5">
              <div>
                <label className="text-[10px] font-black uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Tipo de Diagrama SVG
                </label>
                <select
                  value={selectedType}
                  onChange={e => handleSelectType(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                >
                  {(['FÍSICA', 'QUÍMICA', 'MATEMÁTICA', 'LÓGICA', 'BIOLOGÍA'] as const).map(group => (
                    <optgroup key={group} label={group}>
                      {SVG_RECIPE_PRESETS.filter(p => p.group === group).map(p => (
                        <option key={p.type} value={p.type}>
                          {p.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {activePreset.fields.map(field => (
                  <div key={field.key}>
                    <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block mb-0.5">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={fieldValues[field.key] ?? field.defaultValue}
                      onChange={e =>
                        setFieldValues(prev => ({ ...prev, [field.key]: e.target.value }))
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onChange(builtRecipeUrl);
                  setIsOpen(false);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                Aplicar este Gráfico SVG
              </button>
            </div>

            <div className="p-2.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center gap-1.5">
              <span className="text-[10px] font-black uppercase text-slate-500">
                Vista Previa en Vivo
              </span>
              <QuestionDiagramImage
                src={builtRecipeUrl}
                alt={`Vista previa ${activePreset.label}`}
                className="max-h-40 w-auto rounded-xl bg-white p-1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
