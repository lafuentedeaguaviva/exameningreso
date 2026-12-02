import React, { useState } from 'react';
import {
  X,
  Save,
  Plus,
  Trash2,
  AlertTriangle,
  Building2,
  Tag,
  BookOpen,
  FileCheck2,
  GraduationCap
} from 'lucide-react';
import {
  AdmissionExamRecord,
  CareerProgramRecord,
  DegreeLevelCode,
  DepartmentCode,
  ExamModalityCode,
  ExamSubjectWeightRecord,
  InstitutionRecord,
  InstitutionTypeRecord,
  SubjectRecord
} from '../../types/adminSchema';
import {
  ADMIN_TOKENS,
  BOLIVIAN_DEPARTMENTS,
  OFFICIAL_EXAM_MODALITIES,
  SUBJECT_AREAS
} from './adminTokens';
import { AdminSelect } from './AdminSelect';
import {
  buildInstitutionTreeList,
  formatTreeOptions,
  HierarchyInstitutionPicker,
  resolveRootInstitutionId
} from './HierarchyInstitutionPicker';

// ============================================================================
// 1. MODAL DE CONFIRMACIÓN DE ELIMINACIÓN
// ============================================================================
interface ConfirmDeleteModalProps {
  readonly title: string;
  readonly description: string;
  readonly isSubmitting: boolean;
  readonly onCancel: () => void;
  readonly onConfirm: () => void;
}

export const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
  title,
  description,
  isSubmitting,
  onCancel,
  onConfirm
}) => (
  <div className={ADMIN_TOKENS.modalBackdrop}>
    <div className="bg-slate-900 border border-rose-500/40 rounded-2xl p-6 w-full max-w-md space-y-4 shadow-2xl">
      <div className="flex items-center gap-3 text-rose-400">
        <AlertTriangle className="w-6 h-6 shrink-0" />
        <h4 className="text-sm font-black text-white">{title}</h4>
      </div>
      <p className="text-xs text-slate-300 leading-relaxed">{description}</p>
      <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
        <button onClick={onCancel} disabled={isSubmitting} className={ADMIN_TOKENS.btnSecondary}>
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          disabled={isSubmitting}
          className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Eliminando...' : 'Sí, Eliminar'}
        </button>
      </div>
    </div>
  </div>
);

// ============================================================================
// 2. MODAL: TIPO DE INSTITUCIÓN (public.tipos_institucion)
// ============================================================================
interface InstitutionTypeModalProps {
  readonly initial: InstitutionTypeRecord;
  readonly isNew: boolean;
  readonly isSaving: boolean;
  readonly onClose: () => void;
  readonly onSave: (record: InstitutionTypeRecord) => void;
}

export const InstitutionTypeModal: React.FC<InstitutionTypeModalProps> = ({
  initial,
  isNew,
  isSaving,
  onClose,
  onSave
}) => {
  const [form, setForm] = useState<InstitutionTypeRecord>(initial);

  return (
    <div className={ADMIN_TOKENS.modalBackdrop}>
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h4 className="text-sm font-black text-white flex items-center gap-2">
            <Tag className="w-4 h-4 text-cyan-400" />
            <span>{isNew ? 'Nuevo Tipo de Institución' : `Editar Tipo: ${form.id}`}</span>
          </h4>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="font-bold text-slate-300 block mb-1">ID Código: *</label>
            <input
              type="text"
              disabled={!isNew}
              value={form.id}
              onChange={e =>
                setForm({ ...form, id: e.target.value.toUpperCase().replace(/\s+/g, '_') })
              }
              placeholder="Ej: UNIVERSIDAD, FACULTAD, SEDE_REGIONAL"
              className={`${ADMIN_TOKENS.inputField} font-mono uppercase text-cyan-300`}
            />
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Nombre Visible: *</label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej: Universidad / Facultad / Sede Regional"
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Descripción (Opcional):</label>
            <textarea
              rows={2}
              value={form.descripcion}
              onChange={e => setForm({ ...form, descripcion: e.target.value })}
              placeholder="Breve descripción del alcance de este tipo institucional..."
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={form.activo}
              onChange={e => setForm({ ...form, activo: e.target.checked })}
              className="w-4 h-4 rounded accent-cyan-400"
            />
            <span className="text-slate-300 font-bold">Tipo activo en selectores</span>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onClick={onClose} className={ADMIN_TOKENS.btnSecondary}>
            Cancelar
          </button>
          <button
            disabled={isSaving || !form.id.trim() || !form.nombre.trim()}
            onClick={() => onSave(form)}
            className={ADMIN_TOKENS.btnPrimary}
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Tipo'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. MODAL: INSTITUCIÓN (SOLO COLUMNAS REALES DE public.instituciones)
// ============================================================================
interface InstitutionModalProps {
  readonly initial: InstitutionRecord;
  readonly isNew: boolean;
  readonly isSaving: boolean;
  readonly institutionTypes: ReadonlyArray<InstitutionTypeRecord>;
  readonly allInstitutions: ReadonlyArray<InstitutionRecord>;
  readonly onOpenNewType: () => void;
  readonly onClose: () => void;
  readonly onSave: (record: InstitutionRecord) => void;
}

export const InstitutionModal: React.FC<InstitutionModalProps> = ({
  initial,
  isNew,
  isSaving,
  institutionTypes,
  allInstitutions,
  onOpenNewType,
  onClose,
  onSave
}) => {
  const [form, setForm] = useState<InstitutionRecord>(initial);
  const [hasSubParent, setHasSubParent] = useState<boolean>(Boolean(initial.institucion_padre_id));
  const [idManuallyEdited, setIdManuallyEdited] = useState<boolean>(!isNew || Boolean(initial.id));

  React.useEffect(() => {
    if (institutionTypes.length > 0 && !institutionTypes.some(t => t.id === form.tipo_institucion)) {
      setForm(prev => ({ ...prev, tipo_institucion: institutionTypes[0].id }));
    }
  }, [institutionTypes, form.tipo_institucion]);

  const possibleParentOptions = React.useMemo(() => {
    const filtered = allInstitutions.filter(i => i.id !== form.id);
    return formatTreeOptions(buildInstitutionTreeList(filtered));
  }, [allInstitutions, form.id]);

  const buildSlug = (text: string): string =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 36);

  const handleNameOrSiglaChange = (nextNombre: string, nextSigla: string) => {
    let nextId = form.id;
    if (isNew && !idManuallyEdited) {
      const base = buildSlug(nextSigla || nextNombre);
      nextId =
        hasSubParent && form.institucion_padre_id
          ? `${form.institucion_padre_id}-${base}`
          : base;
    }
    setForm({
      ...form,
      nombre: nextNombre,
      sigla: nextSigla,
      id: nextId
    });
  };

  return (
    <div className={ADMIN_TOKENS.modalBackdrop}>
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-xl space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
              Tabla: public.instituciones
            </span>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>
                {isNew ? 'Registrar Nueva Institución' : `Editar Institución: ${form.nombre}`}
              </span>
            </h4>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs">
          {/* 1. Nivel de la Institución */}
          <div className={`${ADMIN_TOKENS.subSurface} p-3 space-y-2.5`}>
            <label className="font-bold text-slate-300 block">
              1. ¿Qué nivel tiene esta institución?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setHasSubParent(false);
                  setForm({ ...form, institucion_padre_id: null });
                }}
                className={`p-2.5 rounded-xl border text-left transition-all ${
                  !hasSubParent
                    ? 'bg-cyan-500/15 border-cyan-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-black block text-xs">🏛️ Institución Principal (Sin padre)</span>
                <span className="text-[10px] text-slate-400">
                  Ej: UMSA, UTO, ANAPOL, COLMIL, ESFM Nacional
                </span>
              </button>

              <button
                type="button"
                disabled={possibleParentOptions.length === 0}
                onClick={() => {
                  setHasSubParent(true);
                  const firstParent =
                    form.institucion_padre_id || possibleParentOptions[0]?.value || null;
                  setForm({ ...form, institucion_padre_id: firstParent });
                }}
                className={`p-2.5 rounded-xl border text-left transition-all disabled:opacity-40 ${
                  hasSubParent
                    ? 'bg-teal-500/15 border-teal-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-black block text-xs">↳ Facultad / Sede / Dependencia</span>
                <span className="text-[10px] text-slate-400">
                  {possibleParentOptions.length === 0
                    ? 'Crea primero una institución principal'
                    : 'Pertenece a una institución ya creada'}
                </span>
              </button>
            </div>

            {hasSubParent && (
              <div className="pt-1">
                <label className="font-bold text-teal-300 block mb-1">
                  ¿De qué institución depende?: *
                </label>
                <AdminSelect
                  value={form.institucion_padre_id || ''}
                  searchable={true}
                  searchPlaceholder="Buscar universidad o ESFM padre..."
                  onChange={val => setForm({ ...form, institucion_padre_id: val || null })}
                  options={possibleParentOptions}
                />
              </div>
            )}
          </div>

          {/* 2. Tipo de Institución */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-bold text-slate-300">2. Tipo de Institución: *</label>
              <button
                type="button"
                onClick={onOpenNewType}
                className="text-[10px] font-black text-cyan-400 hover:underline flex items-center gap-0.5"
              >
                <Plus className="w-3 h-3" /> Nuevo Tipo
              </button>
            </div>
            {institutionTypes.length === 0 ? (
              <div className="p-2.5 rounded-xl bg-amber-950/60 border border-amber-500/40 text-amber-200 text-[11px] flex items-center justify-between gap-2">
                <span>Primero crea al menos un Tipo de Institución.</span>
                <button
                  type="button"
                  onClick={onOpenNewType}
                  className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black shrink-0"
                >
                  + Crear Tipo
                </button>
              </div>
            ) : (
              <AdminSelect
                value={form.tipo_institucion}
                onChange={val => setForm({ ...form, tipo_institucion: val })}
                options={institutionTypes.map(t => ({
                  value: t.id,
                  label: `${t.nombre} (${t.id})`
                }))}
              />
            )}
          </div>

          {/* 3. Nombre Oficial y Sigla */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="font-bold text-slate-300 block mb-1">3. Nombre Oficial: *</label>
              <input
                type="text"
                value={form.nombre}
                onChange={e => handleNameOrSiglaChange(e.target.value, form.sigla)}
                placeholder="Ej: Universidad Técnica de Oruro"
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Sigla:</label>
              <input
                type="text"
                value={form.sigla}
                onChange={e => handleNameOrSiglaChange(form.nombre, e.target.value.toUpperCase())}
                placeholder="Ej: UTO, UMSA"
                className={`${ADMIN_TOKENS.inputField} uppercase`}
              />
            </div>
          </div>

          {/* 4. ID Único */}
          <div>
            <label className="font-bold text-slate-300 block mb-1">
              4. ID Único en Base de Datos: *
            </label>
            <input
              type="text"
              disabled={!isNew}
              value={form.id}
              onChange={e => {
                setIdManuallyEdited(true);
                setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, '-') });
              }}
              placeholder="Se genera solo desde la sigla (ej: uto, umsa, umsa-fment)"
              className={`${ADMIN_TOKENS.inputField} font-mono text-cyan-300`}
            />
          </div>

          {/* Ubicación */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">5. Departamento: *</label>
              <AdminSelect
                value={form.departamento}
                onChange={val => setForm({ ...form, departamento: val as DepartmentCode })}
                options={BOLIVIAN_DEPARTMENTS.map(d => ({
                  value: d.code,
                  label: `${d.label} (${d.code})`
                }))}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Ciudad o Municipio:</label>
              <input
                type="text"
                value={form.ciudad_o_municipio}
                onChange={e => setForm({ ...form, ciudad_o_municipio: e.target.value })}
                placeholder="Ej: La Paz, Montero, Caranavi..."
                className={ADMIN_TOKENS.inputField}
              />
            </div>
          </div>

          {/* Logo opcional + Activo */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div className="sm:col-span-2">
              <label className="font-bold text-slate-300 block mb-1">URL de Logo (opcional):</label>
              <input
                type="text"
                value={form.logo_url}
                onChange={e => setForm({ ...form, logo_url: e.target.value })}
                placeholder="https://..."
                className={ADMIN_TOKENS.inputField}
              />
            </div>
            <label className="flex items-center gap-2 cursor-pointer pb-2">
              <input
                type="checkbox"
                checked={form.activo}
                onChange={e => setForm({ ...form, activo: e.target.checked })}
                className="w-4 h-4 rounded accent-cyan-400"
              />
              <span className="text-slate-300 font-bold">Institución Activa</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onClick={onClose} className={ADMIN_TOKENS.btnSecondary}>
            Cancelar
          </button>
          <button
            disabled={isSaving || !form.id.trim() || !form.nombre.trim() || !form.tipo_institucion}
            onClick={() => onSave(form)}
            className={ADMIN_TOKENS.btnPrimary}
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Institución'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. MODAL: MATERIA CANÓNICA (public.materias)
// ============================================================================
interface SubjectModalProps {
  readonly initial: SubjectRecord;
  readonly isNew: boolean;
  readonly isSaving: boolean;
  readonly onClose: () => void;
  readonly onSave: (record: SubjectRecord) => void;
}

export const SubjectModal: React.FC<SubjectModalProps> = ({
  initial,
  isNew,
  isSaving,
  onClose,
  onSave
}) => {
  const [form, setForm] = useState<SubjectRecord>(initial);

  return (
    <div className={ADMIN_TOKENS.modalBackdrop}>
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h4 className="text-sm font-black text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span>{isNew ? 'Nueva Materia Canónica' : `Editar Materia: ${form.nombre}`}</span>
          </h4>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">ID Materia: *</label>
              <input
                type="text"
                disabled={!isNew}
                value={form.id}
                onChange={e =>
                  setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })
                }
                placeholder="ej: matematicas, biologia"
                className={`${ADMIN_TOKENS.inputField} font-mono text-cyan-300`}
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">Código Corto:</label>
              <input
                type="text"
                value={form.codigo}
                onChange={e => setForm({ ...form, codigo: e.target.value.toUpperCase() })}
                placeholder="ej: MAT, BIO, LEN"
                className={`${ADMIN_TOKENS.inputField} uppercase`}
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Nombre de la Materia: *</label>
            <input
              type="text"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
              placeholder="Ej: Biología Celular y Anatomía"
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="font-bold text-slate-300 block mb-1">Área de Conocimiento: *</label>
              <AdminSelect
                value={form.area_conocimiento}
                onChange={val => setForm({ ...form, area_conocimiento: val })}
                options={SUBJECT_AREAS.map(a => ({ value: a.code, label: a.label }))}
              />
            </div>
            <div>
              <label className="font-bold text-slate-300 block mb-1">Color:</label>
              <input
                type="color"
                value={form.color_hex || '#06B6D4'}
                onChange={e => setForm({ ...form, color_hex: e.target.value })}
                className="w-full h-9 rounded-xl bg-slate-950 border border-slate-700 cursor-pointer p-1"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Descripción (Opcional):</label>
            <input
              type="text"
              value={form.descripcion}
              onChange={e => setForm({ ...form, descripcion: e.target.value })}
              placeholder="Alcance curricular general..."
              className={ADMIN_TOKENS.inputField}
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onClick={onClose} className={ADMIN_TOKENS.btnSecondary}>
            Cancelar
          </button>
          <button
            disabled={isSaving || !form.id.trim() || !form.nombre.trim()}
            onClick={() => onSave(form)}
            className={ADMIN_TOKENS.btnPrimary}
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Materia'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. MODAL: EXAMEN OFICIAL + PONDERACIÓN DE MATERIAS
// ============================================================================
interface AdmissionExamModalProps {
  readonly initialExam: AdmissionExamRecord;
  readonly initialWeights: ReadonlyArray<ExamSubjectWeightRecord>;
  readonly isNew: boolean;
  readonly isSaving: boolean;
  readonly institutionTypes: ReadonlyArray<InstitutionTypeRecord>;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly subjects: ReadonlyArray<SubjectRecord>;
  readonly onClose: () => void;
  readonly onSave: (
    exam: AdmissionExamRecord,
    weights: ReadonlyArray<ExamSubjectWeightRecord>
  ) => void;
}

export const AdmissionExamModal: React.FC<AdmissionExamModalProps> = ({
  initialExam,
  initialWeights,
  isNew,
  isSaving,
  institutionTypes,
  institutions,
  subjects,
  onClose,
  onSave
}) => {
  const [exam, setExam] = useState<AdmissionExamRecord>(initialExam);
  const [weights, setWeights] = useState<ExamSubjectWeightRecord[]>([...initialWeights]);
  const [selectedSubjectToAdd, setSelectedSubjectToAdd] = useState<string>('');

  const totalPercentage = weights.reduce(
    (acc, w) => acc + (Number(w.ponderacion_porcentaje) || 0),
    0
  );
  const totalQuestionsSum = weights.reduce(
    (acc, w) => acc + (Number(w.cantidad_preguntas_examen) || 0),
    0
  );

  const handleAddSubjectWeight = () => {
    if (!selectedSubjectToAdd) return;
    if (weights.some(w => w.materia_id === selectedSubjectToAdd)) return;
    setWeights([
      ...weights,
      {
        examen_id: exam.id,
        materia_id: selectedSubjectToAdd,
        ponderacion_porcentaje: 25,
        cantidad_preguntas_examen: 25,
        orden_en_examen: weights.length + 1,
        es_materia_filtro: false
      }
    ]);
    setSelectedSubjectToAdd('');
  };

  return (
    <div className={ADMIN_TOKENS.modalBackdrop}>
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-2xl max-h-[92vh] overflow-y-auto space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
              Tablas: public.examenes_admision + public.examen_materias
            </span>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-cyan-400" />
              <span>
                {isNew ? 'Nuevo Examen Oficial de Admisión' : `Editar Examen: ${exam.nombre_examen}`}
              </span>
            </h4>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          {/* Selección en cascada de 3 pasos: Tipo -> Matriz -> Facultad / Sede */}
          <HierarchyInstitutionPicker
            value={exam.institucion_id}
            institutions={institutions}
            institutionTypes={institutionTypes}
            rootLabel="2. Institución Principal: *"
            branchLabel="3. Facultad / Sede Organizadora: *"
            rootScopeOptionLabel={root =>
              `🏛️ Examen general de ${root.sigla || root.nombre} (toda la matriz)`
            }
            onChange={val => setExam({ ...exam, institucion_id: val })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">ID Examen: *</label>
              <input
                type="text"
                disabled={!isNew}
                value={exam.id}
                onChange={e =>
                  setExam({ ...exam, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })
                }
                placeholder="ej: exam-umsa-fment"
                className={`${ADMIN_TOKENS.inputField} font-mono text-cyan-300`}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-bold text-slate-300 block mb-1">Nombre del Examen: *</label>
              <input
                type="text"
                value={exam.nombre_examen}
                onChange={e => setExam({ ...exam, nombre_examen: e.target.value })}
                placeholder="Ej: Examen Único Nacional ESFM / PSA Medicina UMSA"
                className={ADMIN_TOKENS.inputField}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Modalidad: *</label>
              <AdminSelect
                value={exam.modalidad}
                onChange={val => setExam({ ...exam, modalidad: val as ExamModalityCode })}
                options={OFFICIAL_EXAM_MODALITIES.map(m => ({ value: m.code, label: m.label }))}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Duración (min):</label>
              <input
                type="number"
                min={15}
                value={exam.duracion_minutos}
                onChange={e => setExam({ ...exam, duracion_minutos: Number(e.target.value) })}
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Preguntas Totales:</label>
              <input
                type="number"
                min={1}
                value={exam.cantidad_preguntas_total}
                onChange={e =>
                  setExam({ ...exam, cantidad_preguntas_total: Number(e.target.value) })
                }
                className={ADMIN_TOKENS.inputField}
              />
            </div>
          </div>

          {/* Ponderaciones */}
          <div className={`${ADMIN_TOKENS.subSurface} p-4 space-y-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-black text-slate-200 block">Ponderación de Materias</span>
                <span className="text-[10px] text-slate-400">
                  Asigna las materias del catálogo y su peso porcentual oficial.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={
                    totalPercentage === 100 ? ADMIN_TOKENS.badgeSuccess : ADMIN_TOKENS.badgeMuted
                  }
                >
                  Suma: {totalPercentage}%
                </span>
                <span className={ADMIN_TOKENS.badgeMuted}>{totalQuestionsSum} preg.</span>
              </div>
            </div>

            {weights.length === 0 ? (
              <p className="text-[11px] text-slate-500 italic py-2">
                Aún no agregaste materias a este examen. Selecciona una materia abajo.
              </p>
            ) : (
              <div className="space-y-2">
                {weights.map((w, idx) => {
                  const subj = subjects.find(s => s.id === w.materia_id);
                  return (
                    <div
                      key={w.materia_id}
                      className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 bg-slate-900 p-2.5 rounded-xl border border-slate-800"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-white block truncate">
                          {subj ? subj.nombre : w.materia_id}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{w.materia_id}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step="0.5"
                          value={w.ponderacion_porcentaje}
                          onChange={e => {
                            const copy = [...weights];
                            copy[idx] = { ...w, ponderacion_porcentaje: Number(e.target.value) };
                            setWeights(copy);
                          }}
                          className="w-16 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-bold text-cyan-300"
                        />
                        <span className="text-slate-400 font-bold">%</span>

                        <input
                          type="number"
                          min={1}
                          value={w.cantidad_preguntas_examen}
                          onChange={e => {
                            const copy = [...weights];
                            copy[idx] = {
                              ...w,
                              cantidad_preguntas_examen: Number(e.target.value)
                            };
                            setWeights(copy);
                          }}
                          className="w-16 px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-center font-bold text-white"
                        />
                        <span className="text-[10px] text-slate-400">preg.</span>

                        <button
                          type="button"
                          onClick={() => setWeights(weights.filter((_, i) => i !== idx))}
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/60"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
              <div className="flex-1">
                <AdminSelect
                  value={selectedSubjectToAdd}
                  placeholder="Selecciona materia..."
                  onChange={val => setSelectedSubjectToAdd(val)}
                  options={subjects.map(s => ({
                    value: s.id,
                    label: `${s.nombre} (${s.id})`
                  }))}
                />
              </div>
              <button
                type="button"
                disabled={!selectedSubjectToAdd}
                onClick={handleAddSubjectWeight}
                className={ADMIN_TOKENS.btnSecondary}
              >
                <Plus className="w-3.5 h-3.5 text-cyan-400" />
                <span>Añadir</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onClick={onClose} className={ADMIN_TOKENS.btnSecondary}>
            Cancelar
          </button>
          <button
            disabled={
              isSaving || !exam.id.trim() || !exam.nombre_examen.trim() || !exam.institucion_id
            }
            onClick={() =>
              onSave(
                {
                  ...exam,
                  cantidad_preguntas_total: totalQuestionsSum || exam.cantidad_preguntas_total
                },
                weights
              )
            }
            className={ADMIN_TOKENS.btnPrimary}
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Examen y Ponderaciones'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. MODAL: CARRERA / PROGRAMA (public.carreras_programas)
// ============================================================================
interface CareerProgramModalProps {
  readonly initial: CareerProgramRecord;
  readonly isNew: boolean;
  readonly isSaving: boolean;
  readonly institutionTypes: ReadonlyArray<InstitutionTypeRecord>;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly exams: ReadonlyArray<AdmissionExamRecord>;
  readonly onClose: () => void;
  readonly onSave: (record: CareerProgramRecord) => void;
}

export const CareerProgramModal: React.FC<CareerProgramModalProps> = ({
  initial,
  isNew,
  isSaving,
  institutionTypes,
  institutions,
  exams,
  onClose,
  onSave
}) => {
  const [form, setForm] = useState<CareerProgramRecord>(initial);

  const selectedRootId = React.useMemo(
    () => resolveRootInstitutionId(form.institucion_id, institutions),
    [form.institucion_id, institutions]
  );

  const prioritizedExamOptions = React.useMemo(() => {
    const matchingRootExams: AdmissionExamRecord[] = [];
    const otherExams: AdmissionExamRecord[] = [];

    for (const ex of exams) {
      const exRoot = resolveRootInstitutionId(ex.institucion_id, institutions);
      if (selectedRootId && exRoot === selectedRootId) {
        matchingRootExams.push(ex);
      } else {
        otherExams.push(ex);
      }
    }

    // Dentro de la misma matriz, poner primero el examen exacto de la facultad seleccionada
    matchingRootExams.sort((a, b) => {
      const aExact = a.institucion_id === form.institucion_id ? 0 : 1;
      const bExact = b.institucion_id === form.institucion_id ? 0 : 1;
      return aExact - bExact || a.nombre_examen.localeCompare(b.nombre_examen, 'es');
    });

    return [
      { value: '', label: '— Sin examen asignado aún —' },
      ...matchingRootExams.map(ex => ({
        value: ex.id,
        label: `⭐ ${ex.nombre_examen} (${ex.modalidad})`,
        badge: ex.institucion_id === form.institucion_id ? 'EXACTO' : 'MATRIZ',
        searchTerms: `${ex.id} ${ex.nombre_examen} ${ex.modalidad} ${ex.institucion_id}`
      })),
      ...otherExams.map(ex => ({
        value: ex.id,
        label: `${ex.nombre_examen} (${ex.modalidad})`,
        searchTerms: `${ex.id} ${ex.nombre_examen} ${ex.modalidad} ${ex.institucion_id}`
      }))
    ];
  }, [exams, institutions, selectedRootId, form.institucion_id]);

  const handleInstitutionSelect = (nextInstId: string) => {
    // Si es nueva carrera o el examen previo pertenecía a otra matriz, auto-sugerir examen exacto o único de esa matriz
    const nextRoot = resolveRootInstitutionId(nextInstId, institutions);
    const currentExam = exams.find(e => e.id === form.examen_admision_id);
    const currentExamRoot = currentExam
      ? resolveRootInstitutionId(currentExam.institucion_id, institutions)
      : '';

    let nextExamId = form.examen_admision_id;
    let nextDuration = form.duracion_examen_minutos;

    if (!currentExam || currentExamRoot !== nextRoot) {
      const exactMatch = exams.find(e => e.institucion_id === nextInstId);
      const rootMatches = exams.filter(
        e => resolveRootInstitutionId(e.institucion_id, institutions) === nextRoot
      );
      const suggested = exactMatch || (rootMatches.length === 1 ? rootMatches[0] : undefined);
      nextExamId = suggested ? suggested.id : null;
      if (suggested) nextDuration = suggested.duracion_minutos;
    }

    setForm({
      ...form,
      institucion_id: nextInstId,
      examen_admision_id: nextExamId,
      duracion_examen_minutos: nextDuration
    });
  };

  return (
    <div className={ADMIN_TOKENS.modalBackdrop}>
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 w-full max-w-2xl max-h-[92vh] overflow-y-auto space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400 block">
              Tabla: public.carreras_programas
            </span>
            <h4 className="text-sm font-black text-white flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>
                {isNew ? 'Nueva Carrera / Especialidad' : `Editar Carrera: ${form.nombre_carrera}`}
              </span>
            </h4>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-800 text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          {/* Selección en cascada de 3 pasos de DÓNDE se estudia la carrera */}
          <HierarchyInstitutionPicker
            value={form.institucion_id}
            institutions={institutions}
            institutionTypes={institutionTypes}
            rootLabel="2. Institución Principal: *"
            branchLabel="3. Facultad / ESFM / Subsede: *"
            rootScopeOptionLabel={root =>
              `🏛️ Sede central directa (${root.sigla || root.nombre})`
            }
            onChange={handleInstitutionSelect}
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">ID Carrera: *</label>
              <input
                type="text"
                disabled={!isNew}
                value={form.id}
                onChange={e =>
                  setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, '-') })
                }
                placeholder="ej: umsa-medicina"
                className={`${ADMIN_TOKENS.inputField} font-mono text-cyan-300`}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Código:</label>
              <input
                type="text"
                value={form.codigo}
                onChange={e => setForm({ ...form, codigo: e.target.value.toUpperCase() })}
                placeholder="ej: MED, PRIM, SIS"
                className={`${ADMIN_TOKENS.inputField} uppercase`}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Grado Académico:</label>
              <AdminSelect
                value={form.grado_academico}
                onChange={val => setForm({ ...form, grado_academico: val as DegreeLevelCode })}
                options={[
                  { value: 'LICENCIATURA', label: 'Licenciatura' },
                  { value: 'TECNICO_SUPERIOR', label: 'Técnico Superior' }
                ]}
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">Nombre de la Carrera: *</label>
            <input
              type="text"
              value={form.nombre_carrera}
              onChange={e => setForm({ ...form, nombre_carrera: e.target.value })}
              placeholder="Ej: Medicina / Educación Primaria Comunitaria Vocacional"
              className={ADMIN_TOKENS.inputField}
            />
          </div>

          <div>
            <label className="font-bold text-slate-300 block mb-1">
              3. Examen de Admisión que evalúa esta carrera:
            </label>
            <AdminSelect
              value={form.examen_admision_id || ''}
              searchable={true}
              searchPlaceholder="Buscar examen oficial..."
              onChange={val => {
                const exId = val || null;
                const found = exams.find(x => x.id === exId);
                setForm({
                  ...form,
                  examen_admision_id: exId,
                  duracion_examen_minutos: found
                    ? found.duracion_minutos
                    : form.duracion_examen_minutos
                });
              }}
              options={prioritizedExamOptions}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="font-bold text-slate-300 block mb-1">Puntaje Corte:</label>
              <input
                type="number"
                step="0.5"
                min={0}
                max={100}
                value={form.puntaje_corte}
                onChange={e => setForm({ ...form, puntaje_corte: Number(e.target.value) })}
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Examen (min):</label>
              <input
                type="number"
                min={15}
                value={form.duracion_examen_minutos}
                onChange={e =>
                  setForm({ ...form, duracion_examen_minutos: Number(e.target.value) })
                }
                className={ADMIN_TOKENS.inputField}
              />
            </div>

            <div>
              <label className="font-bold text-slate-300 block mb-1">Años Carrera:</label>
              <input
                type="number"
                min={1}
                max={7}
                value={form.duracion_anios}
                onChange={e => setForm({ ...form, duracion_anios: Number(e.target.value) })}
                className={ADMIN_TOKENS.inputField}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
          <button onClick={onClose} className={ADMIN_TOKENS.btnSecondary}>
            Cancelar
          </button>
          <button
            disabled={
              isSaving || !form.id.trim() || !form.nombre_carrera.trim() || !form.institucion_id
            }
            onClick={() => onSave(form)}
            className={ADMIN_TOKENS.btnPrimary}
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Carrera'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
