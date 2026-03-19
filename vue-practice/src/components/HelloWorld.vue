<script setup>
// script setup에서는 defineProps로 부모에게서 받을 데이터를 선언합니다.
defineProps({
  msg: {
    type: String,
    // 이 props는 반드시 전달되어야 합니다.
    required: true,
  },
})
</script>

<template>
  <div class="greetings">
    <!-- 중괄호 보간법으로 props 값을 화면에 출력합니다. -->
    <h1 class="green">{{ msg }}</h1>
    <h3>
      You’ve successfully created a project with
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
  </div>
</template>

<style scoped>
/* scoped 스타일이므로 현재 컴포넌트의 제목 영역에만 적용됩니다. */
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}

.greetings h1,
.greetings h3 {
  text-align: center;
}

@media (min-width: 1024px) {
  .greetings h1,
  .greetings h3 {
    text-align: left;
  }
}
</style>
