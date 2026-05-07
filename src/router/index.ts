import { createRouter, createWebHistory } from 'vue-router';
import DashboardView from '../views/DashboardView.vue';
import AcademiesView from '../views/AcademiesView.vue';
import AcademyDetailView from '../views/AcademyDetailView.vue';
import SimulatorView from '../views/SimulatorView.vue';
import IncentiveView from '../views/IncentiveView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
    },
    {
      path: '/academies',
      name: 'academies',
      component: AcademiesView,
    },
    {
      path: '/academies/:id',
      name: 'academy-detail',
      component: AcademyDetailView,
    },
    {
      path: '/simulator',
      name: 'simulator',
      component: SimulatorView,
    },
    {
      path: '/incentive',
      name: 'incentive',
      component: IncentiveView,
    },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

export default router;
