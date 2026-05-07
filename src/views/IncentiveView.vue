<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { getDistributor } from '../services/distributorService';
import type { Distributor } from '../types/distributor';
import { TIER_INFO, calculateStudentsToNextTier, getNextTier } from '../utils/incentiveCalculator';
import { formatStudentCount, formatPercent } from '../utils/formatters';
import TierBadge from '../components/TierBadge.vue';
import ProgressBar from '../components/ProgressBar.vue';

const distributor = ref<Distributor | null>(null);
const loading = ref(true);

onMounted(async () => {
  try {
    distributor.value = await getDistributor();
  } catch (error) {
    console.error('Failed to load distributor:', error);
  } finally {
    loading.value = false;
  }
});

const currentTierInfo = computed(() => {
  if (!distributor.value) return null;
  return TIER_INFO.find((t) => t.tier === distributor.value!.currentTier);
});

const nextTierInfo = computed(() => {
  if (!distributor.value) return null;
  return getNextTier(distributor.value.totalPaidStudents);
});

const studentsToNext = computed(() => {
  if (!distributor.value) return 0;
  return calculateStudentsToNextTier(distributor.value.totalPaidStudents);
});

const tierColors = {
  Entry: 'from-gray-400 to-gray-500',
  Growing: 'from-blue-400 to-blue-600',
  Solid: 'from-purple-400 to-purple-600',
  Power: 'from-orange-400 to-orange-600',
  Elite: 'from-yellow-400 to-amber-500',
};
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-8">
    <div v-if="loading" class="flex h-screen items-center justify-center">
      <p class="text-gray-500">로딩 중...</p>
    </div>

    <div v-else-if="distributor && currentTierInfo" class="mx-auto max-w-4xl p-4">
      <!-- 헤더 -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-900">등급 및 인센티브</h1>
        <p class="mt-1 text-sm text-gray-600">현재 등급과 수당 정책을 확인하세요</p>
      </div>

      <!-- 현재 등급 -->
      <div
        :class="[
          'mb-6 rounded-xl bg-gradient-to-br p-6 text-white shadow-lg',
          tierColors[distributor.currentTier],
        ]"
      >
        <div class="mb-4 flex items-center justify-between">
          <div>
            <p class="mb-2 text-sm opacity-90">현재 등급</p>
            <h2 class="text-3xl font-bold">{{ distributor.currentTier }}</h2>
          </div>
          <span class="text-5xl">🏆</span>
        </div>

        <div class="mb-4 rounded-lg bg-white/10 p-4 backdrop-blur">
          <div class="mb-2 flex items-baseline justify-between">
            <span class="text-sm opacity-90">관리 중인 유료 학생</span>
            <span class="text-2xl font-bold">{{ formatStudentCount(distributor.totalPaidStudents) }}</span>
          </div>
          <div class="flex items-baseline justify-between">
            <span class="text-sm opacity-90">현재 유지수당률</span>
            <span class="text-2xl font-bold">{{ currentTierInfo.commissionRate }}%</span>
          </div>
        </div>

        <div v-if="nextTierInfo" class="space-y-2">
          <div class="flex items-center justify-between text-sm">
            <span>다음 등급까지</span>
            <span class="font-bold">{{ formatStudentCount(studentsToNext) }}</span>
          </div>
          <ProgressBar
            :current="distributor.totalPaidStudents"
            :target="distributor.totalPaidStudents + studentsToNext"
            :show-percentage="false"
            color="green"
          />
        </div>
      </div>

      <!-- 다음 등급 정보 -->
      <div v-if="nextTierInfo" class="mb-6 rounded-lg border-2 border-purple-300 bg-purple-50 p-5">
        <div class="mb-3 flex items-center justify-between">
          <h3 class="text-lg font-bold text-purple-900">다음 등급: {{ nextTierInfo.tier }}</h3>
          <TierBadge :tier="nextTierInfo.tier" size="md" />
        </div>
        <p class="mb-3 text-2xl font-bold text-purple-700">
          {{ formatStudentCount(studentsToNext) }} 남았습니다
        </p>
        <div class="space-y-2 text-sm text-purple-900">
          <div class="flex justify-between">
            <span>필요 최소 학생 수</span>
            <span class="font-semibold">{{ formatStudentCount(nextTierInfo.minStudents) }}</span>
          </div>
          <div class="flex justify-between">
            <span>상승 후 유지수당률</span>
            <span class="font-semibold">
              {{ currentTierInfo.commissionRate }}% → {{ nextTierInfo.commissionRate }}%
            </span>
          </div>
          <div class="flex justify-between">
            <span>수당률 증가</span>
            <span class="font-bold text-profit-700">
              +{{ formatPercent(nextTierInfo.commissionRate - currentTierInfo.commissionRate, 0) }}
            </span>
          </div>
        </div>
      </div>

      <div v-else class="mb-6 rounded-lg border-2 border-amber-300 bg-amber-50 p-5 text-center">
        <p class="text-xl font-bold text-amber-900">🎉 최고 등급 달성!</p>
        <p class="mt-2 text-sm text-amber-800">Elite 등급으로 최대 수당률을 적용받고 있습니다.</p>
      </div>

      <!-- 전체 등급표 -->
      <div class="mb-6 rounded-lg bg-white p-6 shadow">
        <h2 class="mb-4 text-lg font-bold text-gray-900">등급별 수당률</h2>
        <div class="space-y-3">
          <div
            v-for="tier in TIER_INFO"
            :key="tier.tier"
            :class="[
              'rounded-lg border-2 p-4 transition-all',
              tier.tier === distributor.currentTier
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 bg-white',
            ]"
          >
            <div class="mb-2 flex items-center justify-between">
              <TierBadge :tier="tier.tier" size="sm" />
              <span
                v-if="tier.tier === distributor.currentTier"
                class="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white"
              >
                현재
              </span>
            </div>
            <div class="flex items-baseline justify-between">
              <span class="text-sm text-gray-600">
                {{ formatStudentCount(tier.minStudents) }}
                <span v-if="tier.maxStudents">~ {{ formatStudentCount(tier.maxStudents) }}</span>
                <span v-else>이상</span>
              </span>
              <span class="text-xl font-bold text-gray-900">{{ tier.commissionRate }}%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 수당 정책 안내 -->
      <div class="space-y-4">
        <div class="rounded-lg bg-white p-6 shadow">
          <h2 class="mb-4 text-lg font-bold text-gray-900">유치수당 (신규)</h2>
          <div class="space-y-3">
            <div class="flex items-baseline justify-between">
              <span class="text-gray-700">첫 달 소비자 Net 매출 기준</span>
              <span class="text-2xl font-bold text-profit-600">40%</span>
            </div>
            <p class="text-sm text-gray-600">
              신규 학원 유치 시 첫 달에만 지급됩니다. 입금 확인 후 15일 이내 지급됩니다.
            </p>
          </div>
        </div>

        <div class="rounded-lg bg-white p-6 shadow">
          <h2 class="mb-4 text-lg font-bold text-gray-900">유지수당</h2>
          <p class="mb-3 text-sm text-gray-600">
            총판 전체 관리 유료 학생 수 기준으로 등급이 결정되며, 매달 소비자 매출 기준으로 지급됩니다. (매월 10일 지급)
          </p>
          <div class="rounded-lg bg-blue-50 p-3 text-sm text-blue-900">
            현재 유지수당률: <strong>{{ currentTierInfo.commissionRate }}%</strong>
          </div>
        </div>

        <div class="rounded-lg bg-white p-6 shadow">
          <h2 class="mb-4 text-lg font-bold text-gray-900">유치수당 환수 기준</h2>
          <div class="space-y-2 text-sm">
            <div class="flex justify-between rounded bg-danger-50 p-2 text-danger-900">
              <span>3개월 이내 이탈</span>
              <span class="font-bold">100% 환수</span>
            </div>
            <div class="flex justify-between rounded bg-orange-50 p-2 text-orange-900">
              <span>4~6개월 이내 이탈</span>
              <span class="font-bold">50% 환수</span>
            </div>
            <div class="flex justify-between rounded bg-profit-50 p-2 text-profit-900">
              <span>7개월 이후 이탈</span>
              <span class="font-bold">환수 없음</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
