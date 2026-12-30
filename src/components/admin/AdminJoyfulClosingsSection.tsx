import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CloudUpload,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';
import {
  JoyfulBiblicalClosing,
  JoyfulBiblicalClosingService
} from '../../domain/services/joyfulBiblicalClosingService';
import { ADMIN_TOKENS } from './adminTokens';

interface AdminJoyfulClosingsSectionProps {
  readonly isCloudConnected: boolean;
  readonly onNotify: (message: string, type: 'success' | 'error') => void;
}

type ClosingFilter = 'ALL' | 'ACTIVE' | 'INACTIVE' | 'YESHUA';

interface DraftClosing {
  readonly id: string;
  readonly quote: string;
  readonly verseRef: string;
  readonly hebrewCheer: string;
  readonly mentionsYeshua: boolean;
  readonly isActive: boolean;
}

const EMPTY_DRAFT: DraftClosing = {
  id: '',
  quote: '',
  verseRef: '',
  hebrewCheer: 'חֲזַק וֶאֱמָץ · ¡Jazak Ve\'ematz!',
  mentionsYeshua: false,
  isActive: true
};

export const AdminJoyfulClosingsSection: React.FC<AdminJoyfulClosingsSectionProps> = ({
  isCloudConnected,
  onNotify
}) => {
  const [items, setItems] = useState<ReadonlyArray<JoyfulBiblicalClosing>>(() =>
    JoyfulBiblicalClosingService.getAllClosings()
  );
  const [source, setSource] = useState<'SUPABASE' | 'LOCAL'>('LOCAL');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<ClosingFilter>('ALL');
  const [editingDraft, setEditingDraft] = useState<DraftClosing | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadClosings = useCallback(async (force: boolean = true) => {
    setLoading(true);
    setWarning(null);
    const result = await JoyfulBiblicalClosingService.syncFromCloud(force);
    setItems(result.items);
    setSource(result.source);
    if (result.warning) {
      setWarning(result.warning);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadClosings(true);
  }, [loadClosings]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(item => {
      const isActive = item.isActive !== false;
      if (filter === 'ACTIVE' && !isActive) return false;
      if (filter === 'INACTIVE' && isActive) return false;
      if (filter === 'YESHUA' && !item.mentionsYeshua) return false;
      if (!q) return true;
      return (
        item.quote.toLowerCase().includes(q) ||
        item.verseRef.toLowerCase().includes(q) ||
        item.hebrewCheer.toLowerCase().includes(q)
      );
    });
  }, [items, search, filter]);

  const activeCount = useMemo(
    () => items.filter(item => item.isActive !== false).length,
    [items]
  );

  const handleOpenNew = () => {
    setEditingDraft({
      ...EMPTY_DRAFT,
      id: `jbc-${Date.now().toString(36)}`
    });
  };

  const handleOpenEdit = (item: JoyfulBiblicalClosing) => {
    setEditingDraft({
      id: item.id,
      quote: item.quote,
      verseRef: item.verseRef,
      hebrewCheer: item.hebrewCheer,
      mentionsYeshua: item.mentionsYeshua,
      isActive: item.isActive !== false
    });
  };

  const handleSave = async () => {
    if (!editingDraft) return;
    setSaving(true);
    const res = await JoyfulBiblicalClosingService.saveClosing(editingDraft);
    setSaving(false);
    if (!res.ok) {
      onNotify(res.message, 'error');
      return;
    }
    setItems(JoyfulBiblicalClosingService.getAllClosings());
    if (res.syncedToCloud) {
      setSource('SUPABASE');
    }
    setEditingDraft(null);
    onNotify(res.message, 'success');
  };

  const handleToggleActive = async (item: JoyfulBiblicalClosing) => {
    const nextEntry: JoyfulBiblicalClosing = {
      ...item,
      isActive: item.isActive === false
    };
    const res = await JoyfulBiblicalClosingService.saveClosing(nextEntry);
    if (!res.ok) {
      onNotify(res.message, 'error');
      return;
    }
    setItems(JoyfulBiblicalClosingService.getAllClosings());
    onNotify(
      nextEntry.isActive ? 'Verso activado para estudiantes.' : 'Verso ocultado para estudiantes.',
      'success'
    );
  };

  const handleDelete = async (id: string) => {
    const res = await JoyfulBiblicalClosingService.deleteClosing(id);
    setConfirmDeleteId(null);
    setItems(JoyfulBiblicalClosingService.getAllClosings());
    onNotify(res.message, res.ok ? 'success' : 'error');
  };

  const handleSeedCloud = async () => {
    setSeeding(true);
    const res = await JoyfulBiblicalClosingService.seedDefaultsToCloud();
    setSeeding(false);
    if (!res.ok) {
      onNotify(res.message, 'error');
      return;
    }
    setItems(JoyfulBiblicalClosingService.getAllClosings());
    setSource('SUPABASE');
    setWarning(null);
    onNotify(res.message, 'success');
  };

  const handleResetLocal = () => {
    const defaults = JoyfulBiblicalClosingService.resetLocalToDefaults();
    setItems(defaults);
    setSource('LOCAL');
    onNotify('Catálogo local restaurado a los 36 versos originales.', 'success');
  };

  return (
    <div className="space-y-5">
      {/* Cabecera de control */}
      <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={source === 'SUPABASE' ? ADMIN_TOKENS.badgeSuccess : ADMIN_TOKENS.badgeMuted}>
                {source === 'SUPABASE' ? 'Supabase en vivo' : isCloudConnected ? 'Modo Local (pendiente de subir)' : 'Modo Local'}
              </span>
              <span className={ADMIN_TOKENS.badgePrimary}>
                {activeCount}/{items.length} activos
              </span>
            </div>
            <h3 className="text-sm font-black text-white flex items-center gap-2 pt-1">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              Versos Bíblicos Gozosos de Cierre (8 Escuelas SELAH)
            </h3>
            <p className="text-xs text-slate-400">
              Se muestran rotando sin repetir al finalizar cada lección, laboratorio o examen. Edítalos, actívalos u ocúltalos cuando quieras.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void loadClosings(true)}
              disabled={loading}
              className={ADMIN_TOKENS.btnSecondary}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Recargar</span>
            </button>
            <button
              type="button"
              onClick={handleSeedCloud}
              disabled={seeding || !isCloudConnected}
              className={ADMIN_TOKENS.btnAccent}
              title="Sube los 36 versos base a la tabla public.versos_gozosos_cierre"
            >
              <CloudUpload className="w-3.5 h-3.5" />
              <span>{seeding ? 'Subiendo...' : 'Subir 36 versos base'}</span>
            </button>
            <button
              type="button"
              onClick={handleOpenNew}
              className={ADMIN_TOKENS.btnPrimary}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nuevo Verso</span>
            </button>
          </div>
        </div>

        {warning && (
          <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-700/50 text-amber-200 text-xs flex flex-wrap items-center justify-between gap-2">
            <span>{warning}</span>
            <button
              type="button"
              onClick={handleResetLocal}
              className="inline-flex items-center gap-1 text-[11px] font-black underline hover:text-white"
            >
              <RotateCcw className="w-3 h-3" />
              Restaurar base local
            </button>
          </div>
        )}

        {/* Búsqueda y filtros */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por frase, cita bíblica o saludo hebreo..."
              className={`${ADMIN_TOKENS.inputField} pl-9`}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'ALL', label: 'Todos' },
                { id: 'ACTIVE', label: 'Activos' },
                { id: 'INACTIVE', label: 'Ocultos' },
                { id: 'YESHUA', label: 'Menciona a Yeshúa' }
              ] as const
            ).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                className={filter === opt.id ? ADMIN_TOKENS.btnAccent : ADMIN_TOKENS.btnSecondary}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editor inline (crear / editar) */}
      {editingDraft && (
        <div className={`${ADMIN_TOKENS.cardElevated} p-5 space-y-4`}>
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-cyan-300">
              {items.some(i => i.id === editingDraft.id) ? 'Editar Verso Bíblico' : 'Crear Nuevo Verso Bíblico'}
            </h4>
            <button
              type="button"
              onClick={() => setEditingDraft(null)}
              className="p-1 rounded-lg text-slate-400 hover:text-white"
              aria-label="Cerrar editor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1 md:col-span-2">
              <label className="text-[11px] font-bold text-slate-300">Frase adaptada (gozosa y motivadora)</label>
              <textarea
                rows={3}
                value={editingDraft.quote}
                onChange={e => setEditingDraft({ ...editingDraft, quote: e.target.value })}
                placeholder="Escribe la frase bíblica adaptada para niños y jóvenes..."
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Cita bíblica</label>
              <input
                type="text"
                value={editingDraft.verseRef}
                onChange={e => setEditingDraft({ ...editingDraft, verseRef: e.target.value })}
                placeholder="Ej. Josué 1:9"
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">Saludo hebreo / mesiánico</label>
              <input
                type="text"
                value={editingDraft.hebrewCheer}
                onChange={e => setEditingDraft({ ...editingDraft, hebrewCheer: e.target.value })}
                placeholder="Ej. חֲזַק וֶאֱמָץ · ¡Jazak Ve'ematz!"
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={editingDraft.mentionsYeshua}
                onChange={e => setEditingDraft({ ...editingDraft, mentionsYeshua: e.target.checked })}
                className="rounded border-slate-600 bg-slate-950"
              />
              Menciona a Yeshúa
            </label>

            <label className="flex items-center gap-2 text-xs font-bold text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={editingDraft.isActive}
                onChange={e => setEditingDraft({ ...editingDraft, isActive: e.target.checked })}
                className="rounded border-slate-600 bg-slate-950"
              />
              Activo (visible para estudiantes)
            </label>
          </div>

          {/* Vista previa */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-950/35 via-slate-900 to-emerald-950/30 border border-amber-700/60 space-y-2">
            <span className="text-[10px] font-black uppercase tracking-wide text-amber-300 block">
              Vista previa para estudiantes
            </span>
            <p className="text-xs font-semibold text-slate-100 leading-relaxed">
              “{editingDraft.quote || 'Tu frase aparecerá aquí...'}”
            </p>
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-300">
              <span dir="rtl" className="truncate">{editingDraft.hebrewCheer || '¡Shalom!'}</span>
              <span className="shrink-0 font-black text-amber-300">— {editingDraft.verseRef || 'Cita'}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditingDraft(null)}
              className={ADMIN_TOKENS.btnSecondary}
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className={ADMIN_TOKENS.btnPrimary}
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'Guardando...' : 'Guardar Verso'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Listado */}
      {loading && items.length === 0 ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center text-xs text-slate-400`}>
          Cargando versos bíblicos...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className={`${ADMIN_TOKENS.cardSurface} p-8 text-center space-y-2`}>
          <p className="text-sm font-black text-white">No hay versos que coincidan con el filtro.</p>
          <p className="text-xs text-slate-400">Prueba limpiar la búsqueda o crea un verso nuevo.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filteredItems.map(item => {
            const isActive = item.isActive !== false;
            return (
              <div
                key={item.id}
                className={`${ADMIN_TOKENS.cardSurface} p-4 flex flex-col justify-between gap-3 ${
                  isActive ? '' : 'opacity-65'
                }`}
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={isActive ? ADMIN_TOKENS.badgeSuccess : ADMIN_TOKENS.badgeMuted}>
                        {isActive ? 'Activo' : 'Oculto'}
                      </span>
                      {item.mentionsYeshua && (
                        <span className={ADMIN_TOKENS.badgePrimary}>Yeshúa</span>
                      )}
                      <span className="text-[10px] font-mono text-slate-500">{item.id}</span>
                    </div>
                    <span className="text-[11px] font-black text-amber-300 shrink-0">
                      {item.verseRef}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-slate-100 leading-relaxed break-words">
                    “{item.quote}”
                  </p>

                  <p dir="rtl" className="text-[11px] font-bold text-emerald-300 truncate">
                    {item.hebrewCheer}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => void handleToggleActive(item)}
                    className={ADMIN_TOKENS.btnSecondary}
                  >
                    {isActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{isActive ? 'Ocultar' : 'Activar'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className={ADMIN_TOKENS.btnAccent}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Editar</span>
                  </button>
                  {confirmDeleteId === item.id ? (
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.id)}
                      className={ADMIN_TOKENS.btnDanger}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Confirmar</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      className={ADMIN_TOKENS.btnSecondary}
                      aria-label="Eliminar verso"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
