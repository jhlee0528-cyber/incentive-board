<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

const navItems = [
  { name: '홈', path: '/', icon: '🏠' },
  { name: '학원', path: '/academies', icon: '🏫' },
  { name: '시뮬레이터', path: '/simulator', icon: '📊' },
  { name: '등급', path: '/incentive', icon: '🏆' },
];

const isActive = (path: string) => {
  if (path === '/') {
    return route.path === '/';
  }
  return route.path.startsWith(path);
};
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white md:hidden">
    <div class="mx-auto grid max-w-md grid-cols-4">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex flex-col items-center justify-center py-3 text-xs font-medium transition-colors',
          isActive(item.path)
            ? 'text-blue-600'
            : 'text-gray-500 hover:text-gray-700',
        ]"
      >
        <span class="mb-1 text-xl">{{ item.icon }}</span>
        <span>{{ item.name }}</span>
      </router-link>
    </div>
  </nav>
</template>
