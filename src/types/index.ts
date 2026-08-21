export type UserRole = 'apprentice' | 'master' | 'employer' | 'admin';

export interface UserAccount {
  id: string;
  email: string;
  password?: string;
  role: UserRole;
  fullName: string;
  phone: string;
  profileId: string;
  avatarUrl: string;
  createdAt: string;
}

export interface ApprenticeProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  trade: string;
  subTrades?: string[];
  location: string;
  bio?: string;
  level: number; // e.g. Level 2
  levelName: string; // e.g. "Apprentice (Level 2)"
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  passportId: string;
  dateOfBirth?: string;
  memberSince: string;
}

export interface MasterProfile {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  trade: string;
  specialistTitle: string; // e.g. "Plumbing Specialist"
  location: string;
  distance?: string;
  workshopName?: string;
  bio: string;
  experienceYears: number;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  tier: 'Elite' | 'Senior' | 'Master';
  earnings: number;
  availability: 'Available Now' | 'Busy' | 'Not Taking Apprentices';
  worksRecordedCount: number;
  worksVerifiedCount: number;
  skills: string[];
  tags: string[];
  reviews?: {
    id: string;
    authorName: string;
    authorAvatar: string;
    rating: number;
    date: string;
    comment: string;
  }[];
}

export type ApprenticeshipStatus = 'pending' | 'active' | 'completed' | 'paused' | 'disputed' | 'rejected';

export interface Apprenticeship {
  id: string;
  code: string; // e.g. "OP-APP-2026-00452"
  masterId: string;
  apprenticeId: string;
  trade: string;
  startDate: string;
  status: ApprenticeshipStatus;
  notes?: string;
  createdAt: string;
}

export type ApprenticeRoleInTask = 'Observed' | 'Assisted' | 'Supervised' | 'Independent';
export type WorkStatus = 'pending_confirmation' | 'confirmed' | 'disputed';

export interface WorkRecord {
  id: string;
  apprenticeshipId: string;
  masterId: string;
  masterName: string;
  apprenticeId: string;
  apprenticeName: string;
  trade: string;
  taskTitle: string;
  description: string;
  dateCompleted: string;
  location: string;
  role: ApprenticeRoleInTask;
  photos: string[];
  status: WorkStatus;
  createdAt: string;
  assessment?: CompetencyAssessment;
  dispute?: DisputeRecord;
}

export interface CompetencyAssessment {
  id: string;
  workRecordId: string;
  masterId: string;
  apprenticeId: string;
  date: string;
  technicalSkill: number; // 1-5
  understanding: number; // 1-5
  qualityOfWork: number; // 1-5
  safetyPractices: number; // 1-5
  workAttitude: number; // 1-5
  overallRating: number; // calculated average 1-5
  ratingLabel: 'Poor' | 'Fair' | 'Good' | 'Very Good' | 'Excellent';
  feedback: string;
}

export interface DisputeRecord {
  id: string;
  workRecordId: string;
  apprenticeId: string;
  reason: string;
  details?: string;
  date: string;
  status: 'Open' | 'Under Review' | 'Resolved' | 'Rejected';
  resolutionNotes?: string;
}

export interface VerifiedCompetency {
  name: string;
  level: 'Developing' | 'Intermediate' | 'Advanced' | 'Verified';
  verifiedDate: string;
  workCount: number;
}

export interface SkillPassportBadge {
  id: string;
  name: string;
  description: string;
  earnedDate: string;
  iconType: 'shield' | 'star' | 'trophy' | 'chart';
}

export interface SkillPassport {
  id: string;
  passportId: string; // e.g. "OP-PLB-2025-000123"
  apprenticeId: string;
  fullName: string;
  avatarUrl: string;
  trade: string;
  tradeBadge: string;
  dateOfBirth: string;
  location: string;
  memberSince: string;
  skillLevel: 'DEVELOPING' | 'INTERMEDIATE' | 'ADVANCED' | 'MASTER';
  overallScorePercent: number; // e.g. 87%
  starRating: number; // e.g. 4.6
  verifiedWorksCount: number;
  assessmentsCompletedCount: number;
  totalExperience: string; // e.g. "2 Years 4 Months"
  masterName: string;
  status: 'valid' | 'under_review' | 'revoked';
  issuedDate: string;
  authorizedSignature: string;
  competencies: VerifiedCompetency[];
  badges: SkillPassportBadge[];
}

export interface InAppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'work_submitted' | 'work_confirmed' | 'work_disputed' | 'connection_request' | 'connection_accepted' | 'badge_earned' | 'system';
  timestamp: string;
  timeAgo: string;
  read: boolean;
  actionUrl?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  targetUser?: string;
  timestamp: string;
  details: string;
}
