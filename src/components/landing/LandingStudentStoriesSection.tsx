import React from 'react';
import { Star, Award, Smartphone, Users } from 'lucide-react';
import { DesignTokens } from '../../styles/designTokens';

interface StudentStory {
  readonly name: string;
  readonly city: string;
  readonly institution: string;
  readonly scoreJump: string;
  readonly avatarEmoji: string;
  readonly quote: string;
}

const STUDENT_STORIES: ReadonlyArray<StudentStory> = [
  {
    name: 'Valeria Choque',
    city: 'La Paz',
    institution: 'Ingresó a ESFM Simón Bolívar',
    scoreJump: '+34 pts en 4 semanas',
    avatarEmoji: '🦅',
    quote:
      'Estudiaba en el teleférico y antes de dormir desde mi celular. El Modo Revancha me hizo dominar Razonamiento Lógico que siempre me costaba.'
  },
  {
    name: 'Diego Morales',
    city: 'Cochabamba',
    institution: 'Ingresó a UMSS Ingeniería',
    scoreJump: '+29 pts en simulacros',
    avatarEmoji: '🚀',
    quote:
      'Los simulacros con reloj me quitaron los nervios del examen real. El diagnóstico por materia me mostró exactamente qué reforzar cada semana.'
  },
  {
    name: 'Camila Rojas',
    city: 'Santa Cruz',
    institution: 'Postulante UAGRM Medicina',
    scoreJump: '86% probabilidad actual',
    avatarEmoji: '⚡',
    quote:
      'Con el Pase hasta Febrero pagué una sola vez por QR desde Yape y en 10 segundos ya tenía todo desbloqueado sin pedir tarjeta a nadie.'
  }
];

export const LandingStudentStoriesSection: React.FC = () => {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
      {/* Galería Visual de Experiencia Estudiantil (Imágenes reales generadas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        <div className={`${DesignTokens.surface.card} rounded-3xl overflow-hidden flex flex-col`}>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
            <img
              src="/images/landing/mobile-study-session.jpg"
              alt="Estudiante practicando simulacros desde su celular con proyectoedu.cloud"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs font-extrabold truncate">Sesiones de 15 minutos en tu celular</span>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-cyan-400/20 text-cyan-300 text-[10px] font-black shrink-0">
                Mobile-First
              </span>
            </div>
          </div>
          <div className="p-5 space-y-1.5">
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              Estudia donde estés, sin cargar libros pesados
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Aprovecha tiempos libres en el bus, en casa o con amigos. Tu progreso, racha y preguntas falladas se sincronizan automáticamente en la nube.
            </p>
          </div>
        </div>

        <div className={`${DesignTokens.surface.card} rounded-3xl overflow-hidden flex flex-col`}>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
            <img
              src="/images/landing/exam-success-celebration.jpg"
              alt="Estudiante boliviano celebrando su ingreso en el campus universitario"
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-3 left-3 right-3 p-3 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-extrabold truncate">Llega al examen con seguridad real</span>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-emerald-400/20 text-emerald-300 text-[10px] font-black shrink-0">
                Meta Febrero
              </span>
            </div>
          </div>
          <div className="p-5 space-y-1.5">
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              El momento de ver tu nombre en la lista de admitidos
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              No llegues a adivinar. Cuando ya superaste el puntaje mínimo en 10 simulacros oficiales, entras al examen tranquilo y enfocado.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonios de Estudiantes */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
            <Users className="w-3.5 h-3.5" />
            <span>Comunidad de postulantes en toda Bolivia</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Estudiantes que ya entrenan con proyectoedu.cloud
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {STUDENT_STORIES.map(story => (
            <div key={story.name} className={`${DesignTokens.surface.card} rounded-3xl p-5 flex flex-col justify-between space-y-4`}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map(n => (
                      <Star key={n} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-black">
                    {story.scoreJump}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  “{story.quote}”
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg shrink-0">
                  {story.avatarEmoji}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-slate-900 dark:text-white truncate">
                    {story.name} · {story.city}
                  </p>
                  <p className="text-[11px] font-semibold text-cyan-700 dark:text-cyan-400 truncate">
                    {story.institution}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
