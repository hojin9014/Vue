// 전역 스타일을 가장 먼저 불러와 앱 전체에 적용합니다.
import './assets/main.css'

// Vue 앱의 시작점(entry file)입니다.
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// App.vue를 루트 컴포넌트로 사용해 앱 인스턴스를 생성합니다.
const app = createApp(App)

// 라우터를 등록하면 모든 컴포넌트에서 라우팅 기능을 사용할 수 있습니다.
app.use(router)

// index.html의 #app 요소에 Vue 앱을 연결합니다.
app.mount('#app')
