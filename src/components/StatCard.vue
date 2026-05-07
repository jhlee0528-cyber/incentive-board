<script setup lang="ts">
interface Props {
  title: string;
  value: string;
  subtitle?: string;
  variant?: 'default' | 'primary' | 'success' | 'danger';
  icon?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
});

const variantClasses = {
  default: 'bg-white border-gray-200',
  primary: 'bg-blue-50 border-blue-200',
  success: 'bg-profit-50 border-profit-200',
  danger: 'bg-danger-50 border-danger-200',
};

const valueColors = {
  default: 'text-gray-900',
  primary: 'text-blue-700',
  success: 'text-profit-700',
  danger: 'text-danger-700',
};
</script>

<template>
  <div :class="['rounded-lg border p-4', variantClasses[variant]]">
    <div class="flex items-start justify-between">
      <div class="flex-1">
        <p class="text-sm font-medium text-gray-600">{{ title }}</p>
        <p :class="['mt-2 text-2xl font-bold', valueColors[variant]]">{{ value }}</p>
        <p v-if="subtitle" class="mt-1 text-xs text-gray-500">{{ subtitle }}</p>
      </div>
      <div v-if="icon" class="ml-3 text-2xl opacity-50">
        {{ icon }}
      </div>
    </div>
  </div>
</template>
