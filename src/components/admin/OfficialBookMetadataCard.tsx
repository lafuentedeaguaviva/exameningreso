import React from 'react';
import { BookMarked, Eye, FolderArchive, ShieldCheck } from 'lucide-react';
import { OfficialBookMetadata, OfficialDocumentKind } from '../../types/ingestionPedagogy';

interface OfficialBookMetadataCardProps {
  readonly value: OfficialBookMetadata;
  readonly onChange: (next: OfficialBookMetadata) => void;
}

const DOCUMENT_KIND_OPTIONS: ReadonlyArray<{ value: OfficialDocumentKind; label: string }> = [
  { value: 'TEXTO_GUIA_OFICIAL', label: 'Texto Guía Oficial' },
  { value: 'LIBRO_BASE', label: 'Libro Base / Bibliografía' },
  { value: 'NORMA_LEGAL', label: 'Norma Legal / Ley / Reglamento' },
  { value: 'COMPENDIO_EXAMENES', label: 'Compendio Oficial de Exámenes' }
];

export const OfficialBookMetadataCard: React.FC<OfficialBookMetadataCardProps> = ({
  value,
  onChange
}) => {
  return (
    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <BookMarked className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700 dark:text-cyan-400 block">
              Capa 4 • Tabla libros_bibliografia_oficial
            </span>
            <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
              ¿El libro o documento cargado es Material Oficial?
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onChange({ ...value, isOfficial: true })}
            className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${
              value.isOfficial
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            Sí, es Oficial
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...value,
                isOfficial: false,
                showAsOfficialMaterialButton: false
              })
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              !value.isOfficial
                ? 'bg-slate-800 text-white dark:bg-slate-700 border-slate-600 shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            No (Solo carpeta interna)
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Nombre del Libro / Documento / Fuente *
            </label>
            <input
              type="text"
              value={value.title}
              onChange={e => onChange({ ...value, title: e.target.value })}
              placeholder="ej. Compendio Oficial de Admisión ESFM / Texto Guía Prefacultativo"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Año / Edición *
            </label>
            <input
              type="text"
              value={value.editionYear}
              onChange={e => onChange({ ...value, editionYear: e.target.value })}
              placeholder="ej. 2025 / 3ra Ed."
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Autor / Editorial / Institución *
            </label>
            <input
              type="text"
              value={value.authorOrEditorial}
              onChange={e => onChange({ ...value, authorOrEditorial: e.target.value })}
              placeholder="ej. Ministerio de Educación / FMENT UMSA"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
            />
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Tipo de Documento
            </label>
            <select
              value={value.documentType}
              onChange={e =>
                onChange({ ...value, documentType: e.target.value as OfficialDocumentKind })
              }
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-semibold"
            >
              {DOCUMENT_KIND_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <div className="w-full px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 leading-snug">
              ⚖️ Cita automática: <strong>Nombre + Autor + Pág.</strong> se asignará a todas las preguntas del lote.
            </div>
          </div>
        </div>
      </div>

      {value.isOfficial ? (
        <div className="space-y-3">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
              Enlace PDF Oficial (Opcional)
            </label>
            <input
              type="url"
              value={value.pdfUrl || ''}
              onChange={e => onChange({ ...value, pdfUrl: e.target.value })}
              placeholder="https://... (si está publicado)"
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white"
            />
          </div>

          <div
            className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
              value.showAsOfficialMaterialButton
                ? 'bg-emerald-500/10 border-emerald-500/30'
                : 'bg-amber-500/10 border-amber-500/30'
            }`}
          >
            <div className="flex items-start gap-2.5 text-xs">
              {value.showAsOfficialMaterialButton ? (
                <Eye className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <FolderArchive className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              )}
              <div>
                <strong className="text-slate-900 dark:text-white block">
                  ¿Mostrar este libro en el nuevo botón "Material Oficial" del estudiante?
                </strong>
                <span className="text-[11px] text-slate-600 dark:text-slate-300">
                  {value.showAsOfficialMaterialButton
                    ? 'Visible: El postulante verá el botón "Material Oficial" con este libro, sus lecturas base y citas bibliográficas.'
                    : `Privado: Se registra como referencia interna y se guarda únicamente en la carpeta "${value.backupFolderPath}".`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onChange({
                  ...value,
                  showAsOfficialMaterialButton: !value.showAsOfficialMaterialButton
                })
              }
              className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 transition-all ${
                value.showAsOfficialMaterialButton
                  ? 'bg-emerald-500 text-slate-950 shadow-xs'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              {value.showAsOfficialMaterialButton
                ? '✓ Mostrar como Material Oficial'
                : 'Solo guardar en carpeta'}
            </button>
          </div>
        </div>
      ) : (
        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
          <FolderArchive className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <strong className="text-slate-800 dark:text-slate-200 block">
              Resguardo exclusivo en carpeta del lote (sin botón público de Material Oficial)
            </strong>
            <p className="text-[11px]">
              Este archivo no se registrará en <code className="font-mono">libros_bibliografia_oficial</code> ni aparecerá al estudiante como Material Oficial; se archivará junto con los scripts SQL en <code className="font-mono">{value.backupFolderPath}</code>.
            </p>
          </div>
        </div>
      )}

      {value.isOfficial && (
        <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
          <span>
            ID Bibliográfico: <code className="font-mono text-cyan-700 dark:text-cyan-300">{value.bookId}</code> — Se vinculará automáticamente a todas las <strong>lecturas_base</strong> y preguntas del lote.
          </span>
        </div>
      )}
    </div>
  );
};
