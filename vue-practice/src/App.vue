<script setup>
// RouterLink는 이동 링크를 만들고, RouterView는 현재 경로의 화면을 출력합니다.
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <!-- props를 통해 문자열 데이터를 자식 컴포넌트로 전달합니다. -->
      <HelloWorld msg="" />

      <nav>
        <!-- `to`에는 이동할 경로를 지정합니다. -->
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/practice">Vue Practice</RouterLink>
        <RouterLink to="/mypage">mypage</RouterLink>
      </nav>
    </div>
  </header>

  <!-- 현재 URL과 일치하는 라우트 컴포넌트가 이 위치에 렌더링됩니다. -->
  <RouterView />
</template>

<style scoped>
/* scoped가 있으면 이 스타일은 현재 컴포넌트 내부에만 적용됩니다. */
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  /* 화면이 넓어지면 헤더 배치를 가로형 레이아웃으로 바꿉니다. */
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
