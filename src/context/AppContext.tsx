import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  AcademicGrade,
  Assessment,
  AttendanceRecord,
  Course,
  ExamAttempt,
  Language,
  LocationItem,
  Prize,
  PrizeRedemption,
  RechargeCode,
  RechargeRequest,
  StudyMode,
  User,
  WalletTransaction,
} from '../types';
import {
  SEED_ASSESSMENTS,
  SEED_ATTEMPTS,
  SEED_ATTENDANCE,
  SEED_COURSES,
  SEED_LOCATIONS,
  SEED_PRIZES,
  SEED_RECHARGE_CODES,
  SEED_RECHARGE_REQUESTS,
  SEED_TRANSACTIONS,
  SEED_USERS,
} from '../data/seed';

const STORAGE_KEY = 'mustafa_physics_store_v1';

interface StoreData {
  users: User[];
  courses: Course[];
  assessments: Assessment[];
  attempts: ExamAttempt[];
  transactions: WalletTransaction[];
  rechargeCodes: RechargeCode[];
  rechargeRequests: RechargeRequest[];
  prizes: Prize[];
  redemptions: PrizeRedemption[];
  attendance: AttendanceRecord[];
  locations: LocationItem[];
  currentUserId: string | null;
  lang: Language;
  dark: boolean;
}

const DEFAULT_STORE: StoreData = {
  users: SEED_USERS,
  courses: SEED_COURSES,
  assessments: SEED_ASSESSMENTS,
  attempts: SEED_ATTEMPTS,
  transactions: SEED_TRANSACTIONS,
  rechargeCodes: SEED_RECHARGE_CODES,
  rechargeRequests: SEED_RECHARGE_REQUESTS,
  prizes: SEED_PRIZES,
  redemptions: [],
  attendance: SEED_ATTENDANCE,
  locations: SEED_LOCATIONS,
  currentUserId: null,
  lang: 'ar',
  dark: false,
};

function loadStore(): StoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORE;
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    return {
      ...DEFAULT_STORE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STORE;
  }
}

export interface RegisterPayload {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  gender: 'male' | 'female';
  governorate: string;
  studyMode: StudyMode;
  grade: AcademicGrade;
  parentPhone: string;
  password: string;
  idCardImage?: string;
}

interface AppContextValue {
  lang: Language;
  dark: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  toggleDark: () => void;
  currentUser: User | null;
  users: User[];
  courses: Course[];
  assessments: Assessment[];
  attempts: ExamAttempt[];
  transactions: WalletTransaction[];
  rechargeCodes: RechargeCode[];
  rechargeRequests: RechargeRequest[];
  prizes: Prize[];
  redemptions: PrizeRedemption[];
  attendance: AttendanceRecord[];
  locations: LocationItem[];

  // Auth
  loginStudent: (phone: string, password: string) => { ok: boolean; error?: string; user?: User };
  loginParent: (phone: string) => { ok: boolean; error?: string; user?: User };
  registerStudent: (payload: RegisterPayload) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'firstName' | 'lastName' | 'email' | 'studyMode' | 'governorate' | 'password'>>) => void;

  // Courses & Lessons
  enrollCourse: (courseId: string) => { ok: boolean; error?: string };
  toggleLessonComplete: (lessonId: string) => void;
  addLessonComment: (courseId: string, lessonId: string, text: string) => void;

  // Assessments
  submitAssessment: (assessmentId: string, answers: number[], timeSpentSec: number) => ExamAttempt;

  // Wallet
  redeemRechargeCode: (code: string) => { ok: boolean; error?: string; amount?: number };
  submitRechargeRequest: (req: {
    method: 'فودافون كاش' | 'اتصالات كاش' | 'إنستاباي';
    senderPhone: string;
    amount: number;
    referenceNumber: string;
  }) => { ok: boolean };

  // Prizes
  redeemPrize: (prizeId: string) => { ok: boolean; error?: string; redemption?: PrizeRedemption };

  // Admin Actions
  approveUser: (userId: string) => void;
  suspendUser: (userId: string) => void;
  adjustUserWallet: (userId: string, delta: number, reason: string) => void;
  approveRechargeRequest: (reqId: string) => void;
  rejectRechargeRequest: (reqId: string) => void;
  generateRechargeCode: (amount: number, customCode?: string) => RechargeCode;
  addCourse: (course: Omit<Course, 'id' | 'lessons'>) => void;
  deleteCourse: (courseId: string) => void;
  addLocation: (loc: Omit<LocationItem, 'id'>) => void;
  deleteLocation: (locId: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<StoreData>(loadStore);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore quota errors (e.g. huge ID images)
    }
  }, [store]);

  // Sync HTML attributes for RTL/LTR & dark mode
  useEffect(() => {
    const root = document.documentElement;
    root.lang = store.lang;
    root.dir = store.lang === 'ar' ? 'rtl' : 'ltr';
    if (store.dark) {
      root.setAttribute('data-night', '1');
    } else {
      root.removeAttribute('data-night');
    }
    document.title =
      store.lang === 'ar'
        ? 'مستر مصطفى محمود — منصة الفيزياء للثانوية العامة'
        : 'Mr. Mustafa Mahmoud — Physics Platform';
  }, [store.lang, store.dark]);

  const currentUser = store.users.find((u) => u.id === store.currentUserId) ?? null;

  const setLang = (lang: Language) => setStore((s) => ({ ...s, lang }));
  const toggleLang = () => setStore((s) => ({ ...s, lang: s.lang === 'ar' ? 'en' : 'ar' }));
  const toggleDark = () => setStore((s) => ({ ...s, dark: !s.dark }));

  const loginStudent = (phone: string, password: string) => {
    const cleanPhone = phone.trim();
    const user = store.users.find(
      (u) => (u.role === 'student' || u.role === 'admin') && u.phone === cleanPhone
    );
    if (!user) {
      return {
        ok: false,
        error: store.lang === 'ar' ? 'رقم الموبايل غير مسجل لدينا.' : 'Phone number not registered.',
      };
    }
    if (user.password !== password) {
      return {
        ok: false,
        error: store.lang === 'ar' ? 'الباسورد غير صحيح. حاول مرة أخرى.' : 'Incorrect password.',
      };
    }
    if (user.status === 'suspended') {
      return {
        ok: false,
        error: store.lang === 'ar' ? 'الحساب موقوف. تواصل مع الدعم الفني.' : 'Account suspended. Contact support.',
      };
    }
    setStore((s) => ({ ...s, currentUserId: user.id }));
    return { ok: true, user };
  };

  const loginParent = (phone: string) => {
    const cleanPhone = phone.trim();
    let parent = store.users.find((u) => u.role === 'parent' && u.phone === cleanPhone);
    if (!parent) {
      // Allow any student's registered parentPhone to sign in directly!
      const student = store.users.find((u) => u.role === 'student' && u.parentPhone === cleanPhone);
      if (student) {
        parent = {
          id: `parent-${student.id}`,
          firstName: 'ولي أمر',
          lastName: `${student.firstName} ${student.lastName}`,
          phone: cleanPhone,
          role: 'parent',
          status: 'active',
          linkedStudentId: student.id,
          walletBalance: 0,
          points: 0,
          enrolledCourseIds: [],
          completedLessonIds: [],
          createdAt: new Date().toISOString(),
        };
        setStore((s) => ({ ...s, users: [...s.users, parent!], currentUserId: parent!.id }));
        return { ok: true, user: parent };
      }
      return {
        ok: false,
        error:
          store.lang === 'ar'
            ? 'رقم ولي الأمر غير مسجل على أي طالب.'
            : 'Parent phone number not linked to any student.',
      };
    }
    setStore((s) => ({ ...s, currentUserId: parent!.id }));
    return { ok: true, user: parent };
  };

  const registerStudent = (payload: RegisterPayload) => {
    const cleanPhone = payload.phone.trim();
    if (store.users.some((u) => u.phone === cleanPhone)) {
      return {
        ok: false,
        error: store.lang === 'ar' ? 'رقم الموبايل ده مسجل قبل كده.' : 'Phone number already registered.',
      };
    }
    const newUser: User = {
      id: `student-${Date.now()}`,
      firstName: payload.firstName.trim(),
      lastName: payload.lastName.trim(),
      phone: cleanPhone,
      email: payload.email?.trim() || undefined,
      password: payload.password,
      role: 'student',
      status: 'pending',
      gender: payload.gender,
      governorate: payload.governorate,
      studyMode: payload.studyMode,
      grade: payload.grade,
      parentPhone: payload.parentPhone.trim(),
      idCardImage: payload.idCardImage,
      walletBalance: 0,
      points: 50, // Welcome bonus
      enrolledCourseIds: [],
      completedLessonIds: [],
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      users: [newUser, ...s.users],
      currentUserId: newUser.id,
    }));
    return { ok: true, user: newUser };
  };

  const logout = () => setStore((s) => ({ ...s, currentUserId: null }));

  const updateProfile = (
    updates: Partial<Pick<User, 'firstName' | 'lastName' | 'email' | 'studyMode' | 'governorate' | 'password'>>
  ) => {
    if (!currentUser) return;
    setStore((s) => ({
      ...s,
      users: s.users.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u)),
    }));
  };

  const enrollCourse = (courseId: string) => {
    if (!currentUser) {
      return { ok: false, error: store.lang === 'ar' ? 'سجّل دخولك أولًا.' : 'Please sign in first.' };
    }
    const course = store.courses.find((c) => c.id === courseId);
    if (!course) {
      return { ok: false, error: store.lang === 'ar' ? 'الكورس غير موجود.' : 'Course not found.' };
    }
    if (currentUser.enrolledCourseIds.includes(courseId)) {
      return { ok: true };
    }
    if (currentUser.walletBalance < course.price) {
      return {
        ok: false,
        error:
          store.lang === 'ar'
            ? `رصيد محفظتك (${currentUser.walletBalance} ج.م) غير كافٍ. سعر الكورس ${course.price} ج.م.`
            : `Insufficient wallet balance (${currentUser.walletBalance} EGP). Course costs ${course.price} EGP.`,
      };
    }
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      userId: currentUser.id,
      type: 'purchase',
      amount: -course.price,
      descriptionAr: `الاشتراك في كورس ${course.subtitleAr}`,
      descriptionEn: `Subscribed to ${course.subtitleEn}`,
      method: store.lang === 'ar' ? 'المحفظة' : 'Wallet',
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      users: s.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              walletBalance: u.walletBalance - course.price,
              points: u.points + 80,
              enrolledCourseIds: [...u.enrolledCourseIds, courseId],
            }
          : u
      ),
      transactions: [tx, ...s.transactions],
    }));
    return { ok: true };
  };

  const toggleLessonComplete = (lessonId: string) => {
    if (!currentUser) return;
    setStore((s) => ({
      ...s,
      users: s.users.map((u) => {
        if (u.id !== currentUser.id) return u;
        const already = u.completedLessonIds.includes(lessonId);
        return {
          ...u,
          completedLessonIds: already
            ? u.completedLessonIds.filter((id) => id !== lessonId)
            : [...u.completedLessonIds, lessonId],
          points: already ? Math.max(0, u.points - 30) : u.points + 30,
        };
      }),
    }));
  };

  const addLessonComment = (courseId: string, lessonId: string, text: string) => {
    if (!currentUser || !text.trim()) return;
    const comment = {
      id: `cm-${Date.now()}`,
      authorName: `${currentUser.firstName} ${currentUser.lastName}`,
      authorRole: currentUser.role,
      text: text.trim(),
      createdAt: store.lang === 'ar' ? 'الآن' : 'Just now',
    };
    setStore((s) => ({
      ...s,
      courses: s.courses.map((c) =>
        c.id !== courseId
          ? c
          : {
              ...c,
              lessons: c.lessons.map((l) =>
                l.id !== lessonId ? l : { ...l, comments: [...l.comments, comment] }
              ),
            }
      ),
    }));
  };

  const submitAssessment = (assessmentId: string, answers: number[], timeSpentSec: number): ExamAttempt => {
    const assessment = store.assessments.find((a) => a.id === assessmentId)!;
    const score = assessment.questions.reduce(
      (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
      0
    );
    const total = assessment.questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= assessment.passScore;
    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      userId: currentUser?.id ?? 'guest',
      assessmentId,
      score,
      total,
      percentage,
      answers,
      passed,
      submittedAt: new Date().toISOString(),
      timeSpentSec,
    };
    const earnedPoints = Math.round((percentage / 100) * assessment.pointsReward);
    setStore((s) => ({
      ...s,
      attempts: [attempt, ...s.attempts],
      users: s.users.map((u) =>
        u.id === currentUser?.id ? { ...u, points: u.points + earnedPoints } : u
      ),
      attendance:
        currentUser && currentUser.role === 'student'
          ? [
              {
                id: `at-${Date.now()}`,
                userId: currentUser.id,
                date: new Date().toISOString().slice(0, 10),
                titleAr: `${assessment.titleAr} (${percentage}%)`,
                status: 'present',
                mode: currentUser.studyMode ?? 'online',
              },
              ...s.attendance,
            ]
          : s.attendance,
    }));
    return attempt;
  };

  const redeemRechargeCode = (rawCode: string) => {
    if (!currentUser) {
      return { ok: false, error: store.lang === 'ar' ? 'سجّل دخولك أولًا.' : 'Please sign in first.' };
    }
    const clean = rawCode.trim().toUpperCase();
    const found = store.rechargeCodes.find((c) => c.code.toUpperCase() === clean);
    if (!found) {
      return { ok: false, error: store.lang === 'ar' ? 'كود الشحن غير صحيح.' : 'Invalid recharge code.' };
    }
    if (found.used) {
      return { ok: false, error: store.lang === 'ar' ? 'تم استخدام هذا الكود من قبل.' : 'This code was already used.' };
    }
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      userId: currentUser.id,
      type: 'deposit',
      amount: found.amount,
      descriptionAr: `شحن محفظة بكود (${found.code})`,
      descriptionEn: `Top-up with code (${found.code})`,
      method: store.lang === 'ar' ? 'كود شحن' : 'Recharge Code',
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      rechargeCodes: s.rechargeCodes.map((c) =>
        c.code === found.code ? { ...c, used: true, usedBy: currentUser.phone } : c
      ),
      users: s.users.map((u) =>
        u.id === currentUser.id ? { ...u, walletBalance: u.walletBalance + found.amount } : u
      ),
      transactions: [tx, ...s.transactions],
    }));
    return { ok: true, amount: found.amount };
  };

  const submitRechargeRequest = (req: {
    method: 'فودافون كاش' | 'اتصالات كاش' | 'إنستاباي';
    senderPhone: string;
    amount: number;
    referenceNumber: string;
  }) => {
    if (!currentUser) return { ok: false };
    const newReq: RechargeRequest = {
      id: `req-${Date.now()}`,
      userId: currentUser.id,
      userName: `${currentUser.firstName} ${currentUser.lastName}`,
      userPhone: currentUser.phone,
      method: req.method,
      senderPhone: req.senderPhone.trim(),
      amount: req.amount,
      referenceNumber: req.referenceNumber.trim(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({ ...s, rechargeRequests: [newReq, ...s.rechargeRequests] }));
    return { ok: true };
  };

  const redeemPrize = (prizeId: string) => {
    if (!currentUser) {
      return { ok: false, error: store.lang === 'ar' ? 'سجّل دخولك أولًا.' : 'Sign in first.' };
    }
    const prize = store.prizes.find((p) => p.id === prizeId);
    if (!prize) return { ok: false, error: 'Prize not found' };
    if (prize.stock <= 0) {
      return { ok: false, error: store.lang === 'ar' ? 'الكمية نفدت حاليًا.' : 'Out of stock.' };
    }
    if (currentUser.points < prize.costPoints) {
      return {
        ok: false,
        error: store.lang === 'ar' ? 'نقطك غير كافية لاستبدال الجائزة دي.' : 'Not enough points.',
      };
    }
    const code = `WIN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const redemption: PrizeRedemption = {
      id: `red-${Date.now()}`,
      userId: currentUser.id,
      prizeId: prize.id,
      prizeTitle: store.lang === 'ar' ? prize.titleAr : prize.titleEn,
      costPoints: prize.costPoints,
      code,
      redeemedAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      users: s.users.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              points: u.points - prize.costPoints,
              walletBalance:
                prize.id === 'p-1'
                  ? u.walletBalance + 150
                  : prize.id === 'p-5'
                  ? u.walletBalance + 50
                  : u.walletBalance,
            }
          : u
      ),
      prizes: s.prizes.map((p) => (p.id === prizeId ? { ...p, stock: p.stock - 1 } : p)),
      redemptions: [redemption, ...s.redemptions],
    }));
    return { ok: true, redemption };
  };

  // Admin methods
  const approveUser = (userId: string) =>
    setStore((s) => ({
      ...s,
      users: s.users.map((u) => (u.id === userId ? { ...u, status: 'active' } : u)),
    }));

  const suspendUser = (userId: string) =>
    setStore((s) => ({
      ...s,
      users: s.users.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'suspended' ? 'active' : 'suspended' } : u
      ),
    }));

  const adjustUserWallet = (userId: string, delta: number, reason: string) => {
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      userId,
      type: delta >= 0 ? 'deposit' : 'refund',
      amount: delta,
      descriptionAr: reason || (delta >= 0 ? 'شحن رصيد من الإدارة' : 'تعديل رصيد من الإدارة'),
      descriptionEn: reason || 'Admin wallet adjustment',
      method: 'الإدارة',
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      users: s.users.map((u) =>
        u.id === userId ? { ...u, walletBalance: Math.max(0, u.walletBalance + delta) } : u
      ),
      transactions: [tx, ...s.transactions],
    }));
  };

  const approveRechargeRequest = (reqId: string) => {
    const req = store.rechargeRequests.find((r) => r.id === reqId);
    if (!req || req.status !== 'pending') return;
    const tx: WalletTransaction = {
      id: `tx-${Date.now()}`,
      userId: req.userId,
      type: 'deposit',
      amount: req.amount,
      descriptionAr: `قبول طلب شحن (${req.method}) — ${req.referenceNumber}`,
      descriptionEn: `Approved top-up (${req.referenceNumber})`,
      method: req.method,
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({
      ...s,
      rechargeRequests: s.rechargeRequests.map((r) =>
        r.id === reqId ? { ...r, status: 'approved' } : r
      ),
      users: s.users.map((u) =>
        u.id === req.userId ? { ...u, walletBalance: u.walletBalance + req.amount } : u
      ),
      transactions: [tx, ...s.transactions],
    }));
  };

  const rejectRechargeRequest = (reqId: string) =>
    setStore((s) => ({
      ...s,
      rechargeRequests: s.rechargeRequests.map((r) =>
        r.id === reqId ? { ...r, status: 'rejected' } : r
      ),
    }));

  const generateRechargeCode = (amount: number, customCode?: string) => {
    const code = (customCode?.trim().toUpperCase() ||
      `PHY-${Math.random().toString(36).slice(2, 7).toUpperCase()}`);
    const newCode: RechargeCode = {
      code,
      amount,
      used: false,
      createdAt: new Date().toISOString(),
    };
    setStore((s) => ({ ...s, rechargeCodes: [newCode, ...s.rechargeCodes] }));
    return newCode;
  };

  const addCourse = (course: Omit<Course, 'id' | 'lessons'>) => {
    const newCourse: Course = {
      ...course,
      id: `c-${Date.now()}`,
      lessons: [
        {
          id: `l-${Date.now()}`,
          courseId: `c-${Date.now()}`,
          titleAr: 'المحاضرة الأولى — مقدمة وتمهيد',
          titleEn: 'Lecture 1 — Introduction',
          durationMin: 45,
          summaryAr: course.descriptionAr,
          summaryEn: course.descriptionEn,
          chapters: [{ time: '00:00', labelAr: 'بداية المحاضرة', labelEn: 'Lecture Start' }],
          videoTopic: 'ohm',
          formula: course.formula,
          keyPointsAr: course.featuresAr,
          keyPointsEn: course.featuresEn,
          pdfNoteAr: 'ملزمة المحاضرة الأولى PDF.',
          assessmentId: 'a-ohm',
          comments: [],
        },
      ],
    };
    setStore((s) => ({ ...s, courses: [newCourse, ...s.courses] }));
  };

  const deleteCourse = (courseId: string) =>
    setStore((s) => ({ ...s, courses: s.courses.filter((c) => c.id !== courseId) }));

  const addLocation = (loc: Omit<LocationItem, 'id'>) =>
    setStore((s) => ({
      ...s,
      locations: [{ ...loc, id: `loc-${Date.now()}` }, ...s.locations],
    }));

  const deleteLocation = (locId: string) =>
    setStore((s) => ({ ...s, locations: s.locations.filter((l) => l.id !== locId) }));

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setStore(DEFAULT_STORE);
  };

  return (
    <AppContext.Provider
      value={{
        lang: store.lang,
        dark: store.dark,
        setLang,
        toggleLang,
        toggleDark,
        currentUser,
        users: store.users,
        courses: store.courses,
        assessments: store.assessments,
        attempts: store.attempts,
        transactions: store.transactions,
        rechargeCodes: store.rechargeCodes,
        rechargeRequests: store.rechargeRequests,
        prizes: store.prizes,
        redemptions: store.redemptions,
        attendance: store.attendance,
        locations: store.locations,
        loginStudent,
        loginParent,
        registerStudent,
        logout,
        updateProfile,
        enrollCourse,
        toggleLessonComplete,
        addLessonComment,
        submitAssessment,
        redeemRechargeCode,
        submitRechargeRequest,
        redeemPrize,
        approveUser,
        suspendUser,
        adjustUserWallet,
        approveRechargeRequest,
        rejectRechargeRequest,
        generateRechargeCode,
        addCourse,
        deleteCourse,
        addLocation,
        deleteLocation,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
