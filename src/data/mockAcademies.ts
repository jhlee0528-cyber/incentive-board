/**
 * 학원 더미 데이터
 */

import type { Academy } from '../types/academy';
import { calculateVolumeTier, calculateUnitPrice, calculateAcademyRevenue } from '../utils/incentiveCalculator';

// 날짜 헬퍼 함수
function getDateFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString();
}

function getDateAgo(days: number): string {
  return getDateFromNow(-days);
}

// 학원 더미 데이터 생성 함수
function createAcademy(
  id: string,
  name: string,
  directorName: string,
  studentCount: number,
  paymentPlan: 'monthly' | 'annual',
  status: Academy['status'],
  trialEndDays?: number,
  activityRate?: number,
  needsContact?: boolean
): Academy {
  const volumeTier = calculateVolumeTier(studentCount).tier;
  const unitPrice = calculateUnitPrice(studentCount, paymentPlan);
  const monthlyRevenue = calculateAcademyRevenue(studentCount, paymentPlan);

  const academy: Academy = {
    id,
    name,
    directorName,
    studentCount,
    paymentPlan,
    volumeTier,
    status,
    monthlyRevenue,
    unitPrice,
    createdDate: getDateAgo(Math.floor(Math.random() * 365)),
  };

  if (trialEndDays !== undefined) {
    academy.trialEndDate = getDateFromNow(trialEndDays);
    academy.daysUntilTrialEnd = trialEndDays;
  }

  if (activityRate !== undefined) {
    academy.activityRate = activityRate;
    academy.booksRead = Math.floor(studentCount * activityRate * 0.05);
    academy.lastActivityDate = getDateAgo(Math.floor(Math.random() * 7));
  }

  if (needsContact) {
    academy.needsContact = true;
  }

  return academy;
}

// 학원 목록 (20개)
export const mockAcademies: Academy[] = [
  // 무료체험 학원들 (전환임박 5개 포함)
  createAcademy('trial-1', '서초스마트학원', '김영희', 45, 'annual', 'trial_ending', 3, 89, true),
  createAcademy('trial-2', '강남영어나라', '이철수', 32, 'annual', 'trial_ending', 5, 92, true),
  createAcademy('trial-3', '목동키즈러닝센터', '박민수', 28, 'monthly', 'trial_ending', 6, 78, true),
  createAcademy('trial-4', '분당글로벌아카데미', '정수진', 55, 'annual', 'trial_ending', 7, 85, true),
  createAcademy('trial-5', '일산리더스학원', '최동욱', 38, 'annual', 'trial_ending', 4, 91, true),

  createAcademy('trial-6', '평촌영재교육센터', '강미란', 22, 'monthly', 'trial', 15, 72),
  createAcademy('trial-7', '수원스타학원', '윤지호', 18, 'monthly', 'trial', 18, 65),
  createAcademy('trial-8', '안양리딩클럽', '한상민', 25, 'annual', 'trial', 12, 88),

  // 유료전환 학원들 (12개) - 총 300명
  createAcademy('active-1', '대치프리미엄학원', '조현우', 85, 'annual', 'active', undefined, 94),
  createAcademy('active-2', '반포에이스학원', '신지은', 42, 'annual', 'active', undefined, 87),
  createAcademy('active-3', '압구정브릿지학원', '김태현', 35, 'annual', 'active', undefined, 91),
  createAcademy('active-4', '잠실리더십센터', '이소영', 28, 'monthly', 'active', undefined, 83),
  createAcademy('active-5', '송파영어마을', '박준형', 22, 'monthly', 'active', undefined, 79),
  createAcademy('active-6', '용산글로벌학원', '최은정', 18, 'annual', 'active', undefined, 88),
  createAcademy('active-7', '마포스마트스쿨', '정민호', 15, 'monthly', 'active', undefined, 76),
  createAcademy('active-8', '성북키즈아카데미', '강수현', 12, 'monthly', 'active', undefined, 82),
  createAcademy('active-9', '동대문리딩센터', '윤서연', 10, 'monthly', 'active', undefined, 74),
  createAcademy('active-10', '노원브레인학원', '한지우', 8, 'monthly', 'active', undefined, 85),
  createAcademy('active-11', '도봉영재교육원', '조민정', 15, 'annual', 'active', undefined, 90),
  createAcademy('active-12', '강북스타학원', '신동혁', 10, 'monthly', 'active', undefined, 77),

  // 이탈위험 학원들 (3개)
  createAcademy('risk-1', '관악러닝센터', '김현수', 12, 'monthly', 'at_risk', undefined, 45, true),
  createAcademy('risk-2', '금천키즈클럽', '이미경', 8, 'monthly', 'at_risk', undefined, 38, true),
  createAcademy('risk-3', '구로영어나라', '박성진', 6, 'monthly', 'at_risk', undefined, 52, true),
];

// 학원 통계 계산
export function getAcademyStats() {
  const stats = {
    total: mockAcademies.length,
    trial: 0,
    trialEnding: 0,
    active: 0,
    atRisk: 0,
    churned: 0,
  };

  mockAcademies.forEach((academy) => {
    switch (academy.status) {
      case 'trial':
        stats.trial++;
        break;
      case 'trial_ending':
        stats.trialEnding++;
        break;
      case 'active':
        stats.active++;
        break;
      case 'at_risk':
        stats.atRisk++;
        break;
      case 'churned':
        stats.churned++;
        break;
    }
  });

  return stats;
}

// 총 유료 학생 수 계산
export function getTotalPaidStudents(): number {
  return mockAcademies
    .filter((a) => a.status === 'active' || a.status === 'at_risk')
    .reduce((sum, academy) => sum + academy.studentCount, 0);
}

// 총 무료체험 학생 수 계산
export function getTotalTrialStudents(): number {
  return mockAcademies
    .filter((a) => a.status === 'trial' || a.status === 'trial_ending')
    .reduce((sum, academy) => sum + academy.studentCount, 0);
}

// 총 월 매출 계산
export function getTotalRevenue(): number {
  return mockAcademies
    .filter((a) => a.status === 'active' || a.status === 'at_risk')
    .reduce((sum, academy) => sum + academy.monthlyRevenue, 0);
}

// 평균 단가 계산
export function getAverageUnitPrice(): number {
  const activeAcademies = mockAcademies.filter((a) => a.status === 'active' || a.status === 'at_risk');
  if (activeAcademies.length === 0) return 7900;

  const totalRevenue = activeAcademies.reduce((sum, a) => sum + a.monthlyRevenue, 0);
  const totalStudents = activeAcademies.reduce((sum, a) => sum + a.studentCount, 0);

  return totalRevenue / totalStudents;
}
