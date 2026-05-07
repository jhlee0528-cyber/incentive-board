<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { Academy } from '../types/academy';
import { getAcademy } from '../services/academyService';
import { formatCurrency, formatStudentCount, formatDDay, formatDate } from '../utils/formatters';
import { ACQUISITION_RATE, calculateTier } from '../utils/incentiveCalculator';

const route = useRoute();
const router = useRouter();

const academy = ref<Academy | null>(null);
const loading = ref(true);

onMounted(async () => {
  const id = route.params.id as string;
  try {
    academy.value = await getAcademy(id);
  } catch (error) {
    console.error('Failed to load academy:', error);
  } finally {
    loading.value = false;
  }
});

const statusConfig = computed(() => {
  if (!academy.value) return null;

  const configs = {
    trial: {
      label: '무료체험',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
    },
    trial_ending: {
      label: '전환임박',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-700',
    },
    active: {
      label: '유료전환',
      bgColor: 'bg-profit-50',
      textColor: 'text-profit-700',
    },
    at_risk: {
      label: '이탈위험',
      bgColor: 'bg-danger-50',
      textColor: 'text-danger-700',
    },
    churned: {
      label: '이탈',
      bgColor: 'bg-gray-50',
      textColor: 'text-gray-500',
    },
  };

  return configs[academy.value.status];
});

const expectedAcquisition = computed(() => {
  if (!academy.value) return 0;
  return academy.value.monthlyRevenue * (ACQUISITION_RATE / 100);
});

const expectedMaintenance = computed(() => {
  if (!academy.value) return 0;
  // 현재 총판 등급 기준 (실제로는 총판 정보와 함께 계산)
  const tier = calculateTier(300); // 더미: 300명 기준
  return academy.value.monthlyRevenue * (tier.commissionRate / 100);
});

const suggestion = computed(() => {
  if (!academy.value) return '';

  const a = academy.value;

  if (a.status === 'trial_ending') {
    if (a.activityRate && a.activityRate >= 80) {
      return `현재 학생 활동률이 ${a.activityRate}%로 매우 높습니다. 종료 ${a.daysUntilTrialEnd}일 전이므로 원장님께 유료전환 제안을 권장합니다.`;
    } else {
      return `무료체험 종료가 ${a.daysUntilTrialEnd}일 남았습니다. 활동률이 ${a.activityRate}%로 낮은 편이니 원장님께 활동 독려가 필요합니다.`;
    }
  }

  if (a.status === 'at_risk') {
    return `활동률이 ${a.activityRate}%로 낮아 이탈 위험이 있습니다. 원장님께 즉시 연락하여 문제점을 파악하고 개선 방안을 제시하세요.`;
  }

  if (a.status === 'active' && a.activityRate && a.activityRate >= 85) {
    return `활동률 ${a.activityRate}%로 매우 안정적입니다. 주변 학원 추천을 받을 수 있는 좋은 타이밍입니다.`;
  }

  return '안정적으로 운영 중입니다.';
});

const paymentPlanLabel = computed(() => {
  if (!academy.value) return '';
  return academy.value.paymentPlan === 'monthly' ? '월간 결제' : '연간 선결제';
});
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-8">
    <div v-if="loading" class="flex h-screen items-center justify-center">
      <p class="text-gray-500">로딩 중...</p>
    </div>

    <div v-else-if="!academy" class="flex h-screen items-center justify-center">
      <div class="text-center">
        <p class="text-4xl">🚫</p>
        <p class="mt-3 text-gray-600">학원 정보를 찾을 수 없습니다</p>
        <button
          @click="router.push('/academies')"
          class="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          목록으로 돌아가기
        </button>
      </div>
    </div>

    <div v-else class="mx-auto max-w-4xl p-4">
      <!-- 뒤로 가기 -->
      <button
        @click="router.back()"
        class="mb-4 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
      >
        <span>←</span> 뒤로
      </button>

      <!-- 헤더 -->
      <div class="mb-6">
        <div class="mb-3 flex items-start justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">{{ academy.name }}</h1>
            <p class="mt-1 text-gray-600">{{ academy.directorName }} 원장</p>
          </div>
          <span
            v-if="statusConfig"
            :class="[
              'rounded-full px-3 py-1.5 text-sm font-semibold',
              statusConfig.bgColor,
              statusConfig.textColor,
            ]"
          >
            {{ statusConfig.label }}
          </span>
        </div>
      </div>

      <!-- 제안 메시지 -->
      <div
        v-if="suggestion"
        class="mb-6 rounded-lg border-l-4 border-blue-500 bg-blue-50 p-4"
      >
        <p class="text-sm font-medium text-blue-900">💡 {{ suggestion }}</p>
      </div>

      <!-- 기본 정보 -->
      <div class="mb-6 rounded-lg bg-white p-6 shadow">
        <h2 class="mb-4 text-lg font-bold text-gray-900">기본 정보</h2>
        <div class="space-y-3">
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">등록 학생 수</span>
            <span class="font-semibold text-gray-900">{{ formatStudentCount(academy.studentCount) }}</span>
          </div>
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">결제 플랜</span>
            <span class="font-medium text-gray-700">{{ paymentPlanLabel }}</span>
          </div>
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">볼륨 할인 티어</span>
            <span class="font-medium text-purple-700">{{ academy.volumeTier }}</span>
          </div>
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">적용 단가 (1인)</span>
            <span class="font-semibold text-gray-900">{{ formatCurrency(academy.unitPrice) }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-600">월 매출</span>
            <span class="text-lg font-bold text-gray-900">{{ formatCurrency(academy.monthlyRevenue) }}</span>
          </div>
        </div>
      </div>

      <!-- 무료체험 정보 -->
      <div
        v-if="academy.status === 'trial' || academy.status === 'trial_ending'"
        class="mb-6 rounded-lg bg-white p-6 shadow"
      >
        <h2 class="mb-4 text-lg font-bold text-gray-900">무료체험 정보</h2>
        <div class="space-y-3">
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">종료까지</span>
            <span :class="['text-lg font-bold', academy.daysUntilTrialEnd! <= 7 ? 'text-orange-600' : 'text-blue-600']">
              {{ formatDDay(academy.trialEndDate!) }}
            </span>
          </div>
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">종료일</span>
            <span class="font-medium text-gray-700">{{ formatDate(academy.trialEndDate!) }}</span>
          </div>
          <div v-if="academy.activityRate !== undefined" class="flex justify-between">
            <span class="text-gray-600">학생 활동률</span>
            <span :class="['text-lg font-bold', academy.activityRate >= 80 ? 'text-profit-600' : 'text-orange-600']">
              {{ academy.activityRate }}%
            </span>
          </div>
        </div>
      </div>

      <!-- 활동 정보 -->
      <div v-if="academy.activityRate !== undefined" class="mb-6 rounded-lg bg-white p-6 shadow">
        <h2 class="mb-4 text-lg font-bold text-gray-900">활동 정보</h2>
        <div class="space-y-3">
          <div class="flex justify-between border-b border-gray-100 pb-3">
            <span class="text-gray-600">활동률</span>
            <span :class="['text-lg font-bold', academy.activityRate >= 80 ? 'text-profit-600' : 'text-orange-600']">
              {{ academy.activityRate }}%
            </span>
          </div>
          <div v-if="academy.booksRead" class="flex justify-between">
            <span class="text-gray-600">읽은 책 수</span>
            <span class="font-semibold text-gray-900">{{ academy.booksRead }}권</span>
          </div>
        </div>
      </div>

      <!-- 예상 수당 -->
      <div class="mb-6 rounded-lg bg-gradient-to-br from-profit-50 to-profit-100 p-6 shadow">
        <h2 class="mb-4 text-lg font-bold text-profit-900">예상 수당</h2>
        <div class="space-y-3">
          <div
            v-if="academy.status === 'trial' || academy.status === 'trial_ending'"
            class="flex justify-between border-b border-profit-200 pb-3"
          >
            <span class="text-profit-800">유료전환 시 유치수당</span>
            <span class="text-lg font-bold text-profit-700">{{ formatCurrency(expectedAcquisition) }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-profit-800">월 유지수당 예상</span>
            <span class="text-lg font-bold text-profit-700">{{ formatCurrency(expectedMaintenance) }}</span>
          </div>
        </div>
      </div>

      <!-- 액션 버튼 -->
      <div v-if="academy.needsContact" class="space-y-3">
        <button
          class="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-lg transition-all hover:bg-blue-700"
        >
          📞 원장님께 연락하기
        </button>
      </div>
    </div>
  </div>
</template>
