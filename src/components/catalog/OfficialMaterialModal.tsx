import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  ExternalLink,
  FileText,
  Loader2,
  X
} from 'lucide-react';
import {
  OfficialMaterialBookRecord,
  OfficialMaterialReadingRecord
} from '../../types/ingestionPedagogy';
import { OfficialMaterialService } from '../../domain/services/officialMaterialService';
import { ReadingMarkdownContent } from '../exam/ReadingPassageBox';

interface OfficialMaterialModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly institutionId: string;
  readonly institutionName: string;
  readonly subjectIds: ReadonlyArray<string>;
}

const DOC_TYPE_LABELS: Record<string, string> = {
  TEXTO_GUIA_OFICIAL: 'Texto Guía Oficial',
  LIBRO_BASE: 'Libro Base',
  NORMA_LEGAL: 'Norma Legal',
  COMPENDIO_EXAMENES: 'Compendio Oficial'
};

export const OfficialMaterialModal: React.FC<OfficialMaterialModalProps> = ({
  isOpen,
  onClose,
  institutionId,
  institutionName,
  subjectIds
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [books, setBooks] = useState<ReadonlyArray<OfficialMaterialBookRecord>>([]);
  const [readings, setReadings] = useState<ReadonlyArray<OfficialMaterialReadingRecord>>([]);
  const [expandedReadingId, setExpandedReadingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'LIBROS' | 'LECTURAS'>('LIBROS');

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setLoading(true);

    OfficialMaterialService.fetchForInstitutionOrSubjects({
      institutionId,
      subjectIds
    })
      .then(bundle => {
        if (!active) return;
        setBooks(bundle.books);
        setReadings(bundle.readings);
        if (bundle.books.length === 0 && bundle.readings.length > 0) {
          setActiveTab('LECTURAS');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen, institutionId, subjectIds]);

  if (!isOpen) return null;

  const bookMap = new Map<string, OfficialMaterialBookRecord>();
  books.forEach(b => bookMap.set(b.id, b));

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-4xl max-h-[88vh] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        {/* Cabecera */}
        <header className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-400 text-slate-950 flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block">
                Bibliografía Verificada • {institutionName}
              </span>
              <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                Material Oficial y Lecturas Base
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0"
            aria-label="Cerrar Material Oficial"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Tabs */}
        <div className="px-4 sm:px-5 pt-3 flex items-center gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setActiveTab('LIBROS')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'LIBROS'
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" />
            <span>Libros Oficiales ({books.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('LECTURAS')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all ${
              activeTab === 'LECTURAS'
                ? 'bg-cyan-500 text-slate-950 shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lecturas Base con Cita ({readings.length})</span>
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-3">
          {loading ? (
            <div className="py-12 text-center space-y-2 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin mx-auto text-cyan-500" />
              <p className="text-xs font-semibold">Cargando bibliografía oficial desde Supabase...</p>
            </div>
          ) : activeTab === 'LIBROS' ? (
            books.length === 0 ? (
              <div className="py-10 px-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-1.5">
                <BookMarked className="w-7 h-7 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  Aún no hay libros públicos en Material Oficial para esta institución
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Cuando el administrador cargue un libro oficial y active la opción "Mostrar como Material Oficial", aparecerá aquí automáticamente.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {books.map(book => (
                  <div
                    key={book.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2.5 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <span className="inline-block px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 text-[10px] font-black uppercase">
                        {DOC_TYPE_LABELS[book.tipo_documento] || book.tipo_documento}
                      </span>
                      <h3 className="text-sm font-black text-slate-900 dark:text-white leading-snug">
                        {book.titulo_libro}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <strong>Autor / Editorial:</strong> {book.autor_o_editorial || 'Oficial'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <strong>Año / Edición:</strong> {book.edicion_anio || 'Gestión vigente'}
                      </p>
                    </div>

                    {book.pdf_url && (
                      <a
                        href={book.pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Abrir Documento Oficial</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )
          ) : readings.length === 0 ? (
            <div className="py-10 px-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-1.5">
              <FileText className="w-7 h-7 text-slate-400 mx-auto" />
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                No hay lecturas base cargadas todavía para estas materias
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {readings.map(reading => {
                const linkedBook = reading.libro_id ? bookMap.get(reading.libro_id) : undefined;
                const isExpanded = expandedReadingId === reading.id;
                const refText = linkedBook
                  ? `${linkedBook.titulo_libro} — ${linkedBook.autor_o_editorial || 'Oficial'} (${linkedBook.edicion_anio || 'Vigente'})`
                  : reading.autor_o_fuente || 'Fuente Académica Oficial';

                return (
                  <article
                    key={reading.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="space-y-1">
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">
                          {reading.titulo}
                        </h3>
                        <div className="flex items-center gap-2 flex-wrap text-[11px]">
                          <span className="px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 font-bold">
                            📖 Referencia Oficial: {refText}
                          </span>
                          {reading.pagina_referencia && (
                            <span className="px-2 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 font-bold">
                              Pág. {reading.pagina_referencia}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedReadingId(isExpanded ? null : reading.id)}
                        className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-cyan-700 dark:text-cyan-300 shrink-0"
                      >
                        {isExpanded ? 'Contraer lectura' : 'Leer contenido completo'}
                      </button>
                    </div>

                    <div
                      className={`text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 ${
                        isExpanded ? '' : 'max-h-28 overflow-hidden'
                      }`}
                    >
                      <ReadingMarkdownContent content={reading.contenido_markdown} />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
