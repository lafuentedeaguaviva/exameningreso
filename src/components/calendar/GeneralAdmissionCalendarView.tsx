import React, { useState } from 'react';
import { BOLIVIAN_ADMISSION_CALENDAR_EVENTS } from '../../data/calendarEvents';
import { InstitutionCategory, BolivianDepartment } from '../../types/admissions';
import { Badge, BadgeVariant } from '../common/Badge';
import {
  Calendar,
  ExternalLink,
  Clock,
  Banknote,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const GeneralAdmissionCalendarView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<InstitutionCategory | 'ALL'>('ALL');
  const [selectedDept, setSelectedDept] = useState<BolivianDepartment | 'ALL'>('ALL');

  const filteredEvents = BOLIVIAN_ADMISSION_CALENDAR_EVENTS.filter(evt => {
    if (selectedCategory !== 'ALL' && evt.category !== selectedCategory) return false;
    if (selectedDept !== 'ALL' && evt.department !== selectedDept && evt.department !== 'NACIONAL') return false;
    return true;
  });

  const getStatusBadge = (status: 'ABIERTO' | 'PROXIMO' | 'CERRADO'): { text: string; variant: BadgeVariant } => {
    switch (status) {
      case 'ABIERTO':
        return { text: 'Convocatoria Abierta', variant: 'green' };
      case 'PROXIMO':
        return { text: 'Próxima Publicación', variant: 'gold' };
      case 'CERRADO':
        return { text: 'Periodo Cerrado', variant: 'gray' };
    }
  };

  return (
    <div className="space-y-5 max-w-6xl mx-auto animate-fadeIn">
      {/* Cabecera Unificada con Filtros Integrados */}
      <header className="relative overflow-hidden p-4 sm:p-7 rounded-3xl selah-card space-y-4">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400" />
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-[11px] font-black uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5" />
              <span>Cronograma Oficial Bolivia 2026 - 2027</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Calendario de Convocatorias y Exámenes
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Plazos oficiales de depósitos, prospectos y fechas de examen para <strong>Universidades CEUB, Normales ESFM, Institutos Militares y Policía UNIPOL</strong>.
            </p>
          </div>

          {/* Filtros Responsivos (2 columnas limpias en móvil) */}
          <div className="w-full lg:w-auto space-y-1.5 shrink-0">
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Filtrar ({filteredEvents.length} convocatorias)</span>
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as InstitutionCategory | 'ALL')}
                className="min-w-0 w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs rounded-2xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-semibold"
              >
                <option value="ALL">Todas las Categorías</option>
                <option value="UNIVERSIDAD_PUBLICA">Universidades CEUB</option>
                <option value="NORMAL_DOCENTE">Normales ESFM</option>
                <option value="INSTITUTO_MILITAR">Fuerzas Armadas</option>
                <option value="SISTEMA_POLICIAL">Policía UNIPOL</option>
              </select>

              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value as BolivianDepartment | 'ALL')}
                className="min-w-0 w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs rounded-2xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-semibold"
              >
                <option value="ALL">Todo el País</option>
                <option value="LA_PAZ">La Paz</option>
                <option value="COCHABAMBA">Cochabamba</option>
                <option value="SANTA_CRUZ">Santa Cruz</option>
                <option value="ORURO">Oruro</option>
                <option value="CHUQUISACA">Chuquisaca</option>
                <option value="POTOSI">Potosí</option>
                <option value="TARIJA">Tarija</option>
                <option value="NACIONAL">Convocatorias Nacionales</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Tarjetas de Convocatorias */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.map(evt => {
          const statusInfo = getStatusBadge(evt.status);

          return (
            <article
              key={evt.id}
              className="p-4 sm:p-5 rounded-3xl selah-card hover:border-cyan-400/60 transition-all flex flex-col justify-between space-y-3.5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-xl bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 text-xs font-black tracking-wide">
                        {evt.institutionAcronym}
                      </span>
                      <Badge text={statusInfo.text} variant={statusInfo.variant} />
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block truncate">
                      {evt.institutionName}
                    </span>
                  </div>

                  <a
                    href={evt.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-xs font-bold inline-flex items-center gap-1 shrink-0 transition-colors"
                  >
                    <span>Web</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mb-1 leading-snug">
                    {evt.eventTitle}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {evt.keyAdvisory}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <Clock className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Examen</span>
                    <strong className="text-slate-900 dark:text-slate-100 font-bold truncate block">
                      {evt.estimatedMonth}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-2 min-w-0">
                  <Banknote className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Valores</span>
                    <strong className="text-emerald-700 dark:text-emerald-300 font-black block">
                      Bs. {evt.registrationFeeBOB.toFixed(0)}
                    </strong>
                  </div>
                </div>

                <div className="col-span-2 sm:col-span-1 flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <div className="min-w-0">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Depósito</span>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold truncate block" title={evt.bankDepositInfo}>
                      {evt.bankDepositInfo}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
