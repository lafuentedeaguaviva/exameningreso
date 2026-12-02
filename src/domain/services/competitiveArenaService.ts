import { supabaseWrapper } from '../../infrastructure/supabase/supabaseClient';
import { QuestionCanonical } from '../../types/questions';
import { UserProfile } from '../../types/user';
import { SelectedCareerTarget } from '../../types/admissions';
import { AcademicSearchService } from './academicSearchService';
import { UserProfileService } from './userProfileService';
import { ExamEngine } from '../exam/examEngine';
import { GOLDEN_SEED_QUESTIONS } from '../../data/seedQuestions';
import { defaultQuestionRepository } from '../../infrastructure/repositories/SupabaseQuestionRepository';

export type CompetitiveEventType = 'ARENA_NACIONAL' | 'SALA_CODIGO_AMIGOS';
export type TournamentLivePhase = 'SALA_ESPERA' | 'EN_VIVO' | 'FINALIZADO';

export interface CompetitiveEventItem {
  readonly id: string;
  readonly roomCode: string | null;
  readonly eventType: CompetitiveEventType;
  readonly title: string;
  readonly institutionAcronym: string;
  readonly careerId: string;
  readonly careerName: string;
  readonly availableSeats: number;
  readonly questionCount: number;
  readonly durationMinutes: number;
  readonly startsAtMs: number;
  readonly closesAtMs: number;
  readonly editionLabel: string;
}

export interface CompetitiveLeaderboardEntry {
  readonly id: string;
  readonly eventId: string;
  readonly publicAlias: string;
  readonly avatarInitials: string;
  readonly avatarEmoji?: string;
  readonly nickname?: string;
  readonly city?: string;
  readonly highSchool?: string;
  readonly department: string;
  readonly correctCount: number;
  readonly totalQuestions: number;
  readonly scoreOutOf100: number;
  readonly timeSpentSeconds: number;
  readonly isCurrentUser?: boolean;
  readonly submittedAtIso: string;
}

const LOCAL_ROOMS_KEY = 'selah_competitive_rooms_v2';
const LOCAL_ENTRIES_KEY = 'selah_competitive_entries_v2';
const LOCAL_REGISTRATIONS_KEY = 'selah_competitive_registrations_v1';

// Hora oficial de Bolivia: UTC-4 (sin horario de verano)
const BOLIVIA_OFFSET_MS = -4 * 60 * 60 * 1000;

/**
 * Calcula la ventana exacta del Torneo Nacional: TODOS LOS DOMINGOS A LAS 9:00 PM (21:00 hrs Hora Bolivia UTC-4).
 * - Si ahora mismo estamos en Domingo entre 21:00 y (21:00 + duración), devuelve esa ventana EN VIVO.
 * - Si ya pasó el cierre de este Domingo, devuelve el próximo Domingo 21:00 (y también permite consultar el acta del Domingo anterior).
 */
export function getSunday9PmBoliviaWindow(
  durationMinutes: number,
  nowMs: number = Date.now(),
  mode: 'CURRENT_OR_NEXT' | 'LAST_FINISHED' = 'CURRENT_OR_NEXT'
): { startsAtMs: number; closesAtMs: number; editionLabel: string } {
  const boliviaNow = new Date(nowMs + BOLIVIA_OFFSET_MS);
  const utcDay = boliviaNow.getUTCDay(); // 0 = Domingo, 1 = Lunes ... 6 = Sábado

  // Construir el Domingo de esta semana a las 21:00:00 en reloj de Bolivia
  const daysUntilSunday = utcDay === 0 ? 0 : 7 - utcDay;
  const candidateBolivia = new Date(
    Date.UTC(
      boliviaNow.getUTCFullYear(),
      boliviaNow.getUTCMonth(),
      boliviaNow.getUTCDate() + daysUntilSunday,
      21,
      0,
      0,
      0
    )
  );

  let startsAtUtcMs = candidateBolivia.getTime() - BOLIVIA_OFFSET_MS;
  let closesAtUtcMs = startsAtUtcMs + durationMinutes * 60 * 1000;

  if (mode === 'LAST_FINISHED') {
    // Si hoy es Domingo y ya cerró el de hoy (> 21:35), el último finalizado es hoy; si no, hace 7 días
    if (utcDay === 0 && nowMs >= closesAtUtcMs) {
      // se queda en el de hoy que acaba de cerrar
    } else {
      const prevDays = utcDay === 0 ? 7 : utcDay;
      const prevSundayBolivia = new Date(
        Date.UTC(
          boliviaNow.getUTCFullYear(),
          boliviaNow.getUTCMonth(),
          boliviaNow.getUTCDate() - prevDays,
          21,
          0,
          0,
          0
        )
      );
      startsAtUtcMs = prevSundayBolivia.getTime() - BOLIVIA_OFFSET_MS;
      closesAtUtcMs = startsAtUtcMs + durationMinutes * 60 * 1000;
    }
  } else {
    // Si hoy es Domingo y ya pasó el cierre de las 21:35, programar automáticamente el próximo Domingo 21:00
    if (nowMs >= closesAtUtcMs) {
      startsAtUtcMs += 7 * 24 * 60 * 60 * 1000;
      closesAtUtcMs = startsAtUtcMs + durationMinutes * 60 * 1000;
    }
  }

  const labelDate = new Date(startsAtUtcMs + BOLIVIA_OFFSET_MS);
  const formatted = labelDate.toLocaleDateString('es-BO', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  });

  return {
    startsAtMs: startsAtUtcMs,
    closesAtMs: closesAtUtcMs,
    editionLabel: `${formatted} • 21:00 hrs (9:00 PM Bolivia)`
  };
}

export function resolveTournamentPhase(
  event: Pick<CompetitiveEventItem, 'startsAtMs' | 'closesAtMs'>,
  nowMs: number = Date.now()
): TournamentLivePhase {
  if (nowMs < event.startsAtMs) return 'SALA_ESPERA';
  if (nowMs < event.closesAtMs) return 'EN_VIVO';
  return 'FINALIZADO';
}

const BASE_NATIONAL_TEMPLATES = [
  {
    baseId: 'torneo-nal-esfm-abierto',
    title: 'Gran Simulacro Nacional ESFM — Disputa de 30 Cupos Oficiales',
    institutionAcronym: 'ESFM',
    careerId: 'esfm-primaria-secundaria',
    careerName: 'Licenciatura ESFM (Primaria / Secundaria)',
    availableSeats: 30,
    questionCount: 20,
    durationMinutes: 35
  },
  {
    baseId: 'torneo-nal-umsa-med',
    title: 'Arena Nacional Medicina UMSA (FMENT) — Escalafón Top 80 Cupos',
    institutionAcronym: 'UMSA',
    careerId: 'umsa-medicina',
    careerName: 'Medicina (FMENT - UMSA)',
    availableSeats: 80,
    questionCount: 20,
    durationMinutes: 35
  },
  {
    baseId: 'torneo-nal-umsa-ing',
    title: 'Arena Nacional Ingeniería UMSA (FNI) — Escalafón Top 60 Cupos',
    institutionAcronym: 'UMSA',
    careerId: 'umsa-ingenieria-civil',
    careerName: 'Ingeniería (FNI - UMSA)',
    availableSeats: 60,
    questionCount: 20,
    durationMinutes: 40
  },
  {
    baseId: 'torneo-nal-uagrm-psa',
    title: 'Simulacro Abierto PSA UAGRM Salud — Top 75 Cupos',
    institutionAcronym: 'UAGRM',
    careerId: 'uagrm-medicina',
    careerName: 'Ciencias de la Salud (PSA UAGRM)',
    availableSeats: 75,
    questionCount: 20,
    durationMinutes: 35
  },
  {
    baseId: 'torneo-nal-anapol-colmil',
    title: 'Escalafón Nacional ANAPOL / COLMIL — Cuadro de Honor Top 50',
    institutionAcronym: 'UNIPOL / FF.AA.',
    careerId: 'anapol-oficial-policia',
    careerName: 'Ciencias Policiales y Militares',
    availableSeats: 50,
    questionCount: 20,
    durationMinutes: 35
  }
] as const;

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function generateBaselineCohortForEvent(event: CompetitiveEventItem): CompetitiveLeaderboardEntry[] {
  if (event.eventType === 'SALA_CODIGO_AMIGOS') {
    return [];
  }
  const seed = hashSeed(`${event.id}-${event.startsAtMs}`);
  const sampleCompetitors = [
    { nick: 'CondorAndino', emoji: '🦅', city: 'La Paz', school: 'Col. San Calixto', dept: 'LA_PAZ', initials: 'CA' },
    { nick: 'AuraTitikaka', emoji: '🦙', city: 'Copacabana', school: 'Col. José Ballivián', dept: 'LA_PAZ', initials: 'AT' },
    { nick: 'ValleFighter', emoji: '⚡', city: 'Cochabamba', school: 'Col. San Agustín', dept: 'COCHABAMBA', initials: 'VF' },
    { nick: 'JaguarCambia', emoji: '🐆', city: 'Santa Cruz', school: 'Col. La Salle', dept: 'SANTA_CRUZ', initials: 'JC' },
    { nick: 'MineroFiel', emoji: '🔥', city: 'Oruro', school: 'Col. Simón Bolívar', dept: 'ORURO', initials: 'MF' },
    { nick: 'SucrenseReal', emoji: '🏛️', city: 'Sucre', school: 'Col. Junín', dept: 'CHUQUISACA', initials: 'SR' },
    { nick: 'CerroRico', emoji: '🏔️', city: 'Potosí', school: 'Col. Pichincha', dept: 'POTOSI', initials: 'CR' },
    { nick: 'ChapacoGenius', emoji: '🎯', city: 'Tarija', school: 'Col. San Bernardo', dept: 'TARIJA', initials: 'CG' },
    { nick: 'MoxosNova', emoji: '🐉', city: 'Trinidad', school: 'Col. La Palmera', dept: 'BENI', initials: 'MN' },
    { nick: 'AmazonHero', emoji: '🏹', city: 'Cobija', school: 'Col. Héroes de la Distancia', dept: 'PANDO', initials: 'AH' },
    { nick: 'ElAlteñoPro', emoji: '🚀', city: 'El Alto', school: 'Col. Brasilia', dept: 'LA_PAZ', initials: 'EP' },
    { nick: 'BioDocUMSA', emoji: '🧠', city: 'La Paz', school: 'Col. Ayacucho', dept: 'LA_PAZ', initials: 'BD' }
  ];

  return sampleCompetitors.map((item, idx) => {
    const rawCorrect = Math.max(
      8,
      Math.min(event.questionCount, event.questionCount - Math.floor(((seed + idx * 5) % 10)))
    );
    const score = Number(((rawCorrect / event.questionCount) * 100).toFixed(1));
    const timeSec = 640 + ((seed + idx * 131) % 760);
    return {
      id: `cohort-${event.id}-${idx}`,
      eventId: event.id,
      publicAlias: item.nick,
      avatarInitials: item.initials,
      avatarEmoji: item.emoji,
      nickname: item.nick,
      city: item.city,
      highSchool: item.school,
      department: item.dept,
      correctCount: rawCorrect,
      totalQuestions: event.questionCount,
      scoreOutOf100: score,
      timeSpentSeconds: timeSec,
      isCurrentUser: false,
      submittedAtIso: new Date(event.startsAtMs + timeSec * 1000).toISOString()
    };
  });
}

export class CompetitiveArenaService {
  public static sortLeaderboard(
    entries: ReadonlyArray<CompetitiveLeaderboardEntry>
  ): ReadonlyArray<CompetitiveLeaderboardEntry> {
    return [...entries].sort((a, b) => {
      if (b.scoreOutOf100 !== a.scoreOutOf100) {
        return b.scoreOutOf100 - a.scoreOutOf100;
      }
      return a.timeSpentSeconds - b.timeSpentSeconds;
    });
  }

  public static getRegisteredEventIds(): ReadonlyArray<string> {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(LOCAL_REGISTRATIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  public static toggleRegistration(eventId: string): ReadonlyArray<string> {
    const set = new Set(this.getRegisteredEventIds());
    if (set.has(eventId)) {
      set.delete(eventId);
    } else {
      set.add(eventId);
    }
    const next = Array.from(set);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(LOCAL_REGISTRATIONS_KEY, JSON.stringify(next));
      } catch {
        // ignore quota
      }
    }
    return next;
  }

  private static getLocalRooms(): CompetitiveEventItem[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(LOCAL_ROOMS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private static saveLocalRoom(room: CompetitiveEventItem): void {
    const all = [room, ...this.getLocalRooms().filter(r => r.id !== room.id)].slice(0, 30);
    try {
      localStorage.setItem(LOCAL_ROOMS_KEY, JSON.stringify(all));
    } catch {
      // ignore quota
    }
  }

  public static getLocalEntries(): CompetitiveLeaderboardEntry[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(LOCAL_ENTRIES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private static saveLocalEntry(entry: CompetitiveLeaderboardEntry): void {
    const others = this.getLocalEntries().filter(
      e => !(e.eventId === entry.eventId && e.isCurrentUser)
    );
    try {
      localStorage.setItem(LOCAL_ENTRIES_KEY, JSON.stringify([entry, ...others]));
    } catch {
      // ignore quota
    }
  }

  public static hasUserSubmittedEvent(eventId: string): CompetitiveLeaderboardEntry | undefined {
    return this.getLocalEntries().find(e => e.eventId === eventId && e.isCurrentUser);
  }

  public static buildEventForSavedCareer(
    careerTarget: SelectedCareerTarget,
    edition: 'CURRENT_OR_NEXT' | 'LAST_FINISHED',
    nowMs: number = Date.now()
  ): CompetitiveEventItem {
    // Si coincide con una plantilla semilla conocida, preservar su baseId exacto para cruzar con semillas SQL
    const matchedTemplate = BASE_NATIONAL_TEMPLATES.find(
      t => t.careerId === careerTarget.careerId
    );
    const baseId = matchedTemplate ? matchedTemplate.baseId : `torneo-nal-${careerTarget.careerId}`;
    const seats = matchedTemplate
      ? matchedTemplate.availableSeats
      : careerTarget.cutoffScore >= 70
      ? 50
      : 60;
    const durationMinutes = matchedTemplate ? matchedTemplate.durationMinutes : 35;
    const questionCount = matchedTemplate ? matchedTemplate.questionCount : 20;

    const win = getSunday9PmBoliviaWindow(durationMinutes, nowMs, edition);
    const suffix = edition === 'LAST_FINISHED' ? 'acta-anterior' : 'proximo-domingo';

    return {
      id: `${baseId}-${suffix}`,
      roomCode: null,
      eventType: 'ARENA_NACIONAL',
      title: `Arena Nacional ${careerTarget.institutionAcronym} — ${careerTarget.careerName}`,
      institutionAcronym: careerTarget.institutionAcronym,
      careerId: careerTarget.careerId,
      careerName: careerTarget.careerName,
      availableSeats: seats,
      questionCount,
      durationMinutes,
      startsAtMs: win.startsAtMs,
      closesAtMs: win.closesAtMs,
      editionLabel: win.editionLabel
    };
  }

  public static buildNationalEventsForEdition(
    edition: 'CURRENT_OR_NEXT' | 'LAST_FINISHED',
    nowMs: number = Date.now()
  ): ReadonlyArray<CompetitiveEventItem> {
    return BASE_NATIONAL_TEMPLATES.map(tpl => {
      const win = getSunday9PmBoliviaWindow(tpl.durationMinutes, nowMs, edition);
      const suffix = edition === 'LAST_FINISHED' ? 'acta-anterior' : 'proximo-domingo';
      return {
        id: `${tpl.baseId}-${suffix}`,
        roomCode: null,
        eventType: 'ARENA_NACIONAL',
        title: tpl.title,
        institutionAcronym: tpl.institutionAcronym,
        careerId: tpl.careerId,
        careerName: tpl.careerName,
        availableSeats: tpl.availableSeats,
        questionCount: tpl.questionCount,
        durationMinutes: tpl.durationMinutes,
        startsAtMs: win.startsAtMs,
        closesAtMs: win.closesAtMs,
        editionLabel: win.editionLabel
      };
    });
  }

  /**
   * Lista torneos filtrados:
   * - 'MY_CAREERS': SOLO las carreras donde está postulando el estudiante (Mis Carreras) + sus Salas con Código.
   * - 'OTHER_CAREERS': Otras carreras nacionales (modo espectador para curiosear rankings).
   */
  public static async listEvents(
    edition: 'CURRENT_OR_NEXT' | 'LAST_FINISHED' = 'CURRENT_OR_NEXT',
    options?: {
      readonly savedCareers?: ReadonlyArray<SelectedCareerTarget>;
      readonly activeCareerId?: string;
      readonly scope?: 'MY_CAREERS' | 'OTHER_CAREERS';
    }
  ): Promise<ReadonlyArray<CompetitiveEventItem>> {
    const scope = options?.scope || 'MY_CAREERS';
    const savedCareers =
      options?.savedCareers !== undefined
        ? options.savedCareers
        : AcademicSearchService.getSavedCareersList();
    const savedIds = new Set(savedCareers.map(c => c.careerId));

    if (scope === 'OTHER_CAREERS') {
      const showcase = this.buildNationalEventsForEdition(edition);
      return showcase.filter(ev => !savedIds.has(ev.careerId));
    }

    // Ordenar Mis Carreras poniendo primero la Carrera Activa actual
    const orderedSaved = [...savedCareers].sort((a, b) => {
      if (a.careerId === options?.activeCareerId) return -1;
      if (b.careerId === options?.activeCareerId) return 1;
      return 0;
    });

    const myNationalEvents = orderedSaved.map(sc =>
      this.buildEventForSavedCareer(sc, edition)
    );

    if (edition === 'LAST_FINISHED') {
      return myNationalEvents;
    }

    const localRooms = this.getLocalRooms();
    return [...localRooms, ...myNationalEvents];
  }

  public static async createFriendRoom(params: {
    readonly title: string;
    readonly institutionAcronym: string;
    readonly careerId: string;
    readonly careerName: string;
    readonly questionCount: number;
    readonly startDelayMinutes: number;
  }): Promise<CompetitiveEventItem> {
    const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
    const roomCode = `SALA-${randomPart}`;
    const durationMinutes = Math.max(15, Math.round(params.questionCount * 1.5));
    const startsAtMs = Date.now() + Math.max(0, params.startDelayMinutes) * 60 * 1000;
    const closesAtMs = startsAtMs + durationMinutes * 60 * 1000;

    const startTimeStr = new Date(startsAtMs).toLocaleTimeString('es-BO', {
      hour: '2-digit',
      minute: '2-digit'
    });

    const newRoom: CompetitiveEventItem = {
      id: `room-${roomCode.toLowerCase()}`,
      roomCode,
      eventType: 'SALA_CODIGO_AMIGOS',
      title: params.title.trim() || `Duelo de Estudio — ${params.careerName}`,
      institutionAcronym: params.institutionAcronym,
      careerId: params.careerId,
      careerName: params.careerName,
      availableSeats: 3,
      questionCount: params.questionCount,
      durationMinutes,
      startsAtMs,
      closesAtMs,
      editionLabel:
        params.startDelayMinutes === 0
          ? 'Largada inmediata sincronizada'
          : `Largada sincronizada hoy ${startTimeStr}`
    };

    this.saveLocalRoom(newRoom);

    const client = supabaseWrapper.getClient();
    if (client && supabaseWrapper.hasActiveConnection()) {
      try {
        await client.from('eventos_simulacro_competitivo').upsert({
          id: newRoom.id,
          codigo_sala: newRoom.roomCode,
          tipo_evento: 'SALA_CODIGO_AMIGOS',
          titulo: newRoom.title,
          carrera_id: null,
          cupos_habilitados: newRoom.availableSeats,
          cantidad_preguntas: newRoom.questionCount,
          duracion_minutos: newRoom.durationMinutes,
          fecha_inicio: new Date(startsAtMs).toISOString(),
          fecha_cierre: new Date(closesAtMs).toISOString(),
          estado: params.startDelayMinutes === 0 ? 'ABIERTO' : 'PROGRAMADO'
        });
      } catch {
        // Mantener sala local si no hay red
      }
    }

    return newRoom;
  }

  public static async joinRoomByCode(rawCode: string): Promise<CompetitiveEventItem | null> {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) return null;
    const normalizedCode = clean.startsWith('SALA-') ? clean : `SALA-${clean}`;

    const localMatch = this.getLocalRooms().find(r => r.roomCode === normalizedCode);
    if (localMatch) return localMatch;

    const client = supabaseWrapper.getClient();
    if (client && supabaseWrapper.hasActiveConnection()) {
      try {
        const { data } = await client
          .from('eventos_simulacro_competitivo')
          .select('*')
          .eq('codigo_sala', normalizedCode)
          .maybeSingle();

        if (data) {
          const startsAtMs = data.fecha_inicio ? new Date(data.fecha_inicio).getTime() : Date.now();
          const duration = Number(data.duracion_minutos || 25);
          const closesAtMs = data.fecha_cierre
            ? new Date(data.fecha_cierre).getTime()
            : startsAtMs + duration * 60 * 1000;

          const found: CompetitiveEventItem = {
            id: data.id,
            roomCode: data.codigo_sala,
            eventType: 'SALA_CODIGO_AMIGOS',
            title: data.titulo,
            institutionAcronym: 'SALA',
            careerId: data.carrera_id || 'general',
            careerName: data.titulo,
            availableSeats: Number(data.cupos_habilitados || 3),
            questionCount: Number(data.cantidad_preguntas || 15),
            durationMinutes: duration,
            startsAtMs,
            closesAtMs,
            editionLabel: `Sala Sincronizada ${data.codigo_sala}`
          };
          this.saveLocalRoom(found);
          return found;
        }
      } catch {
        // continuar a sala determinista offline
      }
    }

    const now = Date.now();
    const deterministicRoom: CompetitiveEventItem = {
      id: `room-${normalizedCode.toLowerCase()}`,
      roomCode: normalizedCode,
      eventType: 'SALA_CODIGO_AMIGOS',
      title: `Sala Sincronizada ${normalizedCode}`,
      institutionAcronym: 'DUELO',
      careerId: 'general',
      careerName: 'Pliego Común por Código',
      availableSeats: 3,
      questionCount: 15,
      durationMinutes: 22,
      startsAtMs: now,
      closesAtMs: now + 22 * 60 * 1000,
      editionLabel: `Sala Activa ${normalizedCode}`
    };
    this.saveLocalRoom(deterministicRoom);
    return deterministicRoom;
  }

  public static async getSealedQuestionsForEvent(
    event: CompetitiveEventItem
  ): Promise<ReadonlyArray<QuestionCanonical>> {
    const pool = await defaultQuestionRepository.query({ limit: 120 });
    const baseBank = pool.length >= event.questionCount ? [...pool] : [...GOLDEN_SEED_QUESTIONS];

    // Alinear el pliego exactamente a las materias oficiales de la carrera del evento (cero preguntas ajenas)
    let source: QuestionCanonical[] = baseBank;
    if (event.careerId && event.careerId !== 'general') {
      const resolved = AcademicSearchService.resolveCareerAndInstitution(event.careerId);
      const calibratedSession = ExamEngine.createSession(resolved.career, baseBank);
      if (calibratedSession.questions.length > 0) {
        source = [...calibratedSession.questions];
      }
      // Limpiar borrador temporal que ExamEngine guarda por defecto
      ExamEngine.clearStorage();
    }

    const seed = hashSeed(`${event.roomCode || event.id}-${event.startsAtMs}`);
    const ordered = [...source].sort((a, b) => {
      const ha = hashSeed(`${seed}-${a.id}`);
      const hb = hashSeed(`${seed}-${b.id}`);
      return ha - hb;
    });

    return ordered.slice(0, event.questionCount);
  }

  public static async getLeaderboardForEvent(
    event: CompetitiveEventItem
  ): Promise<ReadonlyArray<CompetitiveLeaderboardEntry>> {
    const localForEvent = this.getLocalEntries().filter(e => e.eventId === event.id);
    const baseline = generateBaselineCohortForEvent(event);
    const dbEventId = event.id.replace(/-(proximo-domingo|acta-anterior)$/, '');
    const client = supabaseWrapper.getClient();

    if (client && supabaseWrapper.hasActiveConnection()) {
      try {
        const { data, error } = await client
          .from('participaciones_simulacro_competitivo')
          .select('*')
          .eq('evento_id', dbEventId)
          .order('puntaje_sobre_100', { ascending: false })
          .order('tiempo_empleado_segundos', { ascending: true })
          .limit(100);

        if (!error && Array.isArray(data) && data.length > 0) {
          const cloudEntries: CompetitiveLeaderboardEntry[] = data.map((row: any) => ({
            id: row.id,
            eventId: event.id,
            publicAlias: row.alias_publico,
            avatarInitials: row.iniciales_avatar || 'ST',
            avatarEmoji: row.avatar_emoji || '🦅',
            nickname: row.alias_publico,
            city: row.ciudad || row.departamento?.replace('_', ' ') || 'Bolivia',
            highSchool: row.colegio || undefined,
            department: row.departamento || 'BOLIVIA',
            correctCount: Number(row.aciertos || 0),
            totalQuestions: Number(row.total_preguntas || event.questionCount),
            scoreOutOf100: Number(row.puntaje_sobre_100 || 0),
            timeSpentSeconds: Number(row.tiempo_empleado_segundos || 0),
            isCurrentUser: localForEvent.some(le => le.publicAlias === row.alias_publico),
            submittedAtIso: row.fecha_entrega || new Date().toISOString()
          }));
          return this.sortLeaderboard([...cloudEntries, ...baseline]);
        }
      } catch {
        // Fallback local
      }
    }

    return this.sortLeaderboard([...localForEvent, ...baseline]);
  }

  public static async submitParticipation(params: {
    readonly event: CompetitiveEventItem;
    readonly userProfile: UserProfile;
    readonly correctCount: number;
    readonly totalQuestions: number;
    readonly timeSpentSeconds: number;
  }): Promise<ReadonlyArray<CompetitiveLeaderboardEntry>> {
    const scoreOutOf100 = Number(
      ((params.correctCount / Math.max(1, params.totalQuestions)) * 100).toFixed(1)
    );
    const identity = UserProfileService.buildCompetitiveIdentity(params.userProfile);

    const entry: CompetitiveLeaderboardEntry = {
      id: `part-${Date.now()}`,
      eventId: params.event.id,
      publicAlias: identity.nickname,
      avatarInitials: params.userProfile.avatarInitials || 'ST',
      avatarEmoji: identity.avatarEmoji,
      nickname: identity.nickname,
      city: identity.city,
      highSchool: identity.highSchool || undefined,
      department: params.userProfile.department,
      correctCount: params.correctCount,
      totalQuestions: params.totalQuestions,
      scoreOutOf100,
      timeSpentSeconds: Math.max(5, params.timeSpentSeconds),
      isCurrentUser: true,
      submittedAtIso: new Date().toISOString()
    };

    this.saveLocalEntry(entry);

    const dbEventId = params.event.id.replace(/-(proximo-domingo|acta-anterior)$/, '');
    const client = supabaseWrapper.getClient();
    if (client && supabaseWrapper.hasActiveConnection()) {
      try {
        // Garantizar que el evento exista en Supabase (para cualquier carrera de las 89 oficiales) antes de insertar la participación
        await client.from('eventos_simulacro_competitivo').upsert(
          {
            id: dbEventId,
            codigo_sala: params.event.roomCode,
            tipo_evento: params.event.eventType,
            titulo: params.event.title,
            carrera_id: null,
            cupos_habilitados: params.event.availableSeats,
            cantidad_preguntas: params.event.questionCount,
            duracion_minutos: params.event.durationMinutes,
            fecha_inicio: new Date(params.event.startsAtMs).toISOString(),
            fecha_cierre: new Date(params.event.closesAtMs).toISOString(),
            estado: 'ABIERTO'
          },
          { onConflict: 'id' }
        );

        await client.from('participaciones_simulacro_competitivo').insert({
          evento_id: dbEventId,
          usuario_id: null,
          alias_publico: entry.publicAlias,
          iniciales_avatar: entry.avatarInitials,
          avatar_emoji: entry.avatarEmoji,
          ciudad: entry.city,
          colegio: entry.highSchool,
          departamento: entry.department,
          aciertos: entry.correctCount,
          total_preguntas: entry.totalQuestions,
          puntaje_sobre_100: entry.scoreOutOf100,
          tiempo_empleado_segundos: entry.timeSpentSeconds,
          dentro_de_cupo: scoreOutOf100 >= 65
        });
      } catch {
        // Guardado local ya asegurado
      }
    }

    return this.getLeaderboardForEvent(params.event);
  }
}
