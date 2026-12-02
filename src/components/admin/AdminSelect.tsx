import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export interface SelectOptionItem {
  readonly value: string;
  readonly label: string;
  readonly searchTerms?: string;
  readonly indentLevel?: 0 | 1 | 2;
  readonly badge?: string;
}

interface AdminSelectProps {
  readonly value: string;
  readonly options: ReadonlyArray<SelectOptionItem>;
  readonly placeholder?: string;
  readonly searchPlaceholder?: string;
  readonly searchable?: boolean;
  readonly disabled?: boolean;
  readonly onChange: (nextValue: string) => void;
}

const AUTO_SEARCH_THRESHOLD = 7;

const normalizeForSearch = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/**
 * Selector desplegable personalizado de alto contraste con buscador instantáneo y soporte de sangría en árbol.
 */
export const AdminSelect: React.FC<AdminSelectProps> = ({
  value,
  options,
  placeholder = 'Seleccionar...',
  searchPlaceholder = 'Buscar por sigla, nombre o código...',
  searchable,
  disabled = false,
  onChange
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isSearchEnabled = searchable ?? options.length >= AUTO_SEARCH_THRESHOLD;

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    if (isSearchEnabled) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, isSearchEnabled]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen]);

  const selectedOption = useMemo(
    () => options.find(opt => opt.value === value),
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return options;
    const needle = normalizeForSearch(trimmed);
    return options.filter(opt => {
      const haystack = normalizeForSearch(
        `${opt.label} ${opt.value} ${opt.badge || ''} ${opt.searchTerms || ''}`
      );
      return haystack.includes(needle);
    });
  }, [options, query]);

  const getIndentClass = (level?: 0 | 1 | 2): string => {
    if (level === 1) return 'pl-6';
    if (level === 2) return 'pl-10';
    return 'pl-3';
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(prev => !prev)}
        className={`w-full px-3 py-2 rounded-xl bg-slate-950 border text-xs font-semibold text-left flex items-center justify-between gap-2 transition-colors disabled:opacity-50 ${
          isOpen
            ? 'border-cyan-400 ring-2 ring-cyan-500/20 text-white'
            : 'border-slate-700 hover:border-slate-500 text-white'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-white' : 'text-slate-400'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-cyan-400 shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 mt-1.5 z-[95] rounded-xl bg-slate-900 border border-cyan-500/50 shadow-2xl overflow-hidden">
          {isSearchEnabled && (
            <div className="p-2 bg-slate-950/95 border-b border-slate-800 sticky top-0 z-10">
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-cyan-400 absolute left-2.5 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-cyan-400 focus:outline-none text-xs text-white placeholder-slate-500"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 text-slate-400 hover:text-white"
                    title="Limpiar búsqueda"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="max-h-60 overflow-y-auto py-1">
            {options.length === 0 ? (
              <div className="px-3 py-2.5 text-xs text-slate-400 italic">
                Sin opciones disponibles
              </div>
            ) : filteredOptions.length === 0 ? (
              <div className="px-3 py-3 text-xs text-slate-400 text-center">
                Sin coincidencias para <strong className="text-cyan-300">"{query}"</strong>
              </div>
            ) : (
              filteredOptions.map(opt => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value || '__empty__'}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={`w-full pr-3 py-2 text-xs text-left flex items-center justify-between gap-2 transition-colors group ${getIndentClass(
                      opt.indentLevel
                    )} ${
                      isSelected
                        ? 'bg-cyan-500/25 text-cyan-200 font-black'
                        : 'text-slate-100 font-semibold hover:bg-cyan-400 hover:text-slate-950'
                    }`}
                  >
                    <span className="truncate flex-1">{opt.label}</span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {opt.badge && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase ${
                            isSelected
                              ? 'bg-cyan-400/20 text-cyan-200'
                              : 'bg-slate-800 text-slate-300 group-hover:bg-slate-950/20 group-hover:text-slate-950'
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-cyan-400 group-hover:text-slate-950 shrink-0" />
                      )}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
