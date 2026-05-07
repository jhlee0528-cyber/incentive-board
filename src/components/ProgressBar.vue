<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  current: number;
  target: number;
  label?: string;
  showPercentage?: boolean;
  color?: 'blue' | 'green' | 'purple' | 'orange';
}

const props = withDefaults(defineProps<Props>(), {
  showPercentage: true,
  color: 'blue',
});

const percentage = computed(() => {
  if (props.target === 0) return 0;
  return Math.min((props.current / props.target) * 100, 100);
});

const colorClasses = {
  blue: 'bg-blue-500',
  green: 'bg-profit-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
};
</script>

<template>
  <div class="w-full">
    <div v-if="label || showPercentage" class="mb-2 flex items-center justify-between text-sm">
      <span v-if="label" class="font-medium text-gray-700">{{ label }}</span>
      <span v-if="showPercentage" class="text-gray-500">{{ percentage.toFixed(1) }}%</span>
    </div>
    <div class="h-3 w-full overflow-hidden rounded-full bg-gray-200">
      <div
        :class="['h-full transition-all duration-500', colorClasses[color]]"
        :style="{ width: `${percentage}%` }"
      />
    </div>
  </div>
</template>
