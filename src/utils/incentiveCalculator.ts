/**
 * 인센티브 계산 로직
 */

import type {
  TierInfo,
  VolumeDiscountInfo,
  IncentiveCalculation,
  TrialConversionSimulation,
  PaymentPlan,
} from '../types/incentive';

// 기본 가격
export const BASE_PRICE = {
  monthly: 9900,
  annual: 7900, // 월 환산
};

// 총판 등급 정보
export const TIER_INFO: TierInfo[] = [
  { tier: 'Entry', minStudents: 0, maxStudents: 500, commissionRate: 12 },
  { tier: 'Growing', minStudents: 501, maxStudents: 1800, commissionRate: 14 },
  { tier: 'Solid', minStudents: 1801, maxStudents: 3500, commissionRate: 16 },
  { tier: 'Power', minStudents: 3501, maxStudents: 5000, commissionRate: 18 },
  { tier: 'Elite', minStudents: 5001, maxStudents: null, commissionRate: 20 },
];

// 볼륨 할인 정보
export const VOLUME_DISCOUNT_INFO: VolumeDiscountInfo[] = [
  { tier: 'Basic', minStudents: 1, maxStudents: 10, discountRate: 0 },
  { tier: 'Level 1', minStudents: 11, maxStudents: 50, discountRate: 5 },
  { tier: 'Level 2', minStudents: 51, maxStudents: 150, discountRate: 12 },
  { tier: 'Level 3', minStudents: 151, maxStudents: 300, discountRate: 17 },
  { tier: 'Enterprise', minStudents: 301, maxStudents: null, discountRate: 20 },
];

// 유치수당률
export const ACQUISITION_RATE = 40; // %

/**
 * 총판 등급 계산
 * @param totalStudents 전체 유료 학생 수
 * @returns 등급 정보
 */
export function calculateTier(totalStudents: number): TierInfo {
  for (const tier of TIER_INFO) {
    if (tier.maxStudents === null || totalStudents <= tier.maxStudents) {
      return tier;
    }
  }
  return TIER_INFO[TIER_INFO.length - 1];
}

/**
 * 볼륨 할인 티어 계산
 * @param academyStudents 학원의 학생 수
 * @returns 볼륨 할인 정보
 */
export function calculateVolumeTier(academyStudents: number): VolumeDiscountInfo {
  for (const tier of VOLUME_DISCOUNT_INFO) {
    if (tier.maxStudents === null || academyStudents <= tier.maxStudents) {
      return tier;
    }
  }
  return VOLUME_DISCOUNT_INFO[VOLUME_DISCOUNT_INFO.length - 1];
}

/**
 * 학원별 실제 적용 단가 계산
 * @param academyStudents 학원의 학생 수
 * @param paymentPlan 결제 플랜
 * @returns 학생 1인당 실제 단가
 */
export function calculateUnitPrice(academyStudents: number, paymentPlan: PaymentPlan): number {
  const basePrice = BASE_PRICE[paymentPlan];
  const volumeTier = calculateVolumeTier(academyStudents);
  const discount = volumeTier.discountRate / 100;

  return basePrice * (1 - discount);
}

/**
 * 학원 월 매출 계산
 * @param academyStudents 학원의 학생 수
 * @param paymentPlan 결제 플랜
 * @returns 월 매출
 */
export function calculateAcademyRevenue(academyStudents: number, paymentPlan: PaymentPlan): number {
  const unitPrice = calculateUnitPrice(academyStudents, paymentPlan);
  return unitPrice * academyStudents;
}

/**
 * 다음 등급까지 남은 학생 수 계산
 * @param currentStudents 현재 학생 수
 * @returns 남은 학생 수 (최고 등급이면 0)
 */
export function calculateStudentsToNextTier(currentStudents: number): number {
  const currentTier = calculateTier(currentStudents);
  const currentIndex = TIER_INFO.findIndex((t) => t.tier === currentTier.tier);

  if (currentIndex === TIER_INFO.length - 1) {
    return 0; // 최고 등급
  }

  const nextTier = TIER_INFO[currentIndex + 1];
  return nextTier.minStudents - currentStudents;
}

/**
 * 다음 등급 정보 가져오기
 * @param currentStudents 현재 학생 수
 * @returns 다음 등급 정보 (최고 등급이면 null)
 */
export function getNextTier(currentStudents: number): TierInfo | null {
  const currentTier = calculateTier(currentStudents);
  const currentIndex = TIER_INFO.findIndex((t) => t.tier === currentTier.tier);

  if (currentIndex === TIER_INFO.length - 1) {
    return null;
  }

  return TIER_INFO[currentIndex + 1];
}

/**
 * 총 유료 학생 수 기준 총판 전체 월 매출 계산
 * @param totalRevenue 총판이 관리하는 전체 학원의 월 매출 합계
 * @param totalStudents 총 유료 학생 수
 * @returns 인센티브 계산 결과
 */
export function calculateIncentive(
  totalRevenue: number,
  totalStudents: number,
  _newStudents: number = 0,
  newRevenue: number = 0
): IncentiveCalculation {
  const tierInfo = calculateTier(totalStudents);
  const commissionRate = tierInfo.commissionRate / 100;

  const monthlyMaintenance = totalRevenue * commissionRate;
  const acquisitionIncentive = newRevenue * (ACQUISITION_RATE / 100);
  const totalIncentive = monthlyMaintenance + acquisitionIncentive;

  const nextTier = getNextTier(totalStudents);
  const studentsToNextTier = calculateStudentsToNextTier(totalStudents);

  return {
    currentStudents: totalStudents,
    currentTier: tierInfo.tier,
    currentCommissionRate: tierInfo.commissionRate,
    monthlyMaintenance,
    acquisitionIncentive,
    totalIncentive,
    nextTier: nextTier?.tier ?? null,
    studentsToNextTier,
  };
}

/**
 * 무료체험 전환 시뮬레이션
 * @param currentPaidStudents 현재 유료 학생 수
 * @param currentRevenue 현재 월 매출
 * @param trialStudents 무료체험 학생 수
 * @param conversionRate 전환율 (0-100)
 * @param averageUnitPrice 평균 단가
 * @returns 시뮬레이션 결과
 */
export function simulateTrialConversion(
  currentPaidStudents: number,
  currentRevenue: number,
  trialStudents: number,
  conversionRate: number,
  averageUnitPrice: number
): TrialConversionSimulation {
  const convertedStudents = Math.round((trialStudents * conversionRate) / 100);
  const totalPaidStudents = currentPaidStudents + convertedStudents;

  const newTierInfo = calculateTier(totalPaidStudents);
  const newCommissionRate = newTierInfo.commissionRate;

  const additionalRevenue = convertedStudents * averageUnitPrice;
  const totalRevenue = currentRevenue + additionalRevenue;

  const firstMonthAcquisition = additionalRevenue * (ACQUISITION_RATE / 100);
  const monthlyMaintenance = totalRevenue * (newCommissionRate / 100);
  const totalFirstMonth = firstMonthAcquisition + monthlyMaintenance;

  return {
    currentPaidStudents,
    trialStudents,
    conversionRate,
    convertedStudents,
    totalPaidStudents,
    newTier: newTierInfo.tier,
    newCommissionRate,
    firstMonthAcquisition,
    monthlyMaintenance,
    totalFirstMonth,
  };
}

/**
 * 수익 시뮬레이터 계산
 * @param currentPaidStudents 현재 유료 학생 수
 * @param currentRevenue 현재 월 매출
 * @param additionalAcademies 추가할 학원 수
 * @param studentsPerAcademy 학원당 학생 수
 * @param paymentPlan 결제 플랜
 * @param conversionRate 예상 전환율 (0-100)
 * @returns 시뮬레이션 결과
 */
export function simulateRevenue(
  currentPaidStudents: number,
  currentRevenue: number,
  additionalAcademies: number,
  studentsPerAcademy: number,
  paymentPlan: PaymentPlan,
  conversionRate: number
) {
  const totalAdditionalStudents = additionalAcademies * studentsPerAcademy;
  const convertedStudents = Math.round((totalAdditionalStudents * conversionRate) / 100);

  const unitPrice = calculateUnitPrice(studentsPerAcademy, paymentPlan);
  const additionalRevenue = convertedStudents * unitPrice;

  const newTotalStudents = currentPaidStudents + convertedStudents;
  const newTotalRevenue = currentRevenue + additionalRevenue;

  const currentTier = calculateTier(currentPaidStudents);
  const newTier = calculateTier(newTotalStudents);

  const firstMonthAcquisition = additionalRevenue * (ACQUISITION_RATE / 100);
  const newMonthlyMaintenance = newTotalRevenue * (newTier.commissionRate / 100);
  const currentMonthlyMaintenance = currentRevenue * (currentTier.commissionRate / 100);
  const maintenanceIncrease = newMonthlyMaintenance - currentMonthlyMaintenance;

  const studentsToNextTier = calculateStudentsToNextTier(newTotalStudents);
  const nextTier = getNextTier(newTotalStudents);

  return {
    additionalStudents: convertedStudents,
    additionalRevenue,
    firstMonthAcquisition,
    maintenanceIncrease,
    newMonthlyMaintenance,
    totalFirstMonth: firstMonthAcquisition + newMonthlyMaintenance,
    currentTier: currentTier.tier,
    newTier: newTier.tier,
    tierChanged: currentTier.tier !== newTier.tier,
    studentsToNextTier,
    nextTier: nextTier?.tier ?? null,
  };
}
