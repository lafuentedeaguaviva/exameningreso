import React, { useState } from 'react';
import { UserProfile, COMPETITIVE_AVATAR_OPTIONS, NICKNAME_MIN_LENGTH, NICKNAME_MAX_LENGTH } from '../../types/user';
import { UserProfileService } from '../../domain/services/userProfileService';
import { BolivianDepartment } from '../../types/admissions';
import { User, Phone, MapPin, School, Save, X, Trophy, ShieldCheck } from 'lucide-react';

interface UserProfileModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly currentProfile: UserProfile;
  readonly onProfileSaved: (updated: UserProfile) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  currentProfile,
  onProfileSaved
}) => {
  const [fullName, setFullName] = useState<string>(currentProfile.fullName);
  const [phoneE164, setPhoneE164] = useState<string>(currentProfile.phoneE164);
  const [department, setDepartment] = useState<BolivianDepartment>(currentProfile.department);
  const [highSchoolName, setHighSchoolName] = useState<string>(currentProfile.highSchoolName || '');
  const [graduationYear, setGraduationYear] = useState<number>(currentProfile.graduationYear || 2024);

  // Identidad Pública Competitiva (Torneos y Salas con Amigos)
  const [nickname, setNickname] = useState<string>(currentProfile.nickname || '');
  const [avatarEmoji, setAvatarEmoji] = useState<string>(currentProfile.avatarEmoji || '🦅');
  const [city, setCity] = useState<string>(
    currentProfile.city || UserProfileService.getDepartmentCapital(currentProfile.department)
  );
  const [showSchoolInRanking, setShowSchoolInRanking] = useState<boolean>(
    currentProfile.showSchoolInRanking !== false
  );

  if (!isOpen) return null;

  const handleDepartmentChange = (newDept: BolivianDepartment) => {
    setDepartment(newDept);
    // Sugerir la capital si el usuario no ha puesto una ciudad personalizada
    if (!city || city === UserProfileService.getDepartmentCapital(department)) {
      setCity(UserProfileService.getDepartmentCapital(newDept));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const initials = fullName
      .trim()
      .split(' ')
      .slice(0, 2)
      .map(n => n[0]?.toUpperCase() || '')
      .join('') || 'ES';

    const cleanNick = UserProfileService.sanitizeNickname(nickname);
    const cleanCity = city.trim() || UserProfileService.getDepartmentCapital(department);

    const updated: UserProfile = {
      ...currentProfile,
      fullName: fullName.trim(),
      phoneE164: phoneE164.trim(),
      department,
      highSchoolName: highSchoolName.trim(),
      graduationYear: Number(graduationYear),
      avatarInitials: initials,
      nickname: cleanNick || undefined,
      avatarEmoji,
      city: cleanCity,
      showSchoolInRanking
    };

    UserProfileService.updateProfile(updated);
    onProfileSaved(updated);
    onClose();
  };

  // Previsualización de la tarjeta pública en el ranking
  const previewNick = nickname.trim() || UserProfileService.sanitizeNickname(fullName.split(' ')[0] || 'Postulante');
  const previewCity = city.trim() || UserProfileService.getDepartmentCapital(department);
  const previewSchool = showSchoolInRanking && highSchoolName.trim() ? highSchoolName.trim() : null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border-t sm:border border-slate-200 dark:border-slate-800 rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-w-lg w-full max-h-[92dvh] overflow-y-auto shadow-2xl space-y-4 animate-sheetUp">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-sm border border-cyan-500/30">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Perfil del Postulante</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Datos personales y avatar para competencias</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* SECCIÓN 1: IDENTIDAD COMPETITIVA PÚBLICA (ARENA Y RANKING) */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-cyan-500/10 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Identidad Pública en Competencias</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="w-3 h-3" />
                <span>Privacidad 100% Protegida</span>
              </span>
            </div>

            {/* Selector de Avatar Emoji */}
            <div>
              <label className="text-slate-700 dark:text-slate-300 block font-bold mb-1.5 flex items-center gap-1">
                <span>Tu Avatar para la Arena:</span>
                <span className="text-base ml-1">{avatarEmoji}</span>
              </label>
              <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5 p-2 rounded-xl bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                {COMPETITIVE_AVATAR_OPTIONS.map(emoji => {
                  const isSelected = avatarEmoji === emoji;
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setAvatarEmoji(emoji)}
                      className={`h-9 rounded-xl text-lg flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950 scale-110 shadow-sm ring-2 ring-amber-500 font-bold'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {emoji}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nickname público */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-700 dark:text-slate-300 block font-bold mb-1">
                  Nick / Pseudónimo en Ranking:
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">{avatarEmoji}</span>
                  <input
                    type="text"
                    maxLength={NICKNAME_MAX_LENGTH}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Ej. Kori_Umsa, Condor99"
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-3.5 py-2 focus:outline-none focus:border-amber-500 font-bold text-xs"
                  />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  De {NICKNAME_MIN_LENGTH} a {NICKNAME_MAX_LENGTH} letras. Opcional.
                </p>
              </div>

              <div>
                <label className="text-slate-700 dark:text-slate-300 block font-bold mb-1">
                  Ciudad / Municipio:
                </label>
                <div className="relative">
                  <MapPin className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Ej. La Paz, El Alto, Quillacollo"
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-3.5 py-2 focus:outline-none focus:border-amber-500 font-medium text-xs"
                  />
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  Aparecerá en el ranking nacional.
                </p>
              </div>
            </div>

            {/* Checkbox mostrar colegio */}
            <label className="flex items-center gap-2 pt-1 text-slate-700 dark:text-slate-300 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showSchoolInRanking}
                onChange={(e) => setShowSchoolInRanking(e.target.checked)}
                className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 rounded-md border-slate-300 dark:border-slate-700"
              />
              <span className="font-semibold text-[11px]">
                Mostrar mi colegio junto a mi puesto en el ranking público
              </span>
            </label>

            {/* Live Preview del Banner Público */}
            <div className="p-2.5 rounded-xl bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 text-xs flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 text-lg flex items-center justify-center shrink-0">
                  {avatarEmoji}
                </span>
                <div className="min-w-0">
                  <strong className="text-slate-900 dark:text-white block text-xs truncate">
                    {previewNick}
                  </strong>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 block truncate">
                    📍 {previewCity} {previewSchool ? `• 🏫 ${previewSchool}` : ''}
                  </span>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[9px] font-black shrink-0">
                Así te verán
              </span>
            </div>
          </div>

          {/* SECCIÓN 2: DATOS PERSONALES Y ACADÉMICOS (PRIVADOS) */}
          <div>
            <label className="text-slate-500 dark:text-slate-400 block font-semibold mb-1">Nombre Completo (Privado para Certificados):</label>
            <div className="relative">
              <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej. Gabriel Mamani Flores"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-3.5 py-2.5 focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-500 dark:text-slate-400 block font-semibold mb-1">WhatsApp (+591) (Privado para Alertas):</label>
            <div className="relative">
              <Phone className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={phoneE164}
                onChange={(e) => setPhoneE164(e.target.value)}
                placeholder="+591 71234567"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-3.5 py-2.5 focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-500 dark:text-slate-400 block font-semibold mb-1">Departamento:</label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
                  value={department}
                  onChange={(e) => handleDepartmentChange(e.target.value as BolivianDepartment)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-2 py-2.5 focus:outline-none focus:border-cyan-500 font-medium text-xs"
                >
                  <option value="LA_PAZ">La Paz</option>
                  <option value="COCHABAMBA">Cochabamba</option>
                  <option value="SANTA_CRUZ">Santa Cruz</option>
                  <option value="ORURO">Oruro</option>
                  <option value="CHUQUISACA">Chuquisaca</option>
                  <option value="POTOSI">Potosí</option>
                  <option value="TARIJA">Tarija</option>
                  <option value="BENI">Beni</option>
                  <option value="PANDO">Pando</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-slate-500 dark:text-slate-400 block font-semibold mb-1">Año de Bachiller:</label>
              <input
                type="number"
                min={2018}
                max={2026}
                value={graduationYear}
                onChange={(e) => setGraduationYear(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-500 dark:text-slate-400 block font-semibold mb-1">Colegio de Egreso / Actual:</label>
            <div className="relative">
              <School className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={highSchoolName}
                onChange={(e) => setHighSchoolName(e.target.value)}
                placeholder="Ej. Colegio San Simón de Ayacucho"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl pl-9 pr-3.5 py-2.5 focus:outline-none focus:border-cyan-500 font-medium"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Guardar Perfil & Avatar</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
