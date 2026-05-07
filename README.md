# Incentive Board - 총판 대시보드

영어도서관/리더스 프로그램 총판영업자를 위한 모바일 웹 대시보드 MVP

## 📱 프로젝트 개요

주식 트레이드 앱처럼 매일 열어보고 싶은 수익 확인 웹 서비스입니다.
총판영업자가 실시간으로 예상 인센티브, 학원 현황, 무료체험 전환 가능성, 다음 등급까지의 목표를 확인할 수 있습니다.

## ✨ 주요 기능

### 1. 홈 대시보드
- 이번 달 예상 인센티브 (유지수당 + 유치수당)
- 현재 유료/무료체험 학생 수
- 무료체험 100% 전환 시 예상 수익
- 다음 등급까지 남은 학생 수
- 전월 대비 증감률

### 2. 학원 관리
- 전체/전환임박/무료체험/유료전환/이탈위험 필터
- 학원별 상세 정보 (학생 수, 활동률, D-day 등)
- 예상 유치수당 표시
- 연락 필요 알림

### 3. 학원 상세
- 학원 기본 정보
- 무료체험 종료 일정
- 학생 활동률
- 예상 유치/유지수당
- AI 제안 메시지

### 4. 수익 시뮬레이터
- 추가 학원 수 입력
- 학원당 학생 수 설정
- 결제 플랜 선택 (월간/연간)
- 예상 전환율 조정
- 실시간 수익 계산
- 등급 변화 시뮬레이션

### 5. 등급/인센티브
- 현재 총판 등급 표시
- 전체 등급별 수당률 안내
- 다음 등급까지 진행률
- 유치수당/유지수당 정책 안내
- 환수 기준 안내

## 🛠 기술 스택

- **프레임워크**: Vue 3 (Composition API)
- **빌드 도구**: Vite
- **언어**: TypeScript
- **스타일**: Tailwind CSS
- **라우팅**: Vue Router 4
- **상태 관리**: Vue Reactivity (ref/reactive/computed)

## 📁 프로젝트 구조

```
src/
├── App.vue                     # 메인 앱
├── main.ts                     # 엔트리 포인트
├── router/
│   └── index.ts                # 라우터 설정
├── components/                 # 재사용 컴포넌트
│   ├── BottomNav.vue
│   ├── StatCard.vue
│   ├── ProgressBar.vue
│   ├── AcademyCard.vue
│   └── TierBadge.vue
├── views/                      # 페이지 뷰
│   ├── DashboardView.vue
│   ├── AcademiesView.vue
│   ├── AcademyDetailView.vue
│   ├── SimulatorView.vue
│   └── IncentiveView.vue
├── data/                       # 더미 데이터
│   ├── mockDistributor.ts
│   └── mockAcademies.ts
├── types/                      # TypeScript 타입
│   ├── distributor.ts
│   ├── academy.ts
│   └── incentive.ts
├── utils/                      # 유틸리티 함수
│   ├── formatters.ts
│   └── incentiveCalculator.ts
└── services/                   # 서비스 레이어
    ├── distributorService.ts
    ├── academyService.ts
    └── incentiveService.ts
```

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

개발 서버가 http://localhost:5173 에서 실행됩니다.

### 빌드

```bash
npm run build
```

### 빌드 결과 미리보기

```bash
npm run preview
```

## 💰 인센티브 정책

### 가격 정책
- **월간 결제**: 학생 1인당 9,900원/월
- **연간 선결제**: 학생 1인당 7,900원/월 (20.2% 할인)

### 볼륨 할인 (학원별 학생 수 기준)
- Basic: 1~10명 (할인 없음)
- Level 1: 11~50명 (5% 할인)
- Level 2: 51~150명 (12% 할인)
- Level 3: 151~300명 (17% 할인)
- Enterprise: 301명 이상 (20% 할인)

### 총판 등급 (전체 유료 학생 수 기준)
- **Entry**: 0~500명 (유지수당률 12%)
- **Growing**: 501~1,800명 (14%)
- **Solid**: 1,801~3,500명 (16%)
- **Power**: 3,501~5,000명 (18%)
- **Elite**: 5,001명 이상 (20%)

### 수당 정책
- **유치수당**: 신규 학원 첫 달 매출의 40%
- **유지수당**: 월 매출 × 총판 등급별 수당률
- **환수 기준**:
  - 3개월 이내 이탈: 100% 환수
  - 4~6개월 이내 이탈: 50% 환수
  - 7개월 이후 이탈: 환수 없음

## 🔄 LMS 연동 가이드

현재 더미 데이터로 동작하며, 실제 LMS 연동 시 다음 파일만 수정하면 됩니다:

### 1. 서비스 레이어 수정
```typescript
// src/services/distributorService.ts
export async function getDistributor(): Promise<Distributor> {
  const response = await fetch('/api/distributor/me');
  return response.json();
}
```

### 2. 타입 정의 확인
모든 API 응답은 `src/types/` 디렉토리의 타입과 일치해야 합니다.

### 3. 환경 변수 설정
```bash
# .env
VITE_API_BASE_URL=https://api.example.com
```

## 📱 모바일 최적화

- 모바일 우선 반응형 디자인
- 하단 고정 네비게이션 (모바일)
- 터치 친화적 UI
- 빠른 로딩 속도

## 🎨 디자인 시스템

### 색상
- **수익/성과**: 녹색 계열 (profit-*)
- **위험/이탈**: 빨간색 계열 (danger-*)
- **핵심 액션**: 파란색 계열 (blue-*)
- **등급/목표**: 보라색 계열 (purple-*)

### 타이포그래피
- 숫자는 크고 굵게
- 중요 정보는 강조
- 한국어 폰트 최적화

## 🔮 향후 확장 계획

- [ ] PWA 지원 (오프라인, 홈 화면 추가)
- [ ] 푸시 알림 (전환 임박, 이탈 위험)
- [ ] 차트 시각화 (월별 추이, 성과 그래프)
- [ ] 학원별 메모/태그 기능
- [ ] 엑셀 내보내기
- [ ] 다크 모드
- [ ] 네이티브 앱 (Flutter/React Native)

## 📄 라이선스

MIT License

## 👥 만든 사람

DNSOFT - Argong Books Incentive Web Team
