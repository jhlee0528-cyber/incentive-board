/**
 * 인센티브 서비스
 * 추후 실제 API 연동 시 이 파일만 수정
 */

import type { IncentiveCalculation, TrialConversionSimulation } from '../types/incentive';
import {
  calculateIncentive,
  simulateTrialConversion,
  simulateRevenue,
} from '../utils/incentiveCalculator';
import { getTotalPaidStudents, getTotalRevenue, getAverageUnitPrice } from '../data/mockAcademies';

/**
 * 현재 인센티브 계산
 */
export async function getCurrentIncentive(): Promise<IncentiveCalculation> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch('/api/incentive/current');
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      const totalRevenue = getTotalRevenue();
      const totalStudents = getTotalPaidStudents();
      const result = calculateIncentive(totalRevenue, totalStudents);
      resolve(result);
    }, 100);
  });
}

/**
 * 무료체험 전환 시뮬레이션
 * @param trialStudents 무료체험 학생 수
 * @param conversionRate 전환율
 */
export async function getTrialConversionSimulation(
  trialStudents: number,
  conversionRate: number
): Promise<TrialConversionSimulation> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch('/api/incentive/simulate-trial', {
  //   method: 'POST',
  //   body: JSON.stringify({ trialStudents, conversionRate }),
  // });
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      const currentPaidStudents = getTotalPaidStudents();
      const currentRevenue = getTotalRevenue();
      const averageUnitPrice = getAverageUnitPrice();

      const result = simulateTrialConversion(
        currentPaidStudents,
        currentRevenue,
        trialStudents,
        conversionRate,
        averageUnitPrice
      );
      resolve(result);
    }, 100);
  });
}

/**
 * 수익 시뮬레이터
 */
export async function getRevenueSimulation(
  additionalAcademies: number,
  studentsPerAcademy: number,
  paymentPlan: 'monthly' | 'annual',
  conversionRate: number
) {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch('/api/incentive/simulate-revenue', {
  //   method: 'POST',
  //   body: JSON.stringify({ additionalAcademies, studentsPerAcademy, paymentPlan, conversionRate }),
  // });
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      const currentPaidStudents = getTotalPaidStudents();
      const currentRevenue = getTotalRevenue();

      const result = simulateRevenue(
        currentPaidStudents,
        currentRevenue,
        additionalAcademies,
        studentsPerAcademy,
        paymentPlan,
        conversionRate
      );
      resolve(result);
    }, 100);
  });
}
