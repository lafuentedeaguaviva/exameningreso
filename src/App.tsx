import { Suspense, lazy, useEffect, useState } from 'react';
import { Sidebar, ActiveNavView, WorkspaceTab } from './components/layout/Sidebar';
import { UserProfileModal } from './components/profile/UserProfileModal';
import { SettingsModal } from './components/settings/SettingsModal';
import { SettingsService } from './domain/services/settingsService';
import { UserProfileService } from './domain/services/userProfileService';
import { scopedUserKey, setActiveScopeUserName } from './domain/services/userSessionScope';
import { UserProfile } from './types/user';
import { SelectedCareerTarget } from './types/admissions';
import { AcademicSearchService } from './domain/services/academicSearchService';
import { ProgressHistoryService } from './domain/services/progressHistoryService';
import { useTheme } from './domain/theme/ThemeContext';

import { CareerDetailWorkspaceView } from './components/catalog/CareerDetailWorkspaceView';
import { ExamRunnerView } from './components/exam/ExamRunnerView';
import { ExamResultsView } from './components/exam/ExamResultsView';
import { LandingPageView } from './components/landing/LandingPageView';
import { AuthModal, AuthModalMode } from './components/auth/AuthModal';
import { PasswordRecoveryModal } from './components/auth/PasswordRecoveryModal';
import { getSitePortalConfig } from './config/sitePortalConfig';
import { FreemiumPaywallModal } from './components/subscription/DayOneTrialBannerAndPaywallModal';
import { RoleViewSwitcherBar } from './components/layout/RoleViewSwitcherBar';

const AcademicExplorerView = lazy(() =>
  import('./components/catalog/AcademicExplorerView').then(m => ({
    default: m.AcademicExplorerView
  }))
);
const CampsWorkspaceView = lazy(() =>
  import('./components/camps/CampsWorkspaceView').then(m => ({
    default: m.CampsWorkspaceView
  }))
);
const GeneralAdmissionCalendarView = lazy(() =>
  import('./components/calendar/GeneralAdmissionCalendarView').then(m => ({
    default: m.GeneralAdmissionCalendarView
  }))
);
const CompetitiveArenaView = lazy(() =>
  import('./components/arena/CompetitiveArenaView').then(m => ({
    default: m.CompetitiveArenaView
  }))
);
const AdminDashboardView = lazy(() =>
  import('./components/admin/AdminDashboardView').then(m => ({
    default: m.AdminDashboardView
  }))
);
const PlansAndQrCheckoutView = lazy(() =>
  import('./components/subscription/PlansAndQrCheckoutView').then(m => ({
    default: m.PlansAndQrCheckoutView
  }))
);
const PeriodicTableModal = lazy(() =>
  import('./components/chemistry/PeriodicTableModal').then(m => ({
    default: m.PeriodicTableModal
  }))
);
const AnatomyAtlasModal = lazy(() =>
  import('./components/biology/AnatomyAtlasModal').then(m => ({
    default: m.AnatomyAtlasModal
  }))
);
const StudyToolkitHubModal = lazy(() =>
  import('./components/tools/StudyToolkitHubModal').then(m => ({
    default: m.StudyToolkitHubModal
  }))
);
const SubjectPocketToolModal = lazy(() =>
  import('./components/tools/SubjectPocketToolModal').then(m => ({
    default: m.SubjectPocketToolModal
  }))
);
const TouchScratchpadModal = lazy(() =>
  import('./components/tools/TouchScratchpadModal').then(m => ({
    default: m.TouchScratchpadModal
  }))
);
const FractionDecimalPainterModal = lazy(() =>
  import('./components/tools/FractionDecimalPainterModal').then(m => ({
    default: m.FractionDecimalPainterModal
  }))
);
const MetricStairsInteractiveModal = lazy(() =>
  import('./components/tools/MetricStairsInteractiveModal').then(m => ({
    default: m.MetricStairsInteractiveModal
  }))
);
const EquationBalanceGameModal = lazy(() =>
  import('./components/tools/EquationBalanceGameModal').then(m => ({
    default: m.EquationBalanceGameModal
  }))
);
const MathBlitz60GameModal = lazy(() =>
  import('./components/tools/MathBlitz60GameModal').then(m => ({
    default: m.MathBlitz60GameModal
  }))
);
const VerticalMathTrainerModal = lazy(() =>
  import('./components/tools/VerticalMathTrainerModal').then(m => ({
    default: m.VerticalMathTrainerModal
  }))
);
const GeometryVisualCalculatorModal = lazy(() =>
  import('./components/tools/GeometryVisualCalculatorModal').then(m => ({
    default: m.GeometryVisualCalculatorModal
  }))
);
const TrigUnitCircleModal = lazy(() =>
  import('./components/tools/TrigUnitCircleModal').then(m => ({
    default: m.TrigUnitCircleModal
  }))
);
const StudentOnboardingWizard = lazy(() =>
  import('./components/onboarding/StudentOnboardingWizard').then(m => ({
    default: m.StudentOnboardingWizard
  }))
);
import {
  PocketStudyToolId,
  StudyToolId,
  StudyToolsRegistryService
} from './domain/services/studyToolsRegistryService';
import {
  FreemiumAccessService,
  PaywallTriggerReason
} from './domain/services/freemiumAccessService';
import { AuthService } from './infrastructure/supabase/authService';
import { AppModuleId, AuthenticatedUser, ModuleEntitlement, PlanCode, UserRole } from './types/auth';
import { SubjectHierarchyService } from './domain/services/subjectHierarchyService';
import { CampsCurriculumService } from './domain/services/campsCurriculumService';
import { CampWorksheetPdfService } from './domain/services/campWorksheetPdfService';
import { CampsSubView } from './types/camps';
import {
  CareerSwitcherModal,
  ConfirmDeleteCareerModal
} from './components/layout/CareerSwitcherSheetAndDeleteModal';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { CompletedExamSummary } from './types/exam';

import {
  Menu,
  Sun,
  Moon,
  Settings,
  Flame,
  Plus,
  GraduationCap,
  ChevronDown,
  Wrench
} from 'lucide-react';

export function App() {
  const { isDark, toggleTheme } = useTheme();
  const [authUser, setAuthUser] = useState<AuthenticatedUser | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isPasswordRecoveryOpen, setIsPasswordRecoveryOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('register');
  const [intendedPlan, setIntendedPlan] = useState<PlanCode | null>(null);
  const [activeRoleView, setActiveRoleView] = useState<UserRole>('ESTUDIANTE');
  const [impersonatedUser, setImpersonatedUser] = useState<AuthenticatedUser | null>(null);
  const [paywallState, setPaywallState] = useState<{
    readonly isOpen: boolean;
    readonly reason: PaywallTriggerReason;
    readonly diagnosticScore: number | null;
    readonly cutoffScore: number | null;
  }>({
    isOpen: false,
    reason: 'SIMULADOR_OFICIAL',
    diagnosticScore: null,
    cutoffScore: null
  });

  const portalConfig = getSitePortalConfig();
  const [activeView, setActiveView] = useState<ActiveNavView>('journey');
  const [activeModule, setActiveModule] = useState<AppModuleId>(portalConfig.defaultModule);
  const [campsSubView, setCampsSubView] = useState<CampsSubView>('CAMINO');
  const [campsDataNonce, setCampsDataNonce] = useState<number>(0);
  const [onboardingNonce, setOnboardingNonce] = useState<number>(0);
  const [cloudEntitlements, setCloudEntitlements] = useState<ReadonlyArray<ModuleEntitlement>>([]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isToolkitHubOpen, setIsToolkitHubOpen] = useState<boolean>(false);
  const [isPeriodicTableOpen, setIsPeriodicTableOpen] = useState<boolean>(false);
  const [isAnatomyAtlasOpen, setIsAnatomyAtlasOpen] = useState<boolean>(false);
  const [isScratchpadOpen, setIsScratchpadOpen] = useState<boolean>(false);
  const [isFractionPainterOpen, setIsFractionPainterOpen] = useState<boolean>(false);
  const [isMetricStairsOpen, setIsMetricStairsOpen] = useState<boolean>(false);
  const [isEquationBalanceOpen, setIsEquationBalanceOpen] = useState<boolean>(false);
  const [isMathBlitzOpen, setIsMathBlitzOpen] = useState<boolean>(false);
  const [isVerticalMathOpen, setIsVerticalMathOpen] = useState<boolean>(false);
  const [isGeometryCalcOpen, setIsGeometryCalcOpen] = useState<boolean>(false);
  const [isTrigCircleOpen, setIsTrigCircleOpen] = useState<boolean>(false);
  const [activePocketToolId, setActivePocketToolId] = useState<PocketStudyToolId | null>(null);
  const [isCareerSwitcherOpen, setIsCareerSwitcherOpen] = useState<boolean>(false);
  const [careerPendingDelete, setCareerPendingDelete] = useState<SelectedCareerTarget | null>(null);
  const [careerResetNonce, setCareerResetNonce] = useState<number>(0);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    return SettingsService.isSidebarCollapsed();
  });

  const handleToggleSidebarCollapse = () => {
    const next = !isSidebarCollapsed;
    setIsSidebarCollapsed(next);
    SettingsService.setSidebarCollapsed(next);
  };

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    return UserProfileService.getProfile();
  });

  const [savedCareersList, setSavedCareersList] = useState<SelectedCareerTarget[]>(() => {
    return AcademicSearchService.getSavedCareersList();
  });

  const [activeCareerId, setActiveCareerId] = useState<string>(() => {
    return AcademicSearchService.getActiveCareerId();
  });

  // Por defecto abrimos primero "1. Actividades de Hoy"
  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('actividades');
  const [completedSummary, setCompletedSummary] = useState<CompletedExamSummary | null>(null);

  // Inicializar sesión de usuario (Correo / Google OAuth / Local)
  useEffect(() => {
    let mounted = true;
    AuthService.getCurrentUser().then(user => {
      if (!mounted) return;
      setAuthUser(user);
      if (user) setActiveRoleView(user.role);
      setIsAuthChecking(false);
    });
    const unsubscribe = AuthService.onAuthStateChange(
      user => {
        if (!mounted) return;
        setAuthUser(user);
        if (user) {
          setActiveRoleView(prev => {
            if (user.role === 'ESTUDIANTE') return 'ESTUDIANTE';
            if (user.role === 'REVISOR' && prev === 'ADMIN') return 'REVISOR';
            return prev === 'ESTUDIANTE' ? user.role : prev;
          });
        } else {
          setImpersonatedUser(null);
        }
        setIsAuthChecking(false);
      },
      () => {
        if (mounted) {
          setIsPasswordRecoveryOpen(true);
        }
      }
    );
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  // Hidratar automáticamente desde Supabase las 89 carreras y luego las carreras exclusivas del usuario actual
  const activeSessionUser = impersonatedUser || authUser;
  const activeSessionUserId = activeSessionUser?.id || null;
  const activeSessionUserName = activeSessionUser?.fullName || null;

  // Sincronizar el scope de usuario ANTES de renderizar hijos (evita que Campamentos lea '::guest' al montar)
  if (AcademicSearchService.getCurrentUserId() !== activeSessionUserId) {
    AcademicSearchService.setCurrentUserId(activeSessionUserId);
  }
  setActiveScopeUserName(activeSessionUserName);

  useEffect(() => {
    let mounted = true;
    AcademicSearchService.setCurrentUserId(activeSessionUserId);
    setActiveScopeUserName(activeSessionUserName);
    setCampsDataNonce(prev => prev + 1);

    // Mostrar al instante el estado limpio/aislado de este usuario antes de esperar la red
    setUserProfile(UserProfileService.getProfile());
    setSavedCareersList(AcademicSearchService.getSavedCareersList());
    setActiveCareerId(AcademicSearchService.getActiveCareerId());

    AcademicSearchService.refreshCatalogFromSupabase().then(async () => {
      if (!mounted) return;
      void SubjectHierarchyService.hydrateFromSupabase();
      if (activeSessionUserId) {
        const [res, entitlements] = await Promise.all([
          AcademicSearchService.hydrateUserCareersFromSupabase(activeSessionUserId),
          FreemiumAccessService.hydrateModuleEntitlementsFromDb(activeSessionUserId)
        ]);
        if (!mounted) return;
        setSavedCareersList(res.list);
        setActiveCareerId(res.activeCareerId);
        setCloudEntitlements(entitlements);
      } else {
        setSavedCareersList([]);
        setActiveCareerId('');
        setCloudEntitlements([]);
      }
    });
    return () => {
      mounted = false;
    };
  }, [activeSessionUserId, activeSessionUserName]);

  const handleSwitchActiveCareer = (careerId: string) => {
    AcademicSearchService.setActiveCareerId(careerId);
    setActiveCareerId(careerId);
    setWorkspaceTab('actividades');
    setActiveView('journey');
  };

  // Al elegir una carrera en el Explorador: se guarda en Mis Carreras y abre su estudio directo
  const handleSelectAndOpenCareer = (target: SelectedCareerTarget) => {
    const updated = AcademicSearchService.addCareerToList(target);
    setSavedCareersList(updated);
    AcademicSearchService.setActiveCareerId(target.careerId);
    setActiveCareerId(target.careerId);
    setWorkspaceTab('actividades');
    setActiveView('journey');
  };

  const handleToggleSaveCareer = (target: SelectedCareerTarget) => {
    const isAlreadySaved = savedCareersList.some(c => c.careerId === target.careerId);
    if (isAlreadySaved) {
      setCareerPendingDelete(target);
    } else {
      const updated = AcademicSearchService.addCareerToList(target);
      setSavedCareersList(updated);
      AcademicSearchService.setActiveCareerId(target.careerId);
      setActiveCareerId(target.careerId);
    }
  };

  const handleRequestDeleteCareerById = (careerId: string) => {
    const found = savedCareersList.find(c => c.careerId === careerId);
    if (found) {
      setCareerPendingDelete(found);
    }
  };

  const handleConfirmPurgeCareer = (careerId: string) => {
    const updated = AcademicSearchService.removeCareerAndPurgeAllProgress(careerId);
    ProgressHistoryService.purgeLocalEntriesForCareer(careerId);
    setSavedCareersList(updated);
    const nextId = updated[0]?.careerId || '';
    setActiveCareerId(nextId);
    setCareerResetNonce(prev => prev + 1);
    setCareerPendingDelete(null);
    if (updated.length === 0) {
      setActiveView('explorer');
    }
  };

  const handleExamFinished = (summary: CompletedExamSummary) => {
    setCompletedSummary(summary);
    void ProgressHistoryService.recordFromExamSummary(summary, 'SIMULACRO');
    const updated = UserProfileService.incrementExamsCompleted();
    setUserProfile(updated);
  };

  const currentActiveCareer =
    savedCareersList.find(c => c.careerId === activeCareerId) || savedCareersList[0];

  const resolvedActiveCareerTarget = currentActiveCareer
    ? AcademicSearchService.resolveCareerAndInstitution(currentActiveCareer.careerId).career
    : null;

  const recommendedToolsCount = StudyToolsRegistryService.resolveToolsForCareer(
    resolvedActiveCareerTarget
  ).recommended.length;

  const handleOpenStudyTool = (toolId: StudyToolId) => {
    setIsToolkitHubOpen(false);
    if (toolId === 'PERIODIC_TABLE') {
      setIsPeriodicTableOpen(true);
      return;
    }
    if (toolId === 'ANATOMY_ATLAS') {
      setIsAnatomyAtlasOpen(true);
      return;
    }
    if (toolId === 'SCRATCHPAD_WHITEBOARD') {
      setIsScratchpadOpen(true);
      return;
    }
    if (toolId === 'FRACTION_DECIMAL_PAINTER') {
      setIsFractionPainterOpen(true);
      return;
    }
    if (toolId === 'METRIC_STAIRS_INTERACTIVE') {
      setIsMetricStairsOpen(true);
      return;
    }
    if (toolId === 'EQUATION_BALANCE_GAME') {
      setIsEquationBalanceOpen(true);
      return;
    }
    if (toolId === 'MATH_BLITZ_60_GAME') {
      setIsMathBlitzOpen(true);
      return;
    }
    if (toolId === 'VERTICAL_MATH_TRAINER') {
      setIsVerticalMathOpen(true);
      return;
    }
    if (toolId === 'GEOMETRY_VISUAL_CALCULATOR') {
      setIsGeometryCalcOpen(true);
      return;
    }
    if (toolId === 'TRIG_UNIT_CIRCLE') {
      setIsTrigCircleOpen(true);
      return;
    }
    setActivePocketToolId(toolId);
  };

  const effectiveUser = impersonatedUser || authUser;
  const isImpersonating = Boolean(impersonatedUser && authUser?.role === 'ADMIN');

  const shortDisplayName = (effectiveUser?.fullName || userProfile.fullName)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join(' ');

  const handleOpenAuthFromLanding = (mode: AuthModalMode, plan?: PlanCode | null) => {
    setAuthModalMode(mode);
    setIntendedPlan(plan ?? null);
    setIsAuthModalOpen(true);
  };

  const handleAuthenticated = (user: AuthenticatedUser, plan?: PlanCode | null) => {
    setAuthUser(user);
    setActiveRoleView(user.role);
    setImpersonatedUser(null);
    setIsAuthModalOpen(false);
    if (portalConfig.isDedicatedPortal && user.role === 'ESTUDIANTE') {
      setActiveModule(portalConfig.defaultModule);
    }
    if (plan && plan !== 'GRATIS') {
      setIntendedPlan(plan);
      setActiveView('plans');
    } else if (user.role === 'REVISOR' || user.role === 'ADMIN') {
      setActiveView('admin');
    } else if (portalConfig.isDedicatedPortal && portalConfig.defaultModule === 'CAMPAMENTOS') {
      setActiveView('campamentos');
    } else {
      setActiveView('journey');
    }
  };

  const handleSwitchRoleView = (nextRole: UserRole) => {
    if (!authUser) return;
    if (authUser.role === 'ESTUDIANTE') return;
    if (authUser.role === 'REVISOR' && nextRole === 'ADMIN') return;
    setImpersonatedUser(null);
    setActiveRoleView(nextRole);
    if (nextRole === 'ADMIN' || nextRole === 'REVISOR') {
      setActiveView('admin');
    } else {
      setActiveView('journey');
    }
  };

  const handleImpersonateUser = (targetUser: AuthenticatedUser) => {
    if (authUser?.role !== 'ADMIN') return;
    setImpersonatedUser(targetUser);
    setActiveRoleView('ESTUDIANTE');
    setWorkspaceTab('avance');
    setActiveView('journey');
  };

  const handleExitImpersonation = () => {
    setImpersonatedUser(null);
    if (authUser?.role === 'ADMIN') {
      setActiveRoleView('ADMIN');
      setActiveView('admin');
    }
  };

  const handleOpenPaywall = (
    reason: PaywallTriggerReason,
    score: number | null = null,
    cutoff: number | null = null
  ) => {
    setPaywallState({
      isOpen: true,
      reason,
      diagnosticScore: score,
      cutoffScore: cutoff
    });
  };

  const handleOpenPlansAndQr = (planCode?: PlanCode) => {
    setPaywallState(prev => ({ ...prev, isOpen: false }));
    setIntendedPlan(planCode ?? 'PASE_FEBRERO_79');
    setActiveView('plans');
  };

  const handleFreeDiagnosticCompleted = async (careerId: string) => {
    if (!authUser || isImpersonating) return;
    if (authUser.planCode !== 'GRATIS' || authUser.diagnosticoGratisUsado) return;
    const updated = await AuthService.markFreeDiagnosticStarted(authUser, careerId);
    setAuthUser(updated);
  };

  const handleSignOut = async () => {
    await AuthService.signOut();
    setAuthUser(null);
    setImpersonatedUser(null);
    setActiveRoleView('ESTUDIANTE');
    setIntendedPlan(null);
    setActiveView('journey');
  };

  const handlePlanActivated = (planCode: PlanCode, expiresAt: string | null) => {
    if (!authUser) return;
    if (authUser.isLocalSession) {
      const updated = AuthService.updateLocalDemoPlan(planCode, expiresAt);
      if (updated) setAuthUser(updated);
      return;
    }
    setAuthUser({
      ...authUser,
      planCode,
      planStatus: 'ACTIVA',
      planExpiresAt: expiresAt
    });
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#060B19] text-slate-600 dark:text-slate-300 text-sm font-bold">
        Cargando proyectoedu.cloud...
      </div>
    );
  }

  // Portada pública (/) para visitantes no autenticados
  if (!authUser) {
    return (
      <>
        <LandingPageView onOpenAuth={handleOpenAuthFromLanding} />
        <AuthModal
          isOpen={isAuthModalOpen}
          initialMode={authModalMode}
          intendedPlan={intendedPlan}
          onClose={() => setIsAuthModalOpen(false)}
          onAuthenticated={handleAuthenticated}
        />
      </>
    );
  }

  if (activeView === 'admin' && (authUser.role === 'ADMIN' || authUser.role === 'REVISOR')) {
    const adminPanelRole: 'ADMIN' | 'REVISOR' =
      authUser.role === 'REVISOR'
        ? 'REVISOR'
        : activeRoleView === 'REVISOR'
        ? 'REVISOR'
        : 'ADMIN';
    return (
      <>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-300 text-sm font-bold">
              Cargando Consola Administrativa Selah...
            </div>
          }
        >
          <AdminDashboardView
            role={adminPanelRole}
            currentUser={authUser}
            onBackToJourney={() => handleSwitchRoleView('ESTUDIANTE')}
            onImpersonateUser={authUser.role === 'ADMIN' ? handleImpersonateUser : undefined}
            roleSwitcherSlot={
              <RoleViewSwitcherBar
                realRole={authUser.role}
                activeRoleView={adminPanelRole}
                onSwitchRoleView={handleSwitchRoleView}
              />
            }
          />
        </Suspense>
        <PasswordRecoveryModal
          isOpen={isPasswordRecoveryOpen}
          onClose={() => setIsPasswordRecoveryOpen(false)}
        />
      </>
    );
  }

  const effectiveUserWithEntitlements: AuthenticatedUser | null = effectiveUser
    ? {
        ...effectiveUser,
        moduleEntitlements:
          cloudEntitlements.length > 0 ? cloudEntitlements : effectiveUser.moduleEntitlements
      }
    : null;

  const rawEnabledModules = FreemiumAccessService.getEnabledModules(
    effectiveUserWithEntitlements,
    isImpersonating
  );

  const isPrivilegedPortalViewer =
    !isImpersonating &&
    (effectiveUserWithEntitlements?.role === 'ADMIN' ||
      effectiveUserWithEntitlements?.role === 'REVISOR');

  const enabledModules: ReadonlyArray<AppModuleId> =
    portalConfig.isDedicatedPortal && !isPrivilegedPortalViewer
      ? [portalConfig.defaultModule]
      : rawEnabledModules;

  const effectiveActiveModule: AppModuleId = enabledModules.includes(activeModule)
    ? activeModule
    : enabledModules[0] || 'INGRESO_UNIVERSITARIO';

  const effectiveActiveView: ActiveNavView =
    effectiveActiveModule === 'CAMPAMENTOS' && activeView === 'journey'
      ? 'campamentos'
      : activeView;

  const handleSelectModule = (mod: AppModuleId) => {
    setActiveModule(mod);
    setActiveView(mod === 'CAMPAMENTOS' ? 'campamentos' : 'journey');
  };

  const campsSidebarData =
    effectiveActiveModule === 'CAMPAMENTOS'
      ? (() => {
          void campsDataNonce;
          const activeCampId = CampsCurriculumService.getActiveCampId();
          const camp = CampsCurriculumService.getCampById(activeCampId);
          const stats = CampsCurriculumService.getCampCompletionStats(activeCampId);
          const school = CampsCurriculumService.getSchools().find(s => s.id === camp.schoolId);
          return {
            pendingCount: CampWorksheetPdfService.getPendingCount(),
            campContext: {
              name: camp.name,
              subjectId: camp.subjectId,
              schoolId: camp.schoolId
            },
            summary: {
              name: camp.name,
              percent: stats.percent,
              masteredCount: stats.masteredCount,
              totalCount: stats.totalCount,
              emoji: school?.emoji || '⛺'
            }
          };
        })()
      : null;

  const effectiveRecommendedToolsCount =
    effectiveActiveModule === 'CAMPAMENTOS' && campsSidebarData
      ? StudyToolsRegistryService.resolveToolsForCamp(campsSidebarData.campContext).recommended.length
      : recommendedToolsCount;

  void onboardingNonce;
  const isStaffNoImpersonate =
    !impersonatedUser && (authUser?.role === 'ADMIN' || authUser?.role === 'REVISOR');
  const hasCompletedOnboarding = (() => {
    if (!authUser || isStaffNoImpersonate || savedCareersList.length > 0) return true;
    try {
      return localStorage.getItem(scopedUserKey('selah_onboarding_done_v1')) === '1';
    } catch {
      return true;
    }
  })();

  if (authUser && !hasCompletedOnboarding) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-300 text-sm">
            Preparando tu bienvenida...
          </div>
        }
      >
        <StudentOnboardingWizard
          defaultName={userProfile.fullName !== 'Postulante' ? userProfile.fullName : authUser.fullName}
          onComplete={result => {
            try {
              localStorage.setItem(scopedUserKey('selah_onboarding_done_v1'), '1');
            } catch {
              // ignore storage errors
            }
            FreemiumAccessService.ensureLocalTrialStarted();
            const updatedProfile = {
              ...userProfile,
              fullName: result.studentName,
              highSchoolName:
                result.track === 'NORMAL'
                  ? userProfile.highSchoolName
                  : result.gradeLabel
            };
            UserProfileService.updateProfile(updatedProfile);
            setUserProfile(updatedProfile);
            if (result.selectedCampId) {
              CampsCurriculumService.setActiveCampId(result.selectedCampId);
              setCampsDataNonce(prev => prev + 1);
            }
            const nextModule = portalConfig.isDedicatedPortal
              ? portalConfig.defaultModule
              : result.initialModule;
            setActiveModule(nextModule);
            setCampsSubView(result.campsAction);
            setActiveView(nextModule === 'CAMPAMENTOS' ? 'campamentos' : 'journey');
            setOnboardingNonce(prev => prev + 1);
          }}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Sidebar
        activeView={effectiveActiveView}
        onSelectView={setActiveView}
        activeCareer={currentActiveCareer}
        activeWorkspaceTab={workspaceTab}
        onSelectWorkspaceTab={setWorkspaceTab}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebarCollapse}
        isOpenMobile={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        userRole={authUser.role}
        planCode={authUser.planCode}
        onSignOut={handleSignOut}
        onOpenStudyTools={() => setIsToolkitHubOpen(true)}
        recommendedToolsCount={effectiveRecommendedToolsCount}
        activeModule={effectiveActiveModule}
        enabledModules={enabledModules}
        onSelectModule={handleSelectModule}
        campsSubView={campsSubView}
        onSelectCampsSubView={setCampsSubView}
        pendingWorksheetsCount={campsSidebarData?.pendingCount ?? 0}
        activeCampSummary={campsSidebarData?.summary}
      />

      <div
        className={`${
          isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        } flex flex-col flex-1 min-w-0 transition-all duration-300`}
      >
        {/* Barra Superior Efecto Cristal (Glassmorphism) */}
        <header className="selah-glass border-b border-slate-200/80 dark:border-slate-800/80 sticky top-0 z-30 px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="p-2 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 lg:hidden shrink-0 active:scale-95 transition-transform"
              aria-label="Abrir menú lateral"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Selector del Header 100% aislado por Módulo (Campamentos vs. Ingreso Universitario) */}
            {effectiveActiveModule === 'CAMPAMENTOS' ? (
              <button
                type="button"
                onClick={() => {
                  setCampsSubView('CAMINO');
                  setActiveView('campamentos');
                }}
                className="group inline-flex items-center gap-1.5 sm:gap-2 pl-2 pr-3 py-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 hover:bg-emerald-50/70 dark:hover:bg-slate-800/90 border border-emerald-200/90 dark:border-emerald-700/60 text-slate-900 dark:text-white text-xs transition-all min-w-0 max-w-full shadow-xs active:scale-[0.99]"
                title="Volver a mi meta de hoy"
              >
                <span className="px-2 py-0.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-[10px] uppercase tracking-wide shrink-0 shadow-2xs">
                  ⛺ Campamentos
                </span>
                <span className="font-bold truncate max-w-[160px] sm:max-w-[280px]">
                  {CampsCurriculumService.getCampById(CampsCurriculumService.getActiveCampId()).name}
                </span>
              </button>
            ) : currentActiveCareer ? (
              <>
                <button
                  type="button"
                  onClick={() => setIsCareerSwitcherOpen(true)}
                  className="group inline-flex items-center gap-1.5 sm:gap-2 pl-2 pr-2.5 sm:pl-2.5 sm:pr-3 py-1.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 hover:bg-cyan-50/70 dark:hover:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 hover:border-cyan-400/70 text-slate-900 dark:text-white text-xs transition-all min-w-0 max-w-full shadow-xs active:scale-[0.99]"
                  title="Cambiar o eliminar de Mis Carreras"
                >
                  <span className="px-2 py-0.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black text-[10px] uppercase tracking-wide shrink-0 shadow-2xs flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>{currentActiveCareer.institutionAcronym}</span>
                  </span>
                  <span className="font-bold truncate max-w-[115px] xs:max-w-[165px] sm:max-w-[240px]">
                    {currentActiveCareer.careerName}
                  </span>
                  {savedCareersList.length > 1 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 text-[10px] font-black shrink-0">
                      {savedCareersList.length}
                    </span>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-500 transition-colors shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView('explorer')}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-2xl bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-extrabold items-center gap-1 shrink-0 transition-all active:scale-95"
                  title="Explorar y elegir más carreras"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Elegir Otra Carrera</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setActiveView('explorer')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 text-xs font-black shadow-xs hover:brightness-110 transition-all active:scale-95"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Elegir mi Carrera</span>
              </button>
            )}
          </div>

          {/* Derecha: Píldora del Estudiante + Acciones Limpias */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(true)}
              className="pl-2.5 pr-1.5 py-1 rounded-2xl bg-white/90 dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-800 flex items-center gap-1.5 text-xs shadow-2xs transition-all active:scale-95"
              title="Ver y editar mi perfil de postulante"
            >
              <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-black">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{userProfile.studyStreakDays}d</span>
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200 hidden md:inline max-w-[120px] truncate">
                {shortDisplayName}
              </span>
              <span className="w-6 h-6 rounded-xl bg-gradient-to-tr from-slate-900 to-slate-700 dark:from-cyan-500 dark:to-teal-400 text-white dark:text-slate-950 font-black text-[10px] flex items-center justify-center shadow-2xs">
                {userProfile.avatarInitials}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSettingsModalOpen(true)}
              className="p-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Preferencias Generales"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 text-slate-700 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDark ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Barra de Cambio de Rol (Admin/Revisor) o Banner de Impersonación */}
        {(authUser.role === 'ADMIN' || authUser.role === 'REVISOR' || isImpersonating) && (
          <div className="px-3 sm:px-6 pt-2.5 flex justify-end">
            <RoleViewSwitcherBar
              realRole={authUser.role}
              activeRoleView={activeRoleView}
              onSwitchRoleView={handleSwitchRoleView}
              impersonatedUser={impersonatedUser}
              onExitImpersonation={handleExitImpersonation}
            />
          </div>
        )}

        {/* Cuerpo Principal (con holgura inferior para el dock flotante móvil) */}
        <main className="flex-1 p-3.5 sm:p-6 pb-28 lg:pb-10 max-w-6xl w-full mx-auto">
          <Suspense
            fallback={
              <div className="p-10 text-center text-xs font-bold text-slate-500">
                Cargando módulo...
              </div>
            }
          >
          {effectiveActiveView === 'campamentos' && (
            <CampsWorkspaceView
              key={activeSessionUserId || 'guest'}
              initialSubView={campsSubView}
              onSubViewChange={setCampsSubView}
              studentName={effectiveUser?.fullName || userProfile.fullName}
              onOpenStudyTool={handleOpenStudyTool}
              onDataChanged={() => setCampsDataNonce(prev => prev + 1)}
              currentUser={effectiveUser}
              isImpersonating={isImpersonating}
              onRequirePaywall={handleOpenPaywall}
              onOpenPlansAndQr={handleOpenPlansAndQr}
            />
          )}

          {effectiveActiveView === 'journey' &&
            (currentActiveCareer ? (
              <CareerDetailWorkspaceView
                key={`${activeSessionUserId || 'guest'}-${currentActiveCareer.careerId}-${careerResetNonce}`}
                careerId={currentActiveCareer.careerId}
                onBack={() => setActiveView('explorer')}
                savedCareersList={savedCareersList}
                activeCareerId={currentActiveCareer.careerId}
                onToggleSaveCareer={handleToggleSaveCareer}
                onSetActiveCareer={handleSwitchActiveCareer}
                onGoToSimulator={() => {
                  if (!FreemiumAccessService.canAccessOfficialSimulator(effectiveUser, isImpersonating)) {
                    handleOpenPaywall('SIMULADOR_OFICIAL', null, currentActiveCareer.cutoffScore);
                    return;
                  }
                  setCompletedSummary(null);
                  setActiveView('exam');
                }}
                initialTab={workspaceTab}
                onTabChanged={setWorkspaceTab}
                currentUser={effectiveUser}
                isImpersonating={isImpersonating}
                onFreeDiagnosticCompleted={handleFreeDiagnosticCompleted}
                onRequirePaywall={handleOpenPaywall}
                onOpenPlansAndQr={handleOpenPlansAndQr}
              />
            ) : (
              <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-3xl selah-card text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Elige una carrera para empezar tu estudio
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  No tienes ninguna carrera en Mis Carreras. Selecciona tu universidad, normal o instituto en el Explorador para activar tu diagnóstico y plan diario.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('explorer')}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 selah-glow-btn"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Ir al Explorador de Carreras</span>
                </button>
              </div>
            ))}

          {(activeView === 'explorer' ||
            activeView === 'universidades' ||
            activeView === 'normales' ||
            activeView === 'policia' ||
            activeView === 'militares') && (
            <AcademicExplorerView
              initialCategory={
                activeView === 'universidades'
                  ? 'UNIVERSIDAD_PUBLICA'
                  : activeView === 'normales'
                  ? 'NORMAL_DOCENTE'
                  : activeView === 'policia'
                  ? 'SISTEMA_POLICIAL'
                  : activeView === 'militares'
                  ? 'INSTITUTO_MILITAR'
                  : 'ALL'
              }
              savedCareersList={savedCareersList}
              activeCareerId={activeCareerId}
              onToggleSaveCareer={handleToggleSaveCareer}
              onRemoveCareer={handleRequestDeleteCareerById}
              onRequestDeleteCareer={target => setCareerPendingDelete(target)}
              onSelectAndOpenCareer={handleSelectAndOpenCareer}
              onSetActiveCareer={handleSwitchActiveCareer}
              onGoToStudyJourney={() => {
                setWorkspaceTab('actividades');
                setActiveView('journey');
              }}
              onGoToSimulator={() => {
                setCompletedSummary(null);
                setActiveView('exam');
              }}
            />
          )}

          {activeView === 'exam' &&
            (!FreemiumAccessService.canAccessOfficialSimulator(effectiveUser, isImpersonating) ? (
              <PlansAndQrCheckoutView
                currentUser={effectiveUser || authUser}
                initialPlanToCheckout="PASE_FEBRERO_79"
                onPlanActivated={handlePlanActivated}
              />
            ) : completedSummary ? (
              <ExamResultsView
                summary={completedSummary}
                onRestartExam={() => setCompletedSummary(null)}
                onLaunchSocraticTutor={() => {
                  setWorkspaceTab('actividades');
                  setActiveView('journey');
                }}
              />
            ) : (
              <ExamRunnerView
                onExamFinished={handleExamFinished}
                initialCareerId={activeCareerId}
              />
            ))}

          {activeView === 'gap' && (
            <CareerDetailWorkspaceView
              key={`gap-${activeCareerId}-${careerResetNonce}`}
              careerId={activeCareerId}
              onBack={() => setActiveView('explorer')}
              savedCareersList={savedCareersList}
              activeCareerId={activeCareerId}
              onToggleSaveCareer={handleToggleSaveCareer}
              onSetActiveCareer={handleSwitchActiveCareer}
              onGoToSimulator={() => {
                if (!FreemiumAccessService.canAccessOfficialSimulator(effectiveUser, isImpersonating)) {
                  handleOpenPaywall('SIMULADOR_OFICIAL', null, currentActiveCareer?.cutoffScore ?? null);
                  return;
                }
                setCompletedSummary(null);
                setActiveView('exam');
              }}
              initialTab="brecha"
              onTabChanged={setWorkspaceTab}
              currentUser={effectiveUser}
              isImpersonating={isImpersonating}
              onFreeDiagnosticCompleted={handleFreeDiagnosticCompleted}
              onRequirePaywall={handleOpenPaywall}
              onOpenPlansAndQr={handleOpenPlansAndQr}
            />
          )}

          {activeView === 'avance' &&
            (currentActiveCareer ? (
              <CareerDetailWorkspaceView
                key={`avance-${currentActiveCareer.careerId}-${careerResetNonce}`}
                careerId={currentActiveCareer.careerId}
                onBack={() => setActiveView('explorer')}
                savedCareersList={savedCareersList}
                activeCareerId={currentActiveCareer.careerId}
                onToggleSaveCareer={handleToggleSaveCareer}
                onSetActiveCareer={handleSwitchActiveCareer}
                onGoToSimulator={() => {
                  if (!FreemiumAccessService.canAccessOfficialSimulator(effectiveUser, isImpersonating)) {
                    handleOpenPaywall('SIMULADOR_OFICIAL', null, currentActiveCareer.cutoffScore);
                    return;
                  }
                  setCompletedSummary(null);
                  setActiveView('exam');
                }}
                initialTab="avance"
                onTabChanged={nextTab => {
                  setWorkspaceTab(nextTab);
                  if (nextTab !== 'avance') {
                    setActiveView('journey');
                  }
                }}
                currentUser={effectiveUser}
                isImpersonating={isImpersonating}
                onFreeDiagnosticCompleted={handleFreeDiagnosticCompleted}
                onRequirePaywall={handleOpenPaywall}
                onOpenPlansAndQr={handleOpenPlansAndQr}
              />
            ) : (
              <div className="max-w-lg mx-auto p-6 sm:p-8 rounded-3xl selah-card text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Elige una carrera para ver Mi Avance
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Selecciona primero tu carrera objetivo en el Explorador para registrar tu historial gráfico de progreso.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveView('explorer')}
                  className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 selah-glow-btn"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>Ir al Explorador de Carreras</span>
                </button>
              </div>
            ))}

          {activeView === 'arena' && (
            <CompetitiveArenaView
              userProfile={userProfile}
              activeCareer={currentActiveCareer}
              savedCareersList={savedCareersList}
              onOpenProfileModal={() => setIsProfileModalOpen(true)}
              onAddCareerFromArena={target => {
                const updated = AcademicSearchService.addCareerToList(target);
                setSavedCareersList(updated);
                AcademicSearchService.setActiveCareerId(target.careerId);
                setActiveCareerId(target.careerId);
              }}
            />
          )}

          {activeView === 'calendar' && <GeneralAdmissionCalendarView />}

          {activeView === 'plans' && (
            <PlansAndQrCheckoutView
              currentUser={authUser}
              initialPlanToCheckout={intendedPlan}
              onPlanActivated={handlePlanActivated}
            />
          )}
          </Suspense>
        </main>
      </div>

      {/* Barra Inferior Fija en Celular */}
      <MobileBottomNav
        activeView={effectiveActiveView}
        onSelectView={setActiveView}
        activeModule={effectiveActiveModule}
        campsSubView={campsSubView}
        onSelectCampsSubView={setCampsSubView}
        onOpenStudyTools={() => setIsToolkitHubOpen(true)}
        pendingWorksheetsCount={campsSidebarData?.pendingCount ?? 0}
      />

      {/* Modal de Recuperación de Contraseña (al volver desde el enlace del correo) */}
      <PasswordRecoveryModal
        isOpen={isPasswordRecoveryOpen}
        onClose={() => setIsPasswordRecoveryOpen(false)}
      />

      {/* Modal Paywall Freemium → Planes y QR */}
      <FreemiumPaywallModal
        isOpen={paywallState.isOpen}
        reason={paywallState.reason}
        diagnosticScore={paywallState.diagnosticScore}
        cutoffScore={paywallState.cutoffScore}
        onClose={() => setPaywallState(prev => ({ ...prev, isOpen: false }))}
        onSelectPlanToPay={planCode => handleOpenPlansAndQr(planCode)}
      />

      {/* Hoja Móvil / Modal de Mis Carreras */}
      <CareerSwitcherModal
        isOpen={isCareerSwitcherOpen}
        onClose={() => setIsCareerSwitcherOpen(false)}
        savedCareersList={savedCareersList}
        activeCareerId={activeCareerId}
        onSelectCareer={handleSwitchActiveCareer}
        onRequestDeleteCareer={target => setCareerPendingDelete(target)}
        onGoToExplorer={() => setActiveView('explorer')}
      />

      {/* Modal Rojo de Advertencia Antes de Eliminar Carrera y Perder Todo su Progreso */}
      <ConfirmDeleteCareerModal
        careerToDelete={careerPendingDelete}
        onCancel={() => setCareerPendingDelete(null)}
        onConfirmPurge={handleConfirmPurgeCareer}
      />

      <UserProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentProfile={userProfile}
        onProfileSaved={updated => setUserProfile(updated)}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        savedCareersList={savedCareersList}
        activeCareerId={activeCareerId}
      />

      {activeView !== 'exam' && !isToolkitHubOpen && (
        <button
          type="button"
          onClick={() => setIsToolkitHubOpen(true)}
          className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-1.5 px-2 py-3 rounded-l-2xl bg-white/95 dark:bg-slate-900/95 border border-r-0 border-cyan-500/40 text-cyan-700 dark:text-cyan-300 shadow-lg hover:bg-cyan-50 dark:hover:bg-slate-800 transition-all"
          title="Abrir Herramientas de Estudio por Materia"
        >
          <Wrench className="w-4 h-4" />
          <span className="text-[10px] font-black [writing-mode:vertical-rl] rotate-180 tracking-wide">
            Herramientas ({effectiveRecommendedToolsCount})
          </span>
        </button>
      )}

      {isToolkitHubOpen && (
        <Suspense fallback={null}>
          <StudyToolkitHubModal
            isOpen={isToolkitHubOpen}
            activeCareer={effectiveActiveModule === 'CAMPAMENTOS' ? null : resolvedActiveCareerTarget}
            activeCampContext={
              effectiveActiveModule === 'CAMPAMENTOS' ? campsSidebarData?.campContext ?? null : null
            }
            onClose={() => setIsToolkitHubOpen(false)}
            onSelectTool={handleOpenStudyTool}
          />
        </Suspense>
      )}

      {isPeriodicTableOpen && (
        <Suspense fallback={null}>
          <PeriodicTableModal
            isOpen={isPeriodicTableOpen}
            onClose={() => setIsPeriodicTableOpen(false)}
            onBackToHub={() => {
              setIsPeriodicTableOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isAnatomyAtlasOpen && (
        <Suspense fallback={null}>
          <AnatomyAtlasModal
            isOpen={isAnatomyAtlasOpen}
            onClose={() => setIsAnatomyAtlasOpen(false)}
            onBackToHub={() => {
              setIsAnatomyAtlasOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isScratchpadOpen && (
        <Suspense fallback={null}>
          <TouchScratchpadModal
            isOpen={isScratchpadOpen}
            onClose={() => setIsScratchpadOpen(false)}
            onBackToHub={() => {
              setIsScratchpadOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isFractionPainterOpen && (
        <Suspense fallback={null}>
          <FractionDecimalPainterModal
            isOpen={isFractionPainterOpen}
            onClose={() => setIsFractionPainterOpen(false)}
            onBackToHub={() => {
              setIsFractionPainterOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isMetricStairsOpen && (
        <Suspense fallback={null}>
          <MetricStairsInteractiveModal
            isOpen={isMetricStairsOpen}
            onClose={() => setIsMetricStairsOpen(false)}
            onBackToHub={() => {
              setIsMetricStairsOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isEquationBalanceOpen && (
        <Suspense fallback={null}>
          <EquationBalanceGameModal
            isOpen={isEquationBalanceOpen}
            onClose={() => setIsEquationBalanceOpen(false)}
            onBackToHub={() => {
              setIsEquationBalanceOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isMathBlitzOpen && (
        <Suspense fallback={null}>
          <MathBlitz60GameModal
            isOpen={isMathBlitzOpen}
            onClose={() => setIsMathBlitzOpen(false)}
            onBackToHub={() => {
              setIsMathBlitzOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isVerticalMathOpen && (
        <Suspense fallback={null}>
          <VerticalMathTrainerModal
            isOpen={isVerticalMathOpen}
            onClose={() => setIsVerticalMathOpen(false)}
            onBackToHub={() => {
              setIsVerticalMathOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isGeometryCalcOpen && (
        <Suspense fallback={null}>
          <GeometryVisualCalculatorModal
            isOpen={isGeometryCalcOpen}
            onClose={() => setIsGeometryCalcOpen(false)}
            onBackToHub={() => {
              setIsGeometryCalcOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {isTrigCircleOpen && (
        <Suspense fallback={null}>
          <TrigUnitCircleModal
            isOpen={isTrigCircleOpen}
            onClose={() => setIsTrigCircleOpen(false)}
            onBackToHub={() => {
              setIsTrigCircleOpen(false);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}

      {activePocketToolId && (
        <Suspense fallback={null}>
          <SubjectPocketToolModal
            toolId={activePocketToolId}
            onClose={() => setActivePocketToolId(null)}
            onBackToHub={() => {
              setActivePocketToolId(null);
              setIsToolkitHubOpen(true);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
