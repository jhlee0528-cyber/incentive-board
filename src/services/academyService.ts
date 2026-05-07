/**
 * 학원 서비스
 * 추후 실제 API 연동 시 이 파일만 수정
 */

import type { Academy, AcademyFilter, AcademyStats } from '../types/academy';
import { mockAcademies, getAcademyStats } from '../data/mockAcademies';

/**
 * 학원 목록 가져오기
 * @param filter 필터
 */
export async function getAcademies(filter: AcademyFilter = 'all'): Promise<Academy[]> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch(`/api/academies?filter=${filter}`);
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = mockAcademies;

      switch (filter) {
        case 'trial':
          filtered = mockAcademies.filter((a) => a.status === 'trial');
          break;
        case 'trial_ending':
          filtered = mockAcademies.filter((a) => a.status === 'trial_ending');
          break;
        case 'active':
          filtered = mockAcademies.filter((a) => a.status === 'active');
          break;
        case 'at_risk':
          filtered = mockAcademies.filter((a) => a.status === 'at_risk');
          break;
        default:
          // 'all'
          filtered = mockAcademies;
      }

      resolve(filtered);
    }, 100);
  });
}

/**
 * 학원 상세 정보 가져오기
 * @param id 학원 ID
 */
export async function getAcademy(id: string): Promise<Academy | null> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch(`/api/academies/${id}`);
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      const academy = mockAcademies.find((a) => a.id === id);
      resolve(academy || null);
    }, 100);
  });
}

/**
 * 학원 통계 가져오기
 */
export async function getStats(): Promise<AcademyStats> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch('/api/academies/stats');
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getAcademyStats());
    }, 100);
  });
}
