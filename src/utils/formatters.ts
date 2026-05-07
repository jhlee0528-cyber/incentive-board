/**
 * 포맷 유틸리티 함수
 */

/**
 * 원화 포맷
 * @param amount 금액
 * @returns 포맷된 문자열 (예: "1,234,567원")
 */
export function formatCurrency(amount: number): string {
  return `${Math.round(amount).toLocaleString('ko-KR')}원`;
}

/**
 * 퍼센트 포맷
 * @param value 값 (0-100)
 * @param decimals 소수점 자리수
 * @returns 포맷된 문자열 (예: "12.5%")
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * 학생 수 포맷
 * @param count 학생 수
 * @returns 포맷된 문자열 (예: "1,234명")
 */
export function formatStudentCount(count: number): string {
  return `${count.toLocaleString('ko-KR')}명`;
}

/**
 * D-day 계산
 * @param targetDate 목표 날짜 (ISO string)
 * @returns D-day (0이면 당일, 음수면 지남)
 */
export function calculateDDay(targetDate: string): number {
  const target = new Date(targetDate);
  const today = new Date();

  // 시간을 00:00:00으로 설정
  target.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diff = target.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * D-day 포맷
 * @param targetDate 목표 날짜 (ISO string)
 * @returns 포맷된 문자열 (예: "D-7", "D-day", "D+3")
 */
export function formatDDay(targetDate: string): string {
  const dday = calculateDDay(targetDate);

  if (dday > 0) {
    return `D-${dday}`;
  } else if (dday === 0) {
    return 'D-day';
  } else {
    return `D+${Math.abs(dday)}`;
  }
}

/**
 * 날짜 포맷
 * @param dateString ISO date string
 * @returns 포맷된 문자열 (예: "2026.05.07")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}.${month}.${day}`;
}

/**
 * 상대 시간 포맷
 * @param dateString ISO date string
 * @returns 포맷된 문자열 (예: "3일 전", "방금 전")
 */
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 30) {
    return formatDate(dateString);
  } else if (days > 0) {
    return `${days}일 전`;
  } else if (hours > 0) {
    return `${hours}시간 전`;
  } else if (minutes > 0) {
    return `${minutes}분 전`;
  } else {
    return '방금 전';
  }
}

/**
 * 증감률 포맷 (색상 클래스 포함)
 * @param rate 증감률 (%)
 * @returns { text: string, colorClass: string }
 */
export function formatGrowthRate(rate: number): { text: string; colorClass: string } {
  const sign = rate > 0 ? '+' : '';
  const text = `${sign}${rate.toFixed(1)}%`;
  const colorClass = rate > 0 ? 'text-profit-600' : rate < 0 ? 'text-danger-600' : 'text-gray-600';

  return { text, colorClass };
}
