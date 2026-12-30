import type { RichCampLessonContent } from '../types/richLesson';
import { CAMP_MAT_BASICO_HANDCRAFTED_LESSONS } from './richLessons/campMatBasicoHandcrafted';

export type { RichCampLessonContent };

type LessonModuleLoader = () => Promise<Record<string, RichCampLessonContent>>;

const MODULE_LOADERS: ReadonlyArray<{
  readonly id: string;
  readonly prefixes: ReadonlyArray<string>;
  readonly load: LessonModuleLoader;
}> = [
  {
    id: 'campMatBasicoHandcrafted',
    prefixes: ['tema-mat-bas-'],
    load: () =>
      import('./richLessons/campMatBasicoHandcrafted').then(
        m => m.CAMP_MAT_BASICO_HANDCRAFTED_LESSONS
      )
  },
  {
    id: 'campMatAlgebra',
    prefixes: ['tema-mat-alg-'],
    load: () => import('./richLessons/campMatAlgebra').then(m => m.CAMP_MAT_ALGEBRA_LESSONS)
  },
  {
    id: 'campMatAritmetica',
    prefixes: ['tema-mat-ari-'],
    load: () => import('./richLessons/campMatAritmetica').then(m => m.CAMP_MAT_ARITMETICA_LESSONS)
  },
  {
    id: 'campMatDecimales',
    prefixes: ['tema-mat-dec-'],
    load: () => import('./richLessons/campMatDecimales').then(m => m.CAMP_MAT_DECIMALES_LESSONS)
  },
  {
    id: 'campMatEcuaciones',
    prefixes: ['tema-mat-ecu'],
    load: () => import('./richLessons/campMatEcuaciones').then(m => m.CAMP_MAT_ECUACIONES_LESSONS)
  },
  {
    id: 'campMatEstadistica',
    prefixes: ['tema-mat-est-'],
    load: () =>
      import('./richLessons/campMatEstadistica').then(m => m.CAMP_MAT_ESTADISTICA_LESSONS)
  },
  {
    id: 'campMatFactorizacion',
    prefixes: ['tema-mat-fac-'],
    load: () =>
      import('./richLessons/campMatFactorizacion').then(m => m.CAMP_MAT_FACTORIZACION_LESSONS)
  },
  {
    id: 'campMatFinanzas',
    prefixes: ['tema-mat-fin-'],
    load: () => import('./richLessons/campMatFinanzas').then(m => m.CAMP_MAT_FINANZAS_LESSONS)
  },
  {
    id: 'campMatFracciones',
    prefixes: ['tema-mat-frac-'],
    load: () => import('./richLessons/campMatFracciones').then(m => m.CAMP_MAT_FRACCIONES_LESSONS)
  },
  {
    id: 'campMatFuncionesLog',
    prefixes: ['tema-mat-fun-', 'tema-mat-log-'],
    load: () =>
      import('./richLessons/campMatFuncionesLog').then(m => m.CAMP_MAT_FUNCIONES_LOG_LESSONS)
  },
  {
    id: 'campMatGeoEspacio',
    prefixes: ['tema-mat-geo3d-', 'tema-mat-esp-'],
    load: () =>
      import('./richLessons/campMatGeoEspacio').then(m => m.CAMP_MAT_GEO_ESPACIO_LESSONS)
  },
  {
    id: 'campMatGeometria',
    prefixes: ['tema-mat-geo-', 'tema-mat-pitagoras'],
    load: () => import('./richLessons/campMatGeometria').then(m => m.CAMP_MAT_GEOMETRIA_LESSONS)
  },
  {
    id: 'campMatMultDiv',
    prefixes: ['tema-mat-mult-', 'tema-mat-div-'],
    load: () => import('./richLessons/campMatMultDiv').then(m => m.CAMP_MAT_MULT_DIV_LESSONS)
  },
  {
    id: 'campMatPorcentajes',
    prefixes: ['tema-mat-por-'],
    load: () =>
      import('./richLessons/campMatPorcentajes').then(m => m.CAMP_MAT_PORCENTAJES_LESSONS)
  },
  {
    id: 'campMatReglaTres',
    prefixes: ['tema-mat-r3-', 'tema-mat-prop-'],
    load: () => import('./richLessons/campMatReglaTres').then(m => m.CAMP_MAT_REGLA_TRES_LESSONS)
  },
  {
    id: 'campMatSistemas',
    prefixes: ['tema-mat-sis-'],
    load: () => import('./richLessons/campMatSistemas').then(m => m.CAMP_MAT_SISTEMAS_LESSONS)
  },
  {
    id: 'campMatTrig2',
    prefixes: ['tema-mat-trig2-'],
    load: () => import('./richLessons/campMatTrig2').then(m => m.CAMP_MAT_TRIG_2_LESSONS)
  },
  {
    id: 'campMatTrigonometria',
    prefixes: ['tema-mat-trig'],
    load: () =>
      import('./richLessons/campMatTrigonometria').then(m => m.CAMP_MAT_TRIGONOMETRIA_LESSONS)
  },
  {
    id: 'campMatUnidades',
    prefixes: ['tema-mat-uni-'],
    load: () => import('./richLessons/campMatUnidades').then(m => m.CAMP_MAT_UNIDADES_LESSONS)
  },
  {
    id: 'campMatExpansion',
    prefixes: ['tema-mat-'],
    load: () => import('./richLessons/campMatExpansion').then(m => m.CAMP_MAT_EXPANSION_LESSONS)
  },
  {
    id: 'campFisica',
    prefixes: ['tema-niv-fis-', 'tema-fis-'],
    load: () => import('./richLessons/campFisica').then(m => m.CAMP_FISICA_LESSONS)
  },
  {
    id: 'campQuimica',
    prefixes: ['tema-niv-qui-', 'tema-qui-'],
    load: () => import('./richLessons/campQuimica').then(m => m.CAMP_QUIMICA_LESSONS)
  },
  {
    id: 'campQuimicaExpansion',
    prefixes: ['tema-niv-qui-', 'tema-qui-'],
    load: () =>
      import('./richLessons/campQuimicaExpansion').then(m => m.CAMP_QUIMICA_EXPANSION_LESSONS)
  },
  {
    id: 'campBiologia',
    prefixes: ['tema-niv-bio-', 'tema-bio-'],
    load: () => import('./richLessons/campBiologia').then(m => m.CAMP_BIOLOGIA_LESSONS)
  },
  {
    id: 'campLenguaje',
    prefixes: ['tema-niv-len-', 'tema-len-'],
    load: () => import('./richLessons/campLenguaje').then(m => m.CAMP_LENGUAJE_LESSONS)
  },
  {
    id: 'campIngles',
    prefixes: ['tema-niv-ing-', 'tema-ing-'],
    load: () => import('./richLessons/campIngles').then(m => m.CAMP_INGLES_LESSONS)
  },
  {
    id: 'campHebreo',
    prefixes: ['tema-niv-heb-', 'tema-heb-'],
    load: () => import('./richLessons/campHebreo').then(m => m.CAMP_HEBREO_LESSONS)
  },
  {
    id: 'campParasha',
    prefixes: ['tema-parasha-', 'parasha-'],
    load: () => import('./richLessons/campParasha').then(m => m.CAMP_PARASHA_LESSONS)
  }
];

const lessonCache = new Map<string, RichCampLessonContent>(
  Object.entries(CAMP_MAT_BASICO_HANDCRAFTED_LESSONS)
);
const loadedModules = new Set<string>(['campMatBasicoHandcrafted']);

/**
 * Carga bajo demanda una lección rica por `topicId` mediante `import()` dinámico,
 * evitando empaquetar las 27 colecciones en el bundle inicial de Campamentos.
 */
export async function loadRichCampLesson(
  topicId: string
): Promise<RichCampLessonContent | undefined> {
  if (!topicId) return undefined;
  const cached = lessonCache.get(topicId);
  if (cached) return cached;

  const prioritized = MODULE_LOADERS.filter(m =>
    m.prefixes.some(prefix => topicId.startsWith(prefix))
  );
  const remaining = MODULE_LOADERS.filter(m => !prioritized.includes(m));

  for (const mod of [...prioritized, ...remaining]) {
    if (loadedModules.has(mod.id)) continue;
    const records = await mod.load();
    loadedModules.add(mod.id);
    for (const [k, v] of Object.entries(records)) {
      lessonCache.set(k, v);
    }
    const match = lessonCache.get(topicId);
    if (match) return match;
  }

  return undefined;
}
