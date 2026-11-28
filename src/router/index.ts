import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import News from '../pages/News.vue'
import Favorites from '../pages/Favorites.vue'
import NewsDetails from '../pages/NewsDetails.vue'

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/news',
      name: 'news',
      component: News,
    },
    {
    path: '/news/:id',
    name: 'news-details',
    component: NewsDetails,
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: Favorites,
    },
  ],
})

export default router