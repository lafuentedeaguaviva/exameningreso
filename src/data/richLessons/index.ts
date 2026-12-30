import type { RichCampLessonContent } from '../../types/richLesson';
import { CAMP_BIOLOGIA_LESSONS } from './campBiologia';
import { CAMP_FISICA_LESSONS } from './campFisica';
import { CAMP_HEBREO_LESSONS } from './campHebreo';
import { CAMP_INGLES_LESSONS } from './campIngles';
import { CAMP_LENGUAJE_LESSONS } from './campLenguaje';
import { CAMP_MAT_ALGEBRA_LESSONS } from './campMatAlgebra';
import { CAMP_MAT_EXPANSION_LESSONS } from './campMatExpansion';
import { CAMP_MAT_ARITMETICA_LESSONS } from './campMatAritmetica';
import { CAMP_MAT_DECIMALES_LESSONS } from './campMatDecimales';
import { CAMP_MAT_ECUACIONES_LESSONS } from './campMatEcuaciones';
import { CAMP_MAT_ESTADISTICA_LESSONS } from './campMatEstadistica';
import { CAMP_MAT_FACTORIZACION_LESSONS } from './campMatFactorizacion';
import { CAMP_MAT_FINANZAS_LESSONS } from './campMatFinanzas';
import { CAMP_MAT_FRACCIONES_LESSONS } from './campMatFracciones';
import { CAMP_MAT_FUNCIONES_LOG_LESSONS } from './campMatFuncionesLog';
import { CAMP_MAT_GEO_ESPACIO_LESSONS } from './campMatGeoEspacio';
import { CAMP_MAT_GEOMETRIA_LESSONS } from './campMatGeometria';
import { CAMP_MAT_MULT_DIV_LESSONS } from './campMatMultDiv';
import { CAMP_MAT_PORCENTAJES_LESSONS } from './campMatPorcentajes';
import { CAMP_MAT_REGLA_TRES_LESSONS } from './campMatReglaTres';
import { CAMP_MAT_SISTEMAS_LESSONS } from './campMatSistemas';
import { CAMP_MAT_TRIG_2_LESSONS } from './campMatTrig2';
import { CAMP_MAT_TRIGONOMETRIA_LESSONS } from './campMatTrigonometria';
import { CAMP_MAT_UNIDADES_LESSONS } from './campMatUnidades';
import { CAMP_QUIMICA_LESSONS } from './campQuimica';
import { CAMP_QUIMICA_EXPANSION_LESSONS } from './campQuimicaExpansion';
import { CAMP_PARASHA_LESSONS } from './campParasha';

export const GENERATED_RICH_MATH_LESSONS: Record<string, RichCampLessonContent> = {
  ...CAMP_MAT_ALGEBRA_LESSONS,
  ...CAMP_MAT_EXPANSION_LESSONS,
  ...CAMP_MAT_ARITMETICA_LESSONS,
  ...CAMP_MAT_DECIMALES_LESSONS,
  ...CAMP_MAT_ECUACIONES_LESSONS,
  ...CAMP_MAT_ESTADISTICA_LESSONS,
  ...CAMP_MAT_FACTORIZACION_LESSONS,
  ...CAMP_MAT_FINANZAS_LESSONS,
  ...CAMP_MAT_FRACCIONES_LESSONS,
  ...CAMP_MAT_FUNCIONES_LOG_LESSONS,
  ...CAMP_MAT_GEO_ESPACIO_LESSONS,
  ...CAMP_MAT_GEOMETRIA_LESSONS,
  ...CAMP_MAT_MULT_DIV_LESSONS,
  ...CAMP_MAT_PORCENTAJES_LESSONS,
  ...CAMP_MAT_REGLA_TRES_LESSONS,
  ...CAMP_MAT_SISTEMAS_LESSONS,
  ...CAMP_MAT_TRIG_2_LESSONS,
  ...CAMP_MAT_TRIGONOMETRIA_LESSONS,
  ...CAMP_MAT_UNIDADES_LESSONS,
  ...CAMP_FISICA_LESSONS,
  ...CAMP_QUIMICA_LESSONS,
  ...CAMP_QUIMICA_EXPANSION_LESSONS,
  ...CAMP_BIOLOGIA_LESSONS,
  ...CAMP_LENGUAJE_LESSONS,
  ...CAMP_INGLES_LESSONS,
  ...CAMP_HEBREO_LESSONS,
  ...CAMP_PARASHA_LESSONS
};
