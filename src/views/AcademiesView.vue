<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import type { Academy, AcademyFilter } from '../types/academy';
import { getAcademies, getStats } from '../services/academyService';
import AcademyCard from '../components/AcademyCard.vue';

const router = useRouter();
const route = useRoute();

const academies = ref<Academy[]>([]);
const stats = ref<any>(null);
const loading = ref(true);
const activeFilter = ref<AcademyFilter>('all');

const filters: { value: AcademyFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'trial_ending', label: '전환임박' },
  { value: 'trial', label: '무료체험' },
  { value: 'active', label: '유료전환' },
  { value: 'at_risk', label: '이탈위험' },
];

const loadAcademies = async (filter: AcademyFilter) => {
  loading.value = true;
  try {
    academies.value = await getAcademies(filter);
  } catch (error) {
    console.error('Failed to load academies:', error);
  } finally {
    loading.value = false;
  }
};

const changeFilter = (filter: AcademyFilter) => {
  activeFilter.value = filter;
  loadAcademies(filter);
  router.replace({ query: { filter } });
};

const handleAcademyClick = (academy: Academy) => {
  router.push(`/academies/${academy.id}`);
};

onMounted(async () => {
  // URL 쿼리에서 필터 가져오기
  const queryFilter = route.query.filter as AcademyFilter;
  if (queryFilter && filters.some((f) => f.value === queryFilter)) {
    activeFilter.value = queryFilter;
  }

  stats.value = await getStats();
  await loadAcademies(activeFilter.value);
});

const filterCounts = computed(() => {
  if (!stats.value) return {};
  return {
    all: stats.value.total,
    trial_ending: stats.value.trialEnding,
    trial: stats.value.trial,
    active: stats.value.active,
    at_risk: stats.value.atRisk,
  };
});
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-8">
    <div class="mx-auto max-w-4xl p-4">
      <!-- 헤더 -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-900">학원 관리</h1>
        <p class="mt-1 text-sm text-gray-600">전체 {{ filterCounts.all || 0 }}개 학원</p>
      </div>

      <!-- 필터 -->
      <div class="mb-6 flex gap-2 overflow-x-auto pb-2">
        <button
          v-for="filter in filters"
          :key="filter.value"
          @click="changeFilter(filter.value)"
          :class="[
            'shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-all',
            activeFilter === filter.value
              ? 'bg-blue-600 text-white shadow'
              : 'bg-white text-gray-700 hover:bg-gray-50',
          ]"
        >
          {{ filter.label }}
          <span
            v-if="filterCounts[filter.value]"
            :class="[
              'ml-1.5 rounded-full px-1.5 py-0.5 text-xs',
              activeFilter === filter.value
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 text-gray-600',
            ]"
          >
            {{ filterCounts[filter.value] }}
          </span>
        </button>
      </div>

      <!-- 학원 목록 -->
      <div v-if="loading" class="flex h-64 items-center justify-center">
        <p class="text-gray-500">로딩 중...</p>
      </div>

      <div v-else-if="academies.length === 0" class="flex h-64 items-center justify-center">
        <div class="text-center">
          <p class="text-4xl">📭</p>
          <p class="mt-3 text-gray-600">해당하는 학원이 없습니다</p>
        </div>
      </div>

      <div v-else class="space-y-3">
        <AcademyCard
          v-for="academy in academies"
          :key="academy.id"
          :academy="academy"
          @click="handleAcademyClick"
        />
      </div>
    </div>
  </div>
</template>
