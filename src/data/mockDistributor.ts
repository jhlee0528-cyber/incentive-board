/**
 * 총판 더미 데이터
 */

import type { Distributor } from '../types/distributor';
import { calculateTier, calculateIncentive } from '../utils/incentiveCalculator';
import {
  mockAcademies,
  getTotalPaidStudents,
  getTotalTrialStudents,
  getTotalRevenue,
} from './mockAcademies';

// 총판 더미 데이터 생성
function createMockDistributor(): Distributor {
  const totalPaidStudents = getTotalPaidStudents();
  const totalTrialStudents = getTotalTrialStudents();
  const totalRevenue = getTotalRevenue();
  const totalAcademies = mockAcademies.length;

  const tierInfo = calculateTier(totalPaidStudents);
  const incentive = calculateIncentive(totalRevenue, totalPaidStudents);

  // 이번 달 신규 유치 (무료체험 → 유료전환 예상)
  const thisMonthAcquisition = 0; // MVP에서는 0으로 설정 (실제로는 이번 달 전환 학원 계산)

  const thisMonthMaintenance = incentive.monthlyMaintenance;
  const thisMonthTotal = thisMonthMaintenance + thisMonthAcquisition;

  // 전월 대비 (시뮬레이션)
  const lastMonthTotal = thisMonthTotal * 0.92; // 전월 대비 8% 증가
  const growthRate = ((thisMonthTotal - lastMonthTotal) / lastMonthTotal) * 100;

  // 연락 필요 학원
  const academiesNeedingAttention = mockAcademies.filter(
    (a) => a.needsContact || a.status === 'at_risk'
  ).length;

  return {
    id: 'dist-001',
    name: '이준혁',
    email: 'jhlee0528@dnsoft.co.kr',
    phone: '010-1234-5678',
    currentTier: tierInfo.tier,
    totalPaidStudents,
    totalTrialStudents,
    totalAcademies,
    thisMonthMaintenance,
    thisMonthAcquisition,
    thisMonthTotal,
    lastMonthTotal,
    growthRate,
    academiesNeedingAttention,
    joinDate: '2025-03-15T00:00:00.000Z',
  };
}

export const mockDistributor = createMockDistributor();
