import { createRouter, createWebHistory } from 'vue-router'
// 첫 화면에서 바로 사용하는 뷰는 일반 import로 불러옵니다.
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  // 브라우저 주소창 히스토리를 사용하는 라우팅 방식입니다.
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      // name은 코드에서 라우트를 식별하거나 이동할 때 사용할 수 있습니다.
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // 방문 시점에만 불러오는 지연 로딩(lazy loading) 예시입니다.
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/mypage',
      name: 'mypage',
      // 마이페이지는 접근할 때만 불러오도록 지연 로딩합니다.
      component: () => import('../views/mypage.vue'),
    },
    {
      path: '/practice',
      name: 'practice',
      // 실습 페이지는 접근 시점에 불러와 초기 로딩을 가볍게 유지합니다.
      component: () => import('../views/VuePracticeView.vue'),
    },
    {
      path: '/practice/props-emit',
      name: 'props-emit-lab',
      // 컴포넌트 간 데이터 흐름을 집중적으로 연습하는 페이지입니다.
      component: () => import('../views/PropsEmitLabView.vue'),
    },
    {
      path: '/practice/local-storage',
      name: 'local-storage-lab',
      // watch와 localStorage를 이용한 상태 유지 실습 페이지입니다.
      component: () => import('../views/LocalStorageLabView.vue'),
    },
  ],
})

export default router
