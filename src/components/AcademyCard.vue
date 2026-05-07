<script setup lang="ts">
import { computed } from 'vue';
import type { Academy } from '../types/academy';
import { formatCurrency, formatStudentCount, formatDDay } from '../utils/formatters';
import { ACQUISITION_RATE } from '../utils/incentiveCalculator';

interface Props {
  academy: Academy;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  click: [academy: Academy];
}>();

const statusConfig = {
  trial: {
    label: '무료체험',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    borderColor: 'border-blue-200',
  },
  trial_ending: {
    label: '전환임박',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    borderColor: 'border-orange-300',
  },
  active: {
    label: '유료전환',
    bgColor: 'bg-profit-50',
    textColor: 'text-profit-700',
    borderColor: 'border-profit-200',
  },
  at_risk: {
    label: '이탈위험',
    bgColor: 'bg-danger-50',
    textColor: 'text-danger-700',
    borderColor: 'border-danger-300',
  },
  churned: {
    label: '이탈',
    bgColor: 'bg-gray-50',
    textColor: 'text-gray-500',
    borderColor: 'border-gray-200',
  },
};

const status = computed(() => statusConfig[props.academy.status]);

const expectedIncentive = computed(() => {
  if (props.academy.status === 'trial' || props.academy.status === 'trial_ending') {
    return props.academy.monthlyRevenue * (ACQUISITION_RATE / 100);
  }
  return 0;
});

const paymentPlanLabel = computed(() => {
  return props.academy.paymentPlan === 'monthly' ? '월간' : '연간';
});
</script>

<template>
  <div
    :class="[
      'cursor-pointer rounded-lg border bg-white p-4 transition-all hover:shadow-md',
      status.borderColor,
    ]"
    @click="emit('click', academy)"
  >
    <div class="mb-3 flex items-start justify-between">
      <div class="flex-1">
        <h3 class="text-lg font-bold text-gray-900">{{ academy.name }}</h3>
        <p class="mt-0.5 text-sm text-gray-600">{{ academy.directorName }} 원장</p>
      </div>
      <span
        :class="[
          'rounded-full px-2.5 py-1 text-xs font-semibold',
          status.bgColor,
          status.textColor,
        ]"
      >
        {{ status.label }}
      </span>
    </div>

    <div class="space-y-2">
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-600">학생 수</span>
        <span class="font-semibold text-gray-900">{{ formatStudentCount(academy.studentCount) }}</span>
      </div>

      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-600">결제 플랜</span>
        <span class="font-medium text-gray-700">{{ paymentPlanLabel }} • {{ academy.volumeTier }}</span>
      </div>

      <div v-if="academy.activityRate !== undefined" class="flex items-center justify-between text-sm">
        <span class="text-gray-600">활동률</span>
        <span :class="['font-semibold', academy.activityRate >= 80 ? 'text-profit-600' : 'text-orange-600']">
          {{ academy.activityRate }}%
        </span>
      </div>

      <div v-if="academy.trialEndDate" class="flex items-center justify-between text-sm">
        <span class="text-gray-600">종료까지</span>
        <span :class="['font-bold', academy.daysUntilTrialEnd! <= 7 ? 'text-orange-600' : 'text-blue-600']">
          {{ formatDDay(academy.trialEndDate) }}
        </span>
      </div>

      <div v-if="expectedIncentive > 0" class="mt-3 border-t pt-2">
        <div class="flex items-center justify-between text-sm">
          <span class="text-gray-600">예상 유치수당</span>
          <span class="font-bold text-profit-600">{{ formatCurrency(expectedIncentive) }}</span>
        </div>
      </div>

      <div v-if="academy.needsContact" class="mt-3 rounded bg-orange-50 px-2.5 py-1.5 text-xs font-medium text-orange-700">
        ⚠️ 연락 필요
      </div>
    </div>
  </div>
</template>
