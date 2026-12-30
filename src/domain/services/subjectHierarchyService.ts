import { SubjectHierarchyNode } from '../../types/camps';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

/**
 * Taxonomía canónica Macro-Materia -> Ramas Hoja.
 * Permite que:
 * - Un Campamento consulte una rama puntual (ej. `mat_trigonometria`, `mat_aritmetica`).
 * - Un Examen Universitario que evalúa `mat` expanda automáticamente todas sus ramas
 *   sin duplicar preguntas en Supabase.
 */
export const DEFAULT_SUBJECT_BRANCHES: ReadonlyArray<SubjectHierarchyNode> = [
  // Matemáticas ('mat')
  { id: 'mat_basicas', name: 'Operaciones Básicas (+, −, ×, ÷)', code: 'MAT-BAS', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#FB923C', icon: 'PlusCircle', visualOrder: 5 },
  { id: 'mat_aritmetica', name: 'Aritmética', code: 'MAT-ARI', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#F59E0B', icon: 'Calculator', visualOrder: 10 },
  { id: 'mat_decimales', name: 'Decimales, Fracciones y Porcentajes', code: 'MAT-DEC', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#F97316', icon: 'Percent', visualOrder: 12 },
  { id: 'mat_unidades', name: 'Sistemas de Unidades y Conversiones', code: 'MAT-UNI', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#EAB308', icon: 'Ruler', visualOrder: 14 },
  { id: 'mat_regla_tres', name: 'Regla de Tres y Proporcionalidad', code: 'MAT-R3', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#D97706', icon: 'Scale', visualOrder: 16 },
  { id: 'mat_algebra', name: 'Álgebra', code: 'MAT-ALG', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#EA580C', icon: 'Variable', visualOrder: 20 },
  { id: 'mat_geometria', name: 'Geometría', code: 'MAT-GEO', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#D97706', icon: 'Shapes', visualOrder: 30 },
  { id: 'mat_trigonometria', name: 'Trigonometría', code: 'MAT-TRI', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#B45309', icon: 'Triangle', visualOrder: 40 },
  { id: 'mat_funciones', name: 'Funciones y Precálculo', code: 'MAT-FUN', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#CA8A04', icon: 'TrendingUp', visualOrder: 50 },
  { id: 'mat_razonamiento', name: 'Razonamiento Lógico Matemático', code: 'MAT-RAZ', parentSubjectId: 'mat', hierarchyLevel: 2, availableInCamps: true, colorHex: '#FACC15', icon: 'Cpu', visualOrder: 60 },

  // Física ('fis')
  { id: 'fis_magnitudes', name: 'Magnitudes y Vectores', code: 'FIS-MAG', parentSubjectId: 'fis', hierarchyLevel: 2, availableInCamps: true, colorHex: '#8B5CF6', icon: 'Compass', visualOrder: 10 },
  { id: 'fis_cinematica', name: 'Cinemática (MRU y MRUV)', code: 'FIS-CIN', parentSubjectId: 'fis', hierarchyLevel: 2, availableInCamps: true, colorHex: '#7C3AED', icon: 'Gauge', visualOrder: 20 },
  { id: 'fis_dinamica', name: 'Estática, Dinámica y Energía', code: 'FIS-DIN', parentSubjectId: 'fis', hierarchyLevel: 2, availableInCamps: true, colorHex: '#6D28D9', icon: 'Zap', visualOrder: 30 },
  { id: 'fis_fluidos_termo', name: 'Fluidos y Termodinámica', code: 'FIS-FLU', parentSubjectId: 'fis', hierarchyLevel: 2, availableInCamps: true, colorHex: '#5B21B6', icon: 'Flame', visualOrder: 40 },
  { id: 'fis_electricidad_optica', name: 'Electricidad y Óptica', code: 'FIS-ELE', parentSubjectId: 'fis', hierarchyLevel: 2, availableInCamps: true, colorHex: '#4C1D95', icon: 'Lightbulb', visualOrder: 50 },

  // Química ('qui')
  { id: 'qui_atomo_enlaces', name: 'Átomo, Tabla Periódica y Enlaces', code: 'QUI-ATO', parentSubjectId: 'qui', hierarchyLevel: 2, availableInCamps: true, colorHex: '#EC4899', icon: 'Atom', visualOrder: 10 },
  { id: 'qui_nomenclatura', name: 'Nomenclatura Inorgánica', code: 'QUI-NOM', parentSubjectId: 'qui', hierarchyLevel: 2, availableInCamps: true, colorHex: '#DB2777', icon: 'FlaskConical', visualOrder: 20 },
  { id: 'qui_estequiometria', name: 'Estequiometría y Soluciones', code: 'QUI-EST', parentSubjectId: 'qui', hierarchyLevel: 2, availableInCamps: true, colorHex: '#BE185D', icon: 'Scale', visualOrder: 30 },
  { id: 'qui_organica', name: 'Química Orgánica', code: 'QUI-ORG', parentSubjectId: 'qui', hierarchyLevel: 2, availableInCamps: true, colorHex: '#9D174D', icon: 'Hexagon', visualOrder: 40 },
  { id: 'qui_gases_ph', name: 'Gases Ideales, Equilibrio y pH', code: 'QUI-GAS', parentSubjectId: 'qui', hierarchyLevel: 2, availableInCamps: true, colorHex: '#831843', icon: 'Wind', visualOrder: 50 },

  // Biología ('bio')
  { id: 'bio_celular', name: 'Célula y Bioenergética', code: 'BIO-CEL', parentSubjectId: 'bio', hierarchyLevel: 2, availableInCamps: true, colorHex: '#10B981', icon: 'Microscope', visualOrder: 10 },
  { id: 'bio_genetica', name: 'Genética y Biología Molecular', code: 'BIO-GEN', parentSubjectId: 'bio', hierarchyLevel: 2, availableInCamps: true, colorHex: '#059669', icon: 'Dna', visualOrder: 20 },
  { id: 'bio_anatomia', name: 'Anatomía y Fisiología Humana', code: 'BIO-ANA', parentSubjectId: 'bio', hierarchyLevel: 2, availableInCamps: true, colorHex: '#047857', icon: 'Activity', visualOrder: 30 },
  { id: 'bio_ecologia', name: 'Ecología, Evolución y Taxonomía', code: 'BIO-ECO', parentSubjectId: 'bio', hierarchyLevel: 2, availableInCamps: true, colorHex: '#065F46', icon: 'Leaf', visualOrder: 40 },

  // Lenguaje ('leng')
  { id: 'leng_ortografia', name: 'Ortografía, Tildación y Gramática', code: 'LEN-ORT', parentSubjectId: 'leng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#3B82F6', icon: 'PenTool', visualOrder: 10 },
  { id: 'leng_comprension', name: 'Comprensión Lectora Escolar', code: 'LEN-COM', parentSubjectId: 'leng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#2563EB', icon: 'BookOpen', visualOrder: 20 },
  { id: 'leng_razonamiento_verbal', name: 'Razonamiento Verbal y Conectores', code: 'LEN-RAZ', parentSubjectId: 'leng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#1D4ED8', icon: 'MessageSquare', visualOrder: 30 },

  // Idiomas: Inglés ('eng')
  { id: 'eng_a1', name: 'Inglés A1 — Desde Cero', code: 'ENG-A1', parentSubjectId: 'eng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#0284C7', icon: 'Volume2', visualOrder: 10 },
  { id: 'eng_a2', name: 'Inglés A2 — Conversación y Tiempos', code: 'ENG-A2', parentSubjectId: 'eng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#0369A1', icon: 'MessageCircle', visualOrder: 20 },
  { id: 'eng_b1', name: 'Inglés B1 — Modales y Lectura', code: 'ENG-B1', parentSubjectId: 'eng', hierarchyLevel: 2, availableInCamps: true, colorHex: '#075985', icon: 'BookOpen', visualOrder: 30 },

  // Idiomas: Hebreo ('heb')
  { id: 'heb_alefbet', name: 'Hebreo: Alef-Bet y Letras Sofit', code: 'HEB-ALF', parentSubjectId: 'heb', hierarchyLevel: 2, availableInCamps: true, colorHex: '#4F46E5', icon: 'Sparkles', visualOrder: 10 },
  { id: 'heb_niqqud', name: 'Hebreo: Niqqud y Lectura', code: 'HEB-NIQ', parentSubjectId: 'heb', hierarchyLevel: 2, availableInCamps: true, colorHex: '#4338CA', icon: 'BookOpen', visualOrder: 20 },
  { id: 'heb_vocab', name: 'Hebreo: Vocabulario Bíblico y Moderno', code: 'HEB-VOC', parentSubjectId: 'heb', hierarchyLevel: 2, availableInCamps: true, colorHex: '#3730A3', icon: 'Volume2', visualOrder: 30 },
  { id: 'heb_parasha', name: 'Hebreo Bíblico y Daat Mikrá', code: 'HEB-PAR', parentSubjectId: 'heb', hierarchyLevel: 2, availableInCamps: true, colorHex: '#312E81', icon: 'BookOpen', visualOrder: 40 },

  // Parashá ('parasha')
  { id: 'parasha_bereshit', name: 'Parashá: Bereshit (Génesis)', code: 'PAR-BER', parentSubjectId: 'parasha', hierarchyLevel: 2, availableInCamps: true, colorHex: '#D97706', icon: 'BookOpen', visualOrder: 10 },
  { id: 'parasha_shemot', name: 'Parashá: Shemot (Éxodo)', code: 'PAR-SHE', parentSubjectId: 'parasha', hierarchyLevel: 2, availableInCamps: true, colorHex: '#B45309', icon: 'BookOpen', visualOrder: 20 },
  { id: 'parasha_vayikra', name: 'Parashá: Vayikrá (Levítico)', code: 'PAR-VAY', parentSubjectId: 'parasha', hierarchyLevel: 2, availableInCamps: true, colorHex: '#92400E', icon: 'BookOpen', visualOrder: 30 },
  { id: 'parasha_bamidbar', name: 'Parashá: Bamidbar (Números)', code: 'PAR-BAM', parentSubjectId: 'parasha', hierarchyLevel: 2, availableInCamps: true, colorHex: '#78350F', icon: 'BookOpen', visualOrder: 40 },
  { id: 'parasha_devarim', name: 'Parashá: Devarim (Deuteronomio)', code: 'PAR-DEV', parentSubjectId: 'parasha', hierarchyLevel: 2, availableInCamps: true, colorHex: '#A16207', icon: 'BookOpen', visualOrder: 50 }
];

let cachedHierarchyNodes: ReadonlyArray<SubjectHierarchyNode> = [...DEFAULT_SUBJECT_BRANCHES];

export class SubjectHierarchyService {
  /**
   * Hidrata nodos jerárquicos desde `public.materias` en Supabase (con degradación segura
   * si aún no se ejecutó 09_FASE2_ARBOL_MATERIAS_CAMPAMENTOS_Y_MODULOS.sql).
   */
  public static async hydrateFromSupabase(): Promise<ReadonlyArray<SubjectHierarchyNode>> {
    if (!supabaseWrapper.hasActiveConnection()) return cachedHierarchyNodes;
    const client = supabaseWrapper.getClient();
    if (!client) return cachedHierarchyNodes;

    try {
      const { data, error } = await client
        .from('materias')
        .select('id, nombre, codigo, materia_padre_id, nivel_jerarquia, disponible_campamentos, color_hex, icono, orden_visual')
        .eq('activo', true)
        .not('materia_padre_id', 'is', null)
        .order('orden_visual', { ascending: true });

      if (error || !Array.isArray(data) || data.length === 0) {
        return cachedHierarchyNodes;
      }

      const dbNodes: SubjectHierarchyNode[] = data.map(row => ({
        id: String(row.id),
        name: String(row.nombre || row.id),
        code: String(row.codigo || row.id).toUpperCase(),
        parentSubjectId: row.materia_padre_id ? String(row.materia_padre_id) : null,
        hierarchyLevel: Number(row.nivel_jerarquia) === 2 ? 2 : 1,
        availableInCamps: row.disponible_campamentos !== false,
        colorHex: String(row.color_hex || '#3B82F6'),
        icon: String(row.icono || 'BookOpen'),
        visualOrder: Number(row.orden_visual) || 10
      }));

      // Unir con catálogo por defecto para no perder ramas locales
      const mergedMap = new Map<string, SubjectHierarchyNode>();
      for (const n of DEFAULT_SUBJECT_BRANCHES) mergedMap.set(n.id, n);
      for (const n of dbNodes) mergedMap.set(n.id, n);
      cachedHierarchyNodes = Array.from(mergedMap.values()).sort(
        (a, b) => a.visualOrder - b.visualOrder
      );
      return cachedHierarchyNodes;
    } catch {
      return cachedHierarchyNodes;
    }
  }

  public static getAllBranches(): ReadonlyArray<SubjectHierarchyNode> {
    return cachedHierarchyNodes;
  }

  public static getChildBranches(parentSubjectId: string): ReadonlyArray<SubjectHierarchyNode> {
    return cachedHierarchyNodes.filter(n => n.parentSubjectId === parentSubjectId);
  }

  public static getParentSubjectId(subjectId: string): string | null {
    const found = cachedHierarchyNodes.find(n => n.id === subjectId);
    return found?.parentSubjectId ?? null;
  }

  /**
   * Expande una macro-materia (ej. 'mat') a [macro, ...ramasHijas].
   * Si el ID ya es una rama hoja (ej. 'mat_trigonometria'), devuelve solo [subjectId].
   */
  public static expandSubjectIds(subjectId: string): ReadonlyArray<string> {
    const clean = (subjectId || '').trim();
    if (!clean) return [];
    const children = this.getChildBranches(clean).map(c => c.id);
    if (children.length === 0) return [clean];
    return [clean, ...children];
  }

  /**
   * Expande una lista de materias eliminando duplicados.
   */
  public static expandManySubjectIds(subjectIds: ReadonlyArray<string>): ReadonlyArray<string> {
    const result = new Set<string>();
    for (const id of subjectIds) {
      for (const expanded of this.expandSubjectIds(id)) {
        result.add(expanded);
      }
    }
    return Array.from(result);
  }
}
