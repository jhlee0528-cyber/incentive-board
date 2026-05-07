/**
 * 인센티브 관련 타입 정의
 */

// 총판 등급
export type IncentiveTier = 'Entry' | 'Growing' | 'Solid' | 'Power' | 'Elite';

// 볼륨 할인 티어
export type VolumeTier = 'Basic' | 'Level 1' | 'Level 2' | 'Level 3' | 'Enterprise';

// 결제 플랜
export type PaymentPlan = 'monthly' | 'annual';

// 구독 상태
export type SubscriptionStatus =
  | 'trial'          // 무료체험
  | 'trial_ending'   // 전환임박
  | 'active'         // 유료전환
  | 'at_risk'        // 이탈위험
  | 'churned';       // 이탈

// 총판 등급별 정보
export interface TierInfo {
  tier: IncentiveTier;
  minStudents: number;
  maxStudents: number | null;
  commissionRate: number; // 유지수당률 (%)
}

// 볼륨 할인 정보
export interface VolumeDiscountInfo {
  tier: VolumeTier;
  minStudents: number;
  maxStudents: number | null;
  discountRate: number; // 할인율 (%)
}

// 인센티브 계산 결과
export interface IncentiveCalculation {
  // 현재 상태
  currentStudents: number;
  currentTier: IncentiveTier;
  currentCommissionRate: number;

  // 유지수당
  monthlyMaintenance: number;

  // 신규 유치수당
  acquisitionIncentive: number;

  // 총 예상 인센티브
  totalIncentive: number;

  // 다음 등급 정보
  nextTier: IncentiveTier | null;
  studentsToNextTier: number;
}

// 무료체험 전환 시뮬레이션
export interface TrialConversionSimulation {
  currentPaidStudents: number;
  trialStudents: number;
  conversionRate: number; // % (0-100)

  convertedStudents: number;
  totalPaidStudents: number;

  newTier: IncentiveTier;
  newCommissionRate: number;

  firstMonthAcquisition: number;
  monthlyMaintenance: number;
  totalFirstMonth: number;
}
