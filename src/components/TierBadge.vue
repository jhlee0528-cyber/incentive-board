<script setup lang="ts">
import type { IncentiveTier } from '../types/incentive';

interface Props {
  tier: IncentiveTier;
  size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
});

const tierColors: Record<IncentiveTier, string> = {
  Entry: 'bg-gray-100 text-gray-700 border-gray-300',
  Growing: 'bg-blue-100 text-blue-700 border-blue-300',
  Solid: 'bg-purple-100 text-purple-700 border-purple-300',
  Power: 'bg-orange-100 text-orange-700 border-orange-300',
  Elite: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-amber-600',
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center font-semibold rounded-full border',
      tierColors[tier],
      sizeClasses[size],
    ]"
  >
    {{ tier }}
  </span>
</template>
