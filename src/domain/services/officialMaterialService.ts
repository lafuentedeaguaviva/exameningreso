import {
  OfficialMaterialBookRecord,
  OfficialMaterialReadingRecord
} from '../../types/ingestionPedagogy';
import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';

export interface OfficialMaterialBundle {
  readonly books: ReadonlyArray<OfficialMaterialBookRecord>;
  readonly readings: ReadonlyArray<OfficialMaterialReadingRecord>;
  readonly source: 'SUPABASE' | 'EMPTY';
}

export class OfficialMaterialService {
  /**
   * Consulta en vivo desde Supabase los libros marcados como Oficiales y visibles
   * como "Material Oficial", junto con las Lecturas Base relacionadas.
   */
  public static async fetchForInstitutionOrSubjects(params: {
    institutionId?: string;
    subjectIds?: ReadonlyArray<string>;
  }): Promise<OfficialMaterialBundle> {
    const client = supabaseWrapper.getClient();
    if (!client || !supabaseWrapper.hasActiveConnection()) {
      return { books: [], readings: [], source: 'EMPTY' };
    }

    try {
      const [booksResp, readingsResp] = await Promise.all([
        client
          .from('libros_bibliografia_oficial')
          .select('*')
          .eq('activo', true)
          .order('fecha_creacion', { ascending: false }),
        client
          .from('lecturas_base')
          .select('*')
          .eq('activo', true)
          .order('fecha_creacion', { ascending: false })
          .limit(120)
      ]);

      const rawBooks = (booksResp.data || []) as OfficialMaterialBookRecord[];
      const rawReadings = (readingsResp.data || []) as OfficialMaterialReadingRecord[];

      const instSlug = (params.institutionId || '').toLowerCase();
      const subjectSet = new Set((params.subjectIds || []).map(s => s.toLowerCase()));

      // Mostrar solo libros marcados como oficiales y visibles como Material Oficial
      // (compatibilidad hacia atrás: si la columna nueva no existe aún, usa activo=true)
      const visibleBooks = rawBooks.filter(book => {
        const isOfficial = book.es_oficial !== false;
        const isVisibleButton =
          book.mostrar_como_material_oficial === undefined
            ? true
            : Boolean(book.mostrar_como_material_oficial);

        if (!isOfficial || !isVisibleButton) return false;

        if (!instSlug && subjectSet.size === 0) return true;
        const bookInst = (book.institucion_id || '').toLowerCase();
        const bookMat = (book.materia_id || '').toLowerCase();

        const instMatches =
          !bookInst ||
          bookInst === instSlug ||
          instSlug.startsWith(bookInst) ||
          bookInst.startsWith(instSlug);
        const subjectMatches = bookMat !== '' && subjectSet.has(bookMat);

        return instMatches || subjectMatches;
      });

      const visibleBookIds = new Set(visibleBooks.map(b => b.id));

      const filteredReadings = rawReadings.filter(reading => {
        if (reading.libro_id && visibleBookIds.has(reading.libro_id)) return true;
        const rInst = (reading.institucion_id || '').toLowerCase();
        const rMat = (reading.materia_id || '').toLowerCase();
        if (subjectSet.size > 0 && subjectSet.has(rMat)) return true;
        if (instSlug && rInst && (rInst === instSlug || instSlug.startsWith(rInst))) return true;
        return visibleBooks.length === 0 && subjectSet.size === 0;
      });

      return {
        books: visibleBooks,
        readings: filteredReadings,
        source: 'SUPABASE'
      };
    } catch (err) {
      console.warn('Error cargando Material Oficial desde Supabase:', err);
      return { books: [], readings: [], source: 'EMPTY' };
    }
  }
}
