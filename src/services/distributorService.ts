/**
 * 총판 서비스
 * 추후 실제 API 연동 시 이 파일만 수정
 */

import type { Distributor } from '../types/distributor';
import { mockDistributor } from '../data/mockDistributor';

/**
 * 현재 총판 정보 가져오기
 */
export async function getDistributor(): Promise<Distributor> {
  // TODO: 실제 API 호출로 교체
  // const response = await fetch('/api/distributor/me');
  // return response.json();

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDistributor);
    }, 100);
  });
}
