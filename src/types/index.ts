export type Language = 'ar' | 'en';
export type UserRole = 'student' | 'parent' | 'admin';
export type AccountStatus = 'active' | 'pending' | 'suspended';
export type StudyMode = 'center' | 'online';

export type AcademicGrade =
  | 'الصف الأول الثانوي'
  | 'الصف الثاني الثانوي'
  | 'الصف الثالث الثانوي'
  | 'الصف الثاني الثانوي أزهر';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  password?: string;
  role: UserRole;
  status: AccountStatus;
  gender?: 'male' | 'female';
  governorate?: string;
  studyMode?: StudyMode;
  grade?: AcademicGrade;
  parentPhone?: string;
  linkedStudentId?: string;
  idCardImage?: string;
  walletBalance: number;
  points: number;
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  createdAt: string;
  avatar?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  titleAr: string;
  titleEn: string;
  durationMin: number;
  summaryAr: string;
  summaryEn: string;
  chapters: { time: string; labelAr: string; labelEn: string }[];
  videoTopic: 'waves' | 'ohm' | 'magnetism' | 'optics' | 'modern' | 'kirchhoff';
  formula: string;
  keyPointsAr: string[];
  keyPointsEn: string[];
  pdfNoteAr: string;
  assessmentId?: string;
  comments: LessonComment[];
}

export interface LessonComment {
  id: string;
  authorName: string;
  authorRole: UserRole;
  text: string;
  createdAt: string;
}

export interface Course {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  grade: AcademicGrade;
  gradeEn: string;
  price: number;
  lectureCount: number;
  totalHours: number;
  themeColor: 'purple' | 'cyan' | 'indigo' | 'emerald' | 'coral';
  badgeAr?: string;
  badgeEn?: string;
  formula: string;
  iconKey: 'wave' | 'zap' | 'magnet' | 'atom' | 'gauge' | 'exam';
  featuresAr: string[];
  featuresEn: string[];
  lessons: Lesson[];
}

export interface Question {
  id: string;
  textAr: string;
  textEn: string;
  formula?: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface Assessment {
  id: string;
  courseId: string;
  titleAr: string;
  titleEn: string;
  grade: AcademicGrade;
  durationMin: number;
  pointsReward: number;
  passScore: number;
  questions: Question[];
}

export interface ExamAttempt {
  id: string;
  userId: string;
  assessmentId: string;
  score: number;
  total: number;
  percentage: number;
  answers: number[];
  passed: boolean;
  submittedAt: string;
  timeSpentSec: number;
}

export interface WalletTransaction {
  id: string;
  userId: string;
  type: 'deposit' | 'purchase' | 'refund' | 'reward';
  amount: number;
  descriptionAr: string;
  descriptionEn: string;
  method?: string;
  createdAt: string;
}

export interface RechargeCode {
  code: string;
  amount: number;
  used: boolean;
  usedBy?: string;
  createdAt: string;
}

export interface RechargeRequest {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  method: 'فودافون كاش' | 'اتصالات كاش' | 'إنستاباي';
  senderPhone: string;
  amount: number;
  referenceNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Prize {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  costPoints: number;
  stock: number;
  category: 'book' | 'wallet' | 'merch' | 'session';
  badgeAr: string;
  badgeEn: string;
}

export interface PrizeRedemption {
  id: string;
  userId: string;
  prizeId: string;
  prizeTitle: string;
  costPoints: number;
  code: string;
  redeemedAt: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  titleAr: string;
  status: 'present' | 'late' | 'absent';
  mode: StudyMode;
}

export interface LocationItem {
  id: string;
  type: 'center' | 'bookshop';
  nameAr: string;
  nameEn: string;
  cityAr: string;
  cityEn: string;
  addressAr: string;
  addressEn: string;
  scheduleAr: string;
  scheduleEn: string;
  phone: string;
}
