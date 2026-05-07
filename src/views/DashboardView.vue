<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import type { Distributor } from '../types/distributor';
import { getDistributor } from '../services/distributorService';
import { getTrialConversionSimulation } from '../services/incentiveService';
import { getTotalTrialStudents } from '../data/mockAcademies';
import { formatCurrency, formatStudentCount, formatGrowthRate } from '../utils/formatters';
import { calculateStudentsToNextTier } from '../utils/incentiveCalculator';
import StatCard from '../components/StatCard.vue';
import TierBadge from '../components/TierBadge.vue';
import ProgressBar from '../components/ProgressBar.vue';

const router = useRouter();
const distributor = ref<Distributor | null>(null);
const loading = ref(true);

const trialConversionSim = ref<any>(null);

onMounted(async () => {
  try {
    distributor.value = await getDistributor();

    // 무료체험 100% 전환 시뮬레이션
    const trialStudents = getTotalTrialStudents();
    trialConversionSim.value = await getTrialConversionSimulation(trialStudents, 100);
  } catch (error) {
    console.error('Failed to load dashboard data:', error);
  } finally {
    loading.value = false;
  }
});

const growthRate = computed(() => {
  if (!distributor.value) return { text: '-', colorClass: 'text-gray-600' };
  return formatGrowthRate(distributor.value.growthRate);
});

const studentsToNextTier = computed(() => {
  if (!distributor.value) return 0;
  return calculateStudentsToNextTier(distributor.value.totalPaidStudents);
});

const goToAcademies = (filter: string) => {
  router.push(`/academies?filter=${filter}`);
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-8">
    <div v-if="loading" class="flex h-screen items-center justify-center">
      <p class="text-gray-500">로딩 중...</p>
    </div>

    <div v-else-if="distributor" class="mx-auto max-w-4xl p-4">
      <!-- 헤더 -->
      <div class="mb-6">
        <div class="mb-2 flex items-center justify-between">
          <h1 class="text-2xl font-bold text-gray-900">{{ distributor.name }}님</h1>
          <TierBadge :tier="distributor.currentTier" size="md" />
        </div>
        <p class="text-sm text-gray-600">오늘도 좋은 하루 되세요!</p>
      </div>

      <!-- 이번 달 예상 수익 -->
      <div class="mb-6 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-lg">
        <p class="mb-2 text-sm font-medium opacity-90">이번 달 예상 인센티브</p>
        <p class="mb-4 text-4xl font-bold">{{ formatCurrency(distributor.thisMonthTotal) }}</p>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-white/10 p-3 backdrop-blur">
            <p class="mb-1 text-xs opacity-75">유지수당</p>
            <p class="text-lg font-semibold">{{ formatCurrency(distributor.thisMonthMaintenance) }}</p>
          </div>
          <div class="rounded-lg bg-white/10 p-3 backdrop-blur">
            <p class="mb-1 text-xs opacity-75">유치수당</p>
            <p class="text-lg font-semibold">{{ formatCurrency(distributor.thisMonthAcquisition) }}</p>
          </div>
        </div>

        <div class="mt-3 flex items-center justify-between text-sm">
          <span class="opacity-75">전월 대비</span>
          <span :class="['font-bold', growthRate.colorClass]">{{ growthRate.text }}</span>
        </div>
      </div>

      <!-- 핵심 지표 -->
      <div class="mb-6 grid grid-cols-2 gap-3">
        <StatCard
          title="유료 학생"
          :value="formatStudentCount(distributor.totalPaidStudents)"
          variant="success"
          icon="👥"
        />
        <StatCard
          title="무료체험"
          :value="formatStudentCount(distributor.totalTrialStudents)"
          subtitle="전환 가능"
          variant="primary"
          icon="🎯"
        />
      </div>

      <!-- 무료체험 100% 전환 시 -->
      <div v-if="trialConversionSim" class="mb-6 rounded-lg border-2 border-profit-300 bg-profit-50 p-5">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="text-lg font-bold text-profit-900">무료체험 100% 전환 시</h2>
          <span class="text-2xl">🚀</span>
        </div>
        <p class="mb-2 text-3xl font-bold text-profit-700">
          {{ formatCurrency(trialConversionSim.totalFirstMonth) }}
        </p>
        <p class="mb-3 text-sm text-profit-800">
          첫 달 예상 총 수익 (유치수당 포함)
        </p>
        <div class="space-y-2 text-sm text-profit-900">
          <div class="flex justify-between">
            <span>유치수당</span>
            <span class="font-semibold">{{ formatCurrency(trialConversionSim.firstMonthAcquisition) }}</span>
          </div>
          <div class="flex justify-between">
            <span>둘째 달 이후 월 유지수당</span>
            <span class="font-semibold">{{ formatCurrency(trialConversionSim.monthlyMaintenance) }}</span>
          </div>
        </div>
      </div>

      <!-- 다음 등급까지 -->
      <div v-if="studentsToNextTier > 0" class="mb-6 rounded-lg border border-purple-200 bg-white p-5">
        <div class="mb-3 flex items-center justify-between">
          <h2 class="text-lg font-bold text-gray-900">다음 등급까지</h2>
          <span class="text-xl">📈</span>
        </div>
        <p class="mb-1 text-3xl font-bold text-purple-700">
          {{ formatStudentCount(studentsToNextTier) }}
        </p>
        <p class="mb-4 text-sm text-gray-600">남은 학생 수</p>
        <ProgressBar
          :current="distributor.totalPaidStudents"
          :target="distributor.totalPaidStudents + studentsToNextTier"
          color="purple"
        />
      </div>

      <!-- 학원 현황 -->
      <div class="mb-6">
        <h2 class="mb-3 text-lg font-bold text-gray-900">학원 현황</h2>
        <div class="grid grid-cols-2 gap-3">
          <div
            class="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition-all hover:border-blue-400 hover:shadow"
            @click="goToAcademies('all')"
          >
            <p class="text-sm text-gray-600">전체 학원</p>
            <p class="mt-1 text-2xl font-bold text-gray-900">{{ distributor.totalAcademies }}</p>
          </div>
          <div
            class="cursor-pointer rounded-lg border border-orange-200 bg-orange-50 p-4 transition-all hover:border-orange-400 hover:shadow"
            @click="goToAcademies('trial_ending')"
          >
            <p class="text-sm text-orange-700">전환 임박</p>
            <p class="mt-1 text-2xl font-bold text-orange-700">
              {{ distributor.academiesNeedingAttention }}
            </p>
          </div>
        </div>
      </div>

      <!-- 빠른 액션 -->
      <div class="grid grid-cols-2 gap-3">
        <button
          @click="router.push('/simulator')"
          class="rounded-lg border border-blue-300 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700 transition-all hover:bg-blue-100"
        >
          📊 수익 시뮬레이터
        </button>
        <button
          @click="router.push('/incentive')"
          class="rounded-lg border border-purple-300 bg-purple-50 px-4 py-3 text-sm font-semibold text-purple-700 transition-all hover:bg-purple-100"
        >
          🏆 등급 상세보기
        </button>
      </div>
    </div>
  </div>
</template>
