<script setup lang="ts">
import { ref } from 'vue';
import { getRevenueSimulation } from '../services/incentiveService';
import { formatCurrency, formatStudentCount } from '../utils/formatters';
import TierBadge from '../components/TierBadge.vue';

const additionalAcademies = ref(5);
const studentsPerAcademy = ref(30);
const paymentPlan = ref<'monthly' | 'annual'>('annual');
const conversionRate = ref(80);

const simulation = ref<any>(null);
const isCalculating = ref(false);

const calculate = async () => {
  isCalculating.value = true;
  try {
    simulation.value = await getRevenueSimulation(
      additionalAcademies.value,
      studentsPerAcademy.value,
      paymentPlan.value,
      conversionRate.value
    );
  } catch (error) {
    console.error('Failed to simulate:', error);
  } finally {
    isCalculating.value = false;
  }
};

// 자동 계산 (입력값 변경 시)
const autoCalculate = () => {
  if (additionalAcademies.value >= 0 && studentsPerAcademy.value >= 0 && conversionRate.value >= 0) {
    calculate();
  }
};

// 초기 계산
calculate();
</script>

<template>
  <div class="min-h-screen bg-gray-50 pb-20 md:pb-8">
    <div class="mx-auto max-w-4xl p-4">
      <!-- 헤더 -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-900">수익 시뮬레이터</h1>
        <p class="mt-1 text-sm text-gray-600">추가 학원 유치 시 예상 수익을 계산합니다</p>
      </div>

      <!-- 입력 폼 -->
      <div class="mb-6 rounded-lg bg-white p-6 shadow">
        <h2 class="mb-4 text-lg font-bold text-gray-900">조건 입력</h2>

        <div class="space-y-5">
          <!-- 추가 학원 수 -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              추가할 학원 수
            </label>
            <input
              v-model.number="additionalAcademies"
              type="number"
              min="0"
              max="100"
              class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              @input="autoCalculate"
            />
            <div class="mt-2 flex items-center justify-between text-sm">
              <span class="text-gray-500">0개</span>
              <span class="font-medium text-blue-600">{{ additionalAcademies }}개</span>
              <span class="text-gray-500">100개</span>
            </div>
          </div>

          <!-- 학원당 학생 수 -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              학원당 평균 학생 수
            </label>
            <input
              v-model.number="studentsPerAcademy"
              type="number"
              min="1"
              max="500"
              class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
              @input="autoCalculate"
            />
            <div class="mt-2 flex items-center justify-between text-sm">
              <span class="text-gray-500">1명</span>
              <span class="font-medium text-blue-600">{{ studentsPerAcademy }}명</span>
              <span class="text-gray-500">500명</span>
            </div>
          </div>

          <!-- 결제 플랜 -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              결제 플랜
            </label>
            <div class="grid grid-cols-2 gap-3">
              <button
                @click="paymentPlan = 'monthly'; autoCalculate()"
                :class="[
                  'rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all',
                  paymentPlan === 'monthly'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300',
                ]"
              >
                월간 결제
                <div class="mt-1 text-xs opacity-75">9,900원/월</div>
              </button>
              <button
                @click="paymentPlan = 'annual'; autoCalculate()"
                :class="[
                  'rounded-lg border-2 px-4 py-3 text-sm font-medium transition-all',
                  paymentPlan === 'annual'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300',
                ]"
              >
                연간 선결제
                <div class="mt-1 text-xs opacity-75">7,900원/월</div>
              </button>
            </div>
          </div>

          <!-- 예상 전환율 -->
          <div>
            <label class="mb-2 block text-sm font-medium text-gray-700">
              예상 전환율
            </label>
            <input
              v-model.number="conversionRate"
              type="range"
              min="0"
              max="100"
              step="5"
              class="w-full"
              @input="autoCalculate"
            />
            <div class="mt-2 flex items-center justify-between text-sm">
              <span class="text-gray-500">0%</span>
              <span class="font-medium text-blue-600">{{ conversionRate }}%</span>
              <span class="text-gray-500">100%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 계산 결과 -->
      <div v-if="simulation" class="space-y-4">
        <!-- 주요 결과 -->
        <div class="rounded-lg bg-gradient-to-br from-profit-600 to-profit-700 p-6 text-white shadow-lg">
          <p class="mb-2 text-sm font-medium opacity-90">첫 달 총 예상 수익</p>
          <p class="mb-1 text-4xl font-bold">{{ formatCurrency(simulation.totalFirstMonth) }}</p>
          <p class="text-xs opacity-75">유치수당 + 유지수당 포함</p>
        </div>

        <!-- 상세 내역 -->
        <div class="rounded-lg bg-white p-6 shadow">
          <h2 class="mb-4 text-lg font-bold text-gray-900">상세 내역</h2>
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <span class="text-gray-600">추가 유료 학생 수</span>
              <span class="shrink-0 font-semibold text-gray-900">{{ formatStudentCount(simulation.additionalStudents) }}</span>
            </div>
            <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <span class="text-gray-600">추가 월 매출</span>
              <span class="shrink-0 font-semibold text-gray-900">{{ formatCurrency(simulation.additionalRevenue) }}</span>
            </div>
            <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <span class="text-gray-600">첫 달 유치수당 (40%)</span>
              <span class="shrink-0 font-bold text-profit-600">{{ formatCurrency(simulation.firstMonthAcquisition) }}</span>
            </div>
            <div class="flex items-start justify-between gap-3 border-b border-gray-100 pb-3">
              <span class="text-gray-600">유지수당 증가 (2달~)</span>
              <span class="shrink-0 font-bold text-blue-600">{{ formatCurrency(simulation.maintenanceIncrease) }}</span>
            </div>
            <div class="flex items-start justify-between gap-3">
              <span class="text-gray-600">월 유지수당 (2달~)</span>
              <span class="shrink-0 text-lg font-bold text-gray-900">{{ formatCurrency(simulation.newMonthlyMaintenance) }}</span>
            </div>
          </div>
        </div>

        <!-- 등급 변화 -->
        <div class="rounded-lg bg-white p-6 shadow">
          <h2 class="mb-4 text-lg font-bold text-gray-900">등급 변화</h2>
          <div class="flex items-center justify-between">
            <div class="text-center">
              <p class="mb-2 text-sm text-gray-600">현재</p>
              <TierBadge :tier="simulation.currentTier" size="lg" />
            </div>

            <div class="text-2xl text-gray-400">→</div>

            <div class="text-center">
              <p class="mb-2 text-sm text-gray-600">시뮬레이션 후</p>
              <TierBadge :tier="simulation.newTier" size="lg" />
            </div>
          </div>

          <div v-if="simulation.tierChanged" class="mt-4 rounded-lg bg-purple-50 p-3 text-center">
            <p class="font-semibold text-purple-700">🎉 등급 상승!</p>
          </div>

          <div v-if="!simulation.tierChanged && simulation.nextTier" class="mt-4 text-center text-sm text-gray-600">
            <p>다음 등급({{ simulation.nextTier }})까지 {{ formatStudentCount(simulation.studentsToNextTier) }} 남음</p>
          </div>
        </div>

        <!-- 예시 문구 -->
        <div class="rounded-lg border-2 border-blue-200 bg-blue-50 p-5">
          <p class="text-sm font-medium text-blue-900">
            💬 {{ studentsPerAcademy }}명 학원 {{ additionalAcademies }}곳 추가 시 (전환율 {{ conversionRate }}%)
            <br />
            <span class="mt-1 block">
              첫 달 유치수당은 <strong>{{ formatCurrency(simulation.firstMonthAcquisition) }}</strong>,
              이후 월 유지수당은 <strong>{{ formatCurrency(simulation.newMonthlyMaintenance) }}</strong>입니다.
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
