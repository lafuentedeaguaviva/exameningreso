import React, { useEffect, useMemo, useState } from 'react';
import { Building2, CheckCircle2, FilterX, GitBranch, Search, Tag } from 'lucide-react';
import { InstitutionRecord, InstitutionTypeRecord } from '../../types/adminSchema';
import { ADMIN_TOKENS } from './adminTokens';
import { AdminSelect, SelectOptionItem } from './AdminSelect';

export interface FlattenedTreeNode {
  readonly institution: InstitutionRecord;
  readonly depth: 0 | 1 | 2;
  readonly rootId: string;
}

const compareInstitutions = (a: InstitutionRecord, b: InstitutionRecord): number => {
  const labelA = `${a.sigla || ''} ${a.nombre}`.trim();
  const labelB = `${b.sigla || ''} ${b.nombre}`.trim();
  return labelA.localeCompare(labelB, 'es');
};

/**
 * Ordena una lista plana de instituciones respetando estrictamente su árbol (Padre -> Hijas -> Nietas).
 */
export function buildInstitutionTreeList(
  institutions: ReadonlyArray<InstitutionRecord>
): ReadonlyArray<FlattenedTreeNode> {
  const byParent = new Map<string | null, InstitutionRecord[]>();
  const byId = new Map<string, InstitutionRecord>();

  for (const inst of institutions) {
    byId.set(inst.id, inst);
  }

  for (const inst of institutions) {
    const parentKey =
      inst.institucion_padre_id && byId.has(inst.institucion_padre_id)
        ? inst.institucion_padre_id
        : null;
    const list = byParent.get(parentKey) || [];
    list.push(inst);
    byParent.set(parentKey, list);
  }

  byParent.forEach(list => list.sort(compareInstitutions));

  const result: FlattenedTreeNode[] = [];
  const visited = new Set<string>();

  const walk = (node: InstitutionRecord, depth: 0 | 1 | 2, rootId: string) => {
    if (visited.has(node.id)) return;
    visited.add(node.id);
    result.push({ institution: node, depth, rootId });

    const children = byParent.get(node.id) || [];
    const nextDepth: 0 | 1 | 2 = depth === 0 ? 1 : 2;
    for (const child of children) {
      walk(child, nextDepth, rootId);
    }
  };

  const roots = byParent.get(null) || [];
  for (const root of roots) {
    walk(root, 0, root.id);
  }

  return result;
}

/**
 * Encuentra el ID de la institución raíz (nivel 0) a la que pertenece cualquier nodo.
 */
export function resolveRootInstitutionId(
  institutionId: string,
  institutions: ReadonlyArray<InstitutionRecord>
): string {
  if (!institutionId) return '';
  const byId = new Map<string, InstitutionRecord>();
  institutions.forEach(i => byId.set(i.id, i));

  let current = byId.get(institutionId);
  const guard = new Set<string>();

  while (current && current.institucion_padre_id && !guard.has(current.id)) {
    guard.add(current.id);
    const parent = byId.get(current.institucion_padre_id);
    if (!parent) break;
    current = parent;
  }

  return current ? current.id : '';
}

/**
 * Determina si una institución raíz (o alguna de sus dependencias) coincide con el Tipo de Institución elegido.
 */
export function doesRootMatchTypeFilter(
  rootId: string,
  typeFilterId: string,
  treeNodes: ReadonlyArray<FlattenedTreeNode>
): boolean {
  if (typeFilterId === 'ALL') return true;
  return treeNodes.some(
    n => n.rootId === rootId && n.institution.tipo_institucion === typeFilterId
  );
}

/**
 * Determina si una institución específica cumple con el triple filtro jerárquico (Tipo -> Matriz -> Sub-sede).
 */
export function matchesInstitutionHierarchyFilter(
  institutionId: string,
  typeFilterId: string,
  rootFilterId: string,
  branchFilterId: string,
  institutions: ReadonlyArray<InstitutionRecord>,
  treeNodes: ReadonlyArray<FlattenedTreeNode>
): boolean {
  if (branchFilterId !== 'ALL') {
    if (institutionId === branchFilterId) return true;
    // También incluir nietas si se seleccionó una sub-institución intermedia (ej. una ESFM que tiene UA)
    const inst = institutions.find(i => i.id === institutionId);
    return inst?.institucion_padre_id === branchFilterId;
  }

  const instRootId = resolveRootInstitutionId(institutionId, institutions);

  if (rootFilterId !== 'ALL' && instRootId !== rootFilterId) {
    return false;
  }

  if (typeFilterId !== 'ALL') {
    const inst = institutions.find(i => i.id === institutionId);
    if (!inst) return false;
    // Si el tipo elegido es un tipo hijo específico (FACULTAD o SEDE_REGIONAL), exigimos coincidencia directa del nodo
    if (typeFilterId === 'FACULTAD' || typeFilterId === 'SEDE_REGIONAL') {
      return inst.tipo_institucion === typeFilterId;
    }
    // Si es un tipo raíz (UNIVERSIDAD, ESCUELA_NORMAL, ACADEMIA_POLICIAL, COLEGIO_MILITAR), aceptamos toda su familia
    return doesRootMatchTypeFilter(instRootId, typeFilterId, treeNodes);
  }

  return true;
}

/**
 * Convierte nodos de árbol en opciones formateadas con sangría e íconos jerárquicos para AdminSelect.
 */
export function formatTreeOptions(
  nodes: ReadonlyArray<FlattenedTreeNode>
): ReadonlyArray<SelectOptionItem> {
  return nodes.map(({ institution: inst, depth }) => {
    const prefix = depth === 0 ? '🏛️ ' : depth === 1 ? '↳ ' : '↳↳ ';
    const siglaPart = inst.sigla ? `${inst.sigla} — ` : '';
    return {
      value: inst.id,
      label: `${prefix}${siglaPart}${inst.nombre}`,
      indentLevel: depth,
      badge: inst.tipo_institucion === 'SEDE_REGIONAL' ? 'SUBSEDE' : inst.departamento,
      searchTerms: `${inst.id} ${inst.sigla} ${inst.nombre} ${inst.ciudad_o_municipio} ${inst.departamento}`
    };
  });
}

// ============================================================================
// A. BARRA DE FILTRO EN CASCADA DE 3 NIVELES PARA VISTAS DE LISTADO (CARRERAS / EXÁMENES)
// ============================================================================
interface HierarchyFilterBarProps {
  readonly institutionTypes: ReadonlyArray<InstitutionTypeRecord>;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly typeFilterId: string;
  readonly rootFilterId: string;
  readonly branchFilterId: string;
  readonly searchQuery?: string;
  readonly searchPlaceholder?: string;
  readonly onTypeChange: (nextType: string) => void;
  readonly onRootChange: (nextRoot: string) => void;
  readonly onBranchChange: (nextBranch: string) => void;
  readonly onSearchChange?: (nextQuery: string) => void;
}

export const HierarchyFilterBar: React.FC<HierarchyFilterBarProps> = ({
  institutionTypes,
  institutions,
  typeFilterId,
  rootFilterId,
  branchFilterId,
  searchQuery = '',
  searchPlaceholder = 'Buscar por nombre o código...',
  onTypeChange,
  onRootChange,
  onBranchChange,
  onSearchChange
}) => {
  const treeNodes = useMemo(() => buildInstitutionTreeList(institutions), [institutions]);

  const byId = useMemo(() => {
    const map = new Map<string, InstitutionRecord>();
    institutions.forEach(i => map.set(i.id, i));
    return map;
  }, [institutions]);

  const matchingRoots = useMemo(
    () =>
      treeNodes
        .filter(n => n.depth === 0 && doesRootMatchTypeFilter(n.institution.id, typeFilterId, treeNodes))
        .map(n => n.institution),
    [treeNodes, typeFilterId]
  );

  const matchingBranchNodes = useMemo(() => {
    return treeNodes.filter(n => {
      if (n.depth === 0) return false;
      if (rootFilterId !== 'ALL' && n.rootId !== rootFilterId) return false;
      if (rootFilterId === 'ALL' && !doesRootMatchTypeFilter(n.rootId, typeFilterId, treeNodes)) {
        return false;
      }
      if (typeFilterId === 'FACULTAD' || typeFilterId === 'SEDE_REGIONAL') {
        return n.institution.tipo_institucion === typeFilterId;
      }
      return true;
    });
  }, [treeNodes, rootFilterId, typeFilterId]);

  const typeOptions: ReadonlyArray<SelectOptionItem> = useMemo(
    () => [
      { value: 'ALL', label: `Todos los Tipos (${institutionTypes.length})` },
      ...institutionTypes.map(t => ({
        value: t.id,
        label: `${t.nombre}`,
        badge: t.id,
        searchTerms: `${t.id} ${t.nombre}`
      }))
    ],
    [institutionTypes]
  );

  const rootOptions: ReadonlyArray<SelectOptionItem> = useMemo(
    () => [
      { value: 'ALL', label: `Todas las Matrices (${matchingRoots.length})` },
      ...matchingRoots.map(r => ({
        value: r.id,
        label: `🏛️ ${r.sigla ? `${r.sigla} — ` : ''}${r.nombre}`,
        badge: r.departamento,
        searchTerms: `${r.id} ${r.sigla} ${r.nombre} ${r.ciudad_o_municipio} ${r.departamento}`
      }))
    ],
    [matchingRoots]
  );

  const branchOptions: ReadonlyArray<SelectOptionItem> = useMemo(() => {
    const items: SelectOptionItem[] = [
      {
        value: 'ALL',
        label: `Todas las Facultades / Sedes (${matchingBranchNodes.length})`
      }
    ];

    for (const { institution: inst, depth, rootId } of matchingBranchNodes) {
      const rootInst = byId.get(rootId);
      const rootPrefix =
        rootFilterId === 'ALL' && rootInst ? `[${rootInst.sigla || rootInst.id.toUpperCase()}] ` : '';
      const arrow = depth === 1 ? '↳ ' : '↳↳ ';
      const siglaPart = inst.sigla ? `${inst.sigla} — ` : '';
      items.push({
        value: inst.id,
        label: `${arrow}${rootPrefix}${siglaPart}${inst.nombre}`,
        indentLevel: rootFilterId === 'ALL' ? 0 : depth === 1 ? 1 : 2,
        badge:
          inst.tipo_institucion === 'SEDE_REGIONAL'
            ? 'SUBSEDE'
            : inst.tipo_institucion === 'ESCUELA_NORMAL'
            ? 'ESFM'
            : 'FACULTAD',
        searchTerms: `${inst.id} ${inst.sigla} ${inst.nombre} ${inst.ciudad_o_municipio} ${rootInst?.sigla || ''}`
      });
    }

    return items;
  }, [matchingBranchNodes, rootFilterId, byId]);

  const selectedRootObj = rootFilterId !== 'ALL' ? byId.get(rootFilterId) : undefined;
  const hasAnyActiveFilter =
    typeFilterId !== 'ALL' ||
    rootFilterId !== 'ALL' ||
    branchFilterId !== 'ALL' ||
    Boolean(searchQuery.trim());

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Nivel 1: Tipo de Institución */}
        <div>
          <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
            <Tag className="w-3.5 h-3.5 text-cyan-400" />
            <span>1. Tipo de Institución:</span>
          </label>
          <AdminSelect
            value={typeFilterId}
            searchable={false}
            onChange={val => {
              onTypeChange(val);
              onRootChange('ALL');
              onBranchChange('ALL');
            }}
            options={typeOptions}
          />
        </div>

        {/* Nivel 2: Institución Matriz */}
        <div>
          <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>2. Institución Principal:</span>
          </label>
          <AdminSelect
            value={rootFilterId}
            searchable={true}
            searchPlaceholder="Buscar universidad, ESFM, ANAPOL..."
            onChange={val => {
              onRootChange(val);
              onBranchChange('ALL');
            }}
            options={rootOptions}
          />
        </div>

        {/* Nivel 3: Sub-institución / Facultad / Subsede */}
        <div>
          <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
            <GitBranch className="w-3.5 h-3.5 text-teal-400" />
            <span>3. Facultad / ESFM / Subsede:</span>
          </label>
          {selectedRootObj && matchingBranchNodes.length === 0 ? (
            <div className="px-3 py-2 rounded-xl bg-slate-950 border border-emerald-500/30 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span className="truncate font-semibold">
                Sede única ({selectedRootObj.sigla || selectedRootObj.nombre})
              </span>
            </div>
          ) : (
            <AdminSelect
              value={branchFilterId}
              searchable={true}
              searchPlaceholder="Buscar facultad, normal o municipio..."
              onChange={onBranchChange}
              options={branchOptions}
            />
          )}
        </div>
      </div>

      {/* Buscador textual + Botón limpiar */}
      {onSearchChange && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className={`${ADMIN_TOKENS.inputField} pl-8`}
            />
          </div>
          {hasAnyActiveFilter && (
            <button
              type="button"
              onClick={() => {
                onTypeChange('ALL');
                onRootChange('ALL');
                onBranchChange('ALL');
                onSearchChange('');
              }}
              className={ADMIN_TOKENS.btnSecondary}
            >
              <FilterX className="w-3.5 h-3.5 text-rose-400" />
              <span>Limpiar Filtros</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// B. SELECTOR JERÁRQUICO EN CASCADA DE 3 PASOS PARA MODALES (CREAR / EDITAR)
// ============================================================================
interface HierarchyInstitutionPickerProps {
  readonly value: string;
  readonly institutions: ReadonlyArray<InstitutionRecord>;
  readonly institutionTypes?: ReadonlyArray<InstitutionTypeRecord>;
  readonly rootLabel?: string;
  readonly branchLabel?: string;
  readonly rootScopeOptionLabel?: (root: InstitutionRecord) => string;
  readonly onChange: (nextInstitutionId: string) => void;
}

export const HierarchyInstitutionPicker: React.FC<HierarchyInstitutionPickerProps> = ({
  value,
  institutions,
  institutionTypes = [],
  rootLabel = '2. Institución Principal: *',
  branchLabel = '3. Facultad / ESFM / Subsede: *',
  rootScopeOptionLabel = root =>
    `🏛️ Toda la institución matriz (${root.sigla || root.nombre})`,
  onChange
}) => {
  const treeNodes = useMemo(() => buildInstitutionTreeList(institutions), [institutions]);

  const [typeFilterId, setTypeFilterId] = useState<string>('ALL');

  const filteredRoots = useMemo(
    () =>
      treeNodes
        .filter(
          n => n.depth === 0 && doesRootMatchTypeFilter(n.institution.id, typeFilterId, treeNodes)
        )
        .map(n => n.institution),
    [treeNodes, typeFilterId]
  );

  const derivedRootId = useMemo(
    () => resolveRootInstitutionId(value, institutions) || filteredRoots[0]?.id || '',
    [value, institutions, filteredRoots]
  );

  const [selectedRootId, setSelectedRootId] = useState<string>(derivedRootId);

  useEffect(() => {
    const nextRoot = resolveRootInstitutionId(value, institutions);
    if (nextRoot && nextRoot !== selectedRootId) {
      setSelectedRootId(nextRoot);
    }
  }, [value, institutions, selectedRootId]);

  const activeRoot = useMemo(
    () => filteredRoots.find(r => r.id === selectedRootId) || filteredRoots[0],
    [filteredRoots, selectedRootId]
  );

  const descendantsOfActiveRoot = useMemo(() => {
    if (!activeRoot) return [];
    return treeNodes.filter(n => {
      if (n.rootId !== activeRoot.id || n.depth === 0) return false;
      if (typeFilterId === 'FACULTAD' || typeFilterId === 'SEDE_REGIONAL') {
        return n.institution.tipo_institucion === typeFilterId;
      }
      return true;
    });
  }, [treeNodes, activeRoot, typeFilterId]);

  const typeOptions: ReadonlyArray<SelectOptionItem> = useMemo(
    () => [
      { value: 'ALL', label: 'Todos los Tipos' },
      ...institutionTypes.map(t => ({
        value: t.id,
        label: t.nombre,
        badge: t.id
      }))
    ],
    [institutionTypes]
  );

  const rootOptions: ReadonlyArray<SelectOptionItem> = useMemo(
    () =>
      filteredRoots.map(r => ({
        value: r.id,
        label: `🏛️ ${r.sigla ? `${r.sigla} — ` : ''}${r.nombre}`,
        badge: r.departamento,
        searchTerms: `${r.id} ${r.sigla} ${r.nombre} ${r.ciudad_o_municipio} ${r.departamento}`
      })),
    [filteredRoots]
  );

  const branchOptions: ReadonlyArray<SelectOptionItem> = useMemo(() => {
    if (!activeRoot) return [];
    const items: SelectOptionItem[] = [];

    if (typeFilterId !== 'FACULTAD' && typeFilterId !== 'SEDE_REGIONAL') {
      items.push({
        value: activeRoot.id,
        label: rootScopeOptionLabel(activeRoot),
        indentLevel: 0,
        badge: 'MATRIZ',
        searchTerms: `${activeRoot.id} ${activeRoot.sigla} ${activeRoot.nombre} matriz general nacional`
      });
    }

    for (const { institution: inst, depth } of descendantsOfActiveRoot) {
      const prefix = depth === 1 ? '↳ ' : '↳↳ ';
      const siglaPart = inst.sigla ? `${inst.sigla} — ` : '';
      const locationSuffix = inst.ciudad_o_municipio ? ` (${inst.ciudad_o_municipio})` : '';
      items.push({
        value: inst.id,
        label: `${prefix}${siglaPart}${inst.nombre}${locationSuffix}`,
        indentLevel: depth === 1 ? 1 : 2,
        badge:
          inst.tipo_institucion === 'SEDE_REGIONAL'
            ? 'SUBSEDE'
            : inst.tipo_institucion === 'ESCUELA_NORMAL'
            ? 'ESFM'
            : 'FACULTAD',
        searchTerms: `${inst.id} ${inst.sigla} ${inst.nombre} ${inst.ciudad_o_municipio} ${inst.tipo_institucion}`
      });
    }

    return items;
  }, [activeRoot, descendantsOfActiveRoot, rootScopeOptionLabel, typeFilterId]);

  const pickBestNodeForRoot = (nextRootId: string, activeType: string) => {
    const nextDescendants = treeNodes.filter(n => {
      if (n.rootId !== nextRootId || n.depth === 0) return false;
      if (activeType === 'FACULTAD' || activeType === 'SEDE_REGIONAL') {
        return n.institution.tipo_institucion === activeType;
      }
      return true;
    });

    const rootInst = treeNodes.find(n => n.institution.id === nextRootId)?.institution;
    if (
      nextDescendants.length > 0 &&
      (rootInst?.tipo_institucion === 'UNIVERSIDAD' ||
        activeType === 'FACULTAD' ||
        activeType === 'SEDE_REGIONAL')
    ) {
      onChange(nextDescendants[0].institution.id);
      return;
    }
    onChange(nextRootId);
  };

  const handleTypeFilterChange = (nextType: string) => {
    setTypeFilterId(nextType);
    const matching = treeNodes
      .filter(n => n.depth === 0 && doesRootMatchTypeFilter(n.institution.id, nextType, treeNodes))
      .map(n => n.institution);

    const firstRoot = matching[0];
    if (firstRoot) {
      setSelectedRootId(firstRoot.id);
      pickBestNodeForRoot(firstRoot.id, nextType);
    }
  };

  const handleRootChange = (nextRootId: string) => {
    setSelectedRootId(nextRootId);
    pickBestNodeForRoot(nextRootId, typeFilterId);
  };

  if (institutions.length === 0) {
    return (
      <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-500/40 text-amber-200 text-xs">
        No hay instituciones registradas. Crea primero una institución en el Paso 2.
      </div>
    );
  }

  return (
    <div className={`${ADMIN_TOKENS.subSurface} p-3.5 space-y-3`}>
      <div
        className={`grid grid-cols-1 ${
          institutionTypes.length > 0 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
        } gap-3`}
      >
        {institutionTypes.length > 0 && (
          <div>
            <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
              <Tag className="w-3.5 h-3.5 text-cyan-400" />
              <span>1. Filtrar Tipo:</span>
            </label>
            <AdminSelect
              value={typeFilterId}
              searchable={false}
              onChange={handleTypeFilterChange}
              options={typeOptions}
            />
          </div>
        )}

        <div>
          <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
            <Building2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>{rootLabel}</span>
          </label>
          <AdminSelect
            value={activeRoot?.id || ''}
            searchable={true}
            searchPlaceholder="Buscar matriz..."
            onChange={handleRootChange}
            options={rootOptions}
          />
        </div>

        <div>
          <label className="font-bold text-slate-300 flex items-center gap-1.5 mb-1">
            <GitBranch className="w-3.5 h-3.5 text-teal-400" />
            <span>
              {branchLabel}{' '}
              {descendantsOfActiveRoot.length > 0 && (
                <span className="text-[10px] font-mono text-teal-300">
                  ({descendantsOfActiveRoot.length})
                </span>
              )}
            </span>
          </label>

          {descendantsOfActiveRoot.length === 0 && activeRoot ? (
            <div className="px-3 py-2 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
              <span className="truncate font-semibold">
                Sede única: <strong>{activeRoot.sigla || activeRoot.nombre}</strong>
              </span>
            </div>
          ) : (
            <AdminSelect
              value={value || activeRoot?.id || ''}
              searchable={true}
              searchPlaceholder="Buscar facultad, ESFM, UA o municipio..."
              onChange={onChange}
              options={branchOptions}
            />
          )}
        </div>
      </div>
    </div>
  );
};
