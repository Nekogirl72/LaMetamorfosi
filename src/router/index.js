
import { createRouter, createWebHistory } from 'vue-router';

import IntroView from '../views/IntroView.vue';
import ExperienceView from '../views/ExperienceView.vue';

const routes = [
  {
    path: '/',
    name: 'intro',
    component: IntroView
  },
  {
    path: '/historia/:escenaId',
    name: 'historia',
    component: ExperienceView
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;
