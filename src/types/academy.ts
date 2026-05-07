/**
 * 학원 관련 타입 정의
 */

import type { PaymentPlan, SubscriptionStatus, VolumeTier } from './incentive';

// 학원 정보
export interface Academy {
  id: string;
  name: string;
  directorName: string;
  studentCount: number;
  paymentPlan: PaymentPlan;
  volumeTier: VolumeTier;
  status: SubscriptionStatus;

  // 무료체험 관련
  trialEndDate?: string; // ISO date string
  daysUntilTrialEnd?: number;

  // 활동 정보
  activityRate?: number; // % (0-100)
  booksRead?: number;
  lastActivityDate?: string; // ISO date string

  // 재무 정보
  monthlyRevenue: number; // 학원의 월 매출
  unitPrice: number; // 학생 1인당 적용 단가

  // 메모
  notes?: string;
  needsContact?: boolean; // 연락 필요 여부

  createdDate: string; // ISO date string
}

// 학원 필터
export type AcademyFilter = 'all' | 'trial' | 'trial_ending' | 'active' | 'at_risk';

// 학원 통계
export interface AcademyStats {
  total: number;
  trial: number;
  trialEnding: number;
  active: number;
  atRisk: number;
  churned: number;
}
