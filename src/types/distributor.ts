/**
 * 총판 관련 타입 정의
 */

import type { IncentiveTier } from './incentive';

// 총판 정보
export interface Distributor {
  id: string;
  name: string;
  email: string;
  phone: string;

  // 현재 상태
  currentTier: IncentiveTier;
  totalPaidStudents: number;
  totalTrialStudents: number;
  totalAcademies: number;

  // 이번 달 수당
  thisMonthMaintenance: number;
  thisMonthAcquisition: number;
  thisMonthTotal: number;

  // 전월 대비
  lastMonthTotal: number;
  growthRate: number; // % (-100 ~ +∞)

  // 알림
  academiesNeedingAttention: number;

  joinDate: string; // ISO date string
}
