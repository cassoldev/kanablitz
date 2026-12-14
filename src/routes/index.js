import { createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import About from '../views/About.vue'
//import Blitz from '../views/Blitz.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/hiraganacards', component: () => import ('../components/HiraganaCards.vue')},
  { path: '/katakanacards', component: () => import ('../components/KatakanaCards.vue')},
  { path: '/blitz/:gameMode', component: () => import('../views/Blitz.vue')}, //lazy loading
  { path: '/learn', component:() => import('../views/Learn.vue')},
  { path: '/learnlesson/:learnMode', component: () => import('../views/LearnLesson.vue')},
  { path: '/jlpt/:gameMode', component:() => import('../views/Jlpt.vue')},
  { path: '/typetest', component:() => import('../views/Typetest.vue')}
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router