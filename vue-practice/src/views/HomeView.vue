<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const text = ref('')

const awesome = ref(true)

function toggleAwesome() {
  awesome.value = !awesome.value
}

let id = 0
const newTodo = ref('')
const todos = ref([
  { id: id++, text: 'HTML', done: true },
  { id: id++, text: 'JavaScript', done: false },
  { id: id++, text: 'Vue', done: false },
])

function addTodo() {
  todos.value.push({ id: id++, text: newTodo.value, done: false })
  newTodo.value = ''
}

function removeTodo(todo) {
  todos.value = todos.value.filter((t) => t !== todo)
}
</script>

<template>
  <main class="home-view">
    <section class="hero-card">
      <p class="eyebrow">Home</p>
      <h1>Vue 실습 바로가기</h1>
      <p class="hero-copy">
        이번에 만든 실습 페이지로 바로 이동해서 `props`, `emit`, `watch`, `localStorage`를
        손으로 바꿔보며 연습할 수 있습니다.
      </p>

      <div class="shortcut-grid">
        <RouterLink to="/practice" class="shortcut-card">
          <strong>Vue Practice Hub</strong>
          <span>기본 문법과 Todo 연습을 한 화면에서 확인합니다.</span>
        </RouterLink>

        <RouterLink to="/practice/props-emit" class="shortcut-card">
          <strong>Props / Emit Lab</strong>
          <span>부모와 자식 컴포넌트 사이의 데이터 흐름을 연습합니다.</span>
        </RouterLink>

        <RouterLink to="/practice/local-storage" class="shortcut-card">
          <strong>Watch / LocalStorage Lab</strong>
          <span>정적 웹에서도 상태를 저장하고 유지하는 방법을 실습합니다.</span>
        </RouterLink>
      </div>
    </section>

    <section class="demo-card">
      <h2>기존 홈 예제</h2>

      <input v-model="text" type="text" placeholder="여기에 입력하기" />
      <p>{{ text }}</p>

      <button @click="toggleAwesome">
        {{ awesome ? 'True' : 'False' }}
      </button>
      <h3 v-if="awesome">Vue</h3>
      <h3 v-else>not vue</h3>

      <form class="todo-form" @submit.prevent="addTodo">
        <input v-model="newTodo" type="text" required placeholder="new todo" />
        <button>추가</button>
      </form>

      <ul class="todo-list">
        <li v-for="todo in todos" :key="todo.id">
          <label class="todo-item">
            <input type="checkbox" v-model="todo.done" />
            <span :class="{ done: todo.done }"> {{ todo.id }}: {{ todo.text }} </span>
          </label>
          <button @click="removeTodo(todo)">삭제</button>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.home-view {
  display: grid;
  gap: 1.5rem;
  padding: 2rem;
}

.hero-card,
.demo-card {
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, rgba(66, 184, 131, 0.16), transparent 35%),
    linear-gradient(135deg, var(--color-background), var(--color-background-soft));
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
}

.hero-card {
  padding: 2rem;
}

.demo-card {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
}

.eyebrow {
  color: #2f855a;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1,
h2,
h3,
.shortcut-card strong {
  color: var(--color-heading);
  font-weight: 700;
}

h1 {
  margin-top: 0.7rem;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
}

.hero-copy {
  max-width: 52rem;
  margin-top: 0.9rem;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.shortcut-card {
  display: grid;
  gap: 0.55rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-background);
  color: inherit;
}

.shortcut-card span {
  color: color-mix(in srgb, var(--color-text) 82%, white 18%);
}

input[type='text'] {
  width: 100%;
  max-width: 28rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-background);
  color: var(--color-text);
  font-size: 1rem;
}

.todo-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

button {
  border: 0;
  border-radius: 999px;
  padding: 0.75rem 1rem;
  background: linear-gradient(135deg, #42b883, #2f855a);
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.todo-list {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.todo-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background);
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

p {
  font-size: 1.1rem;
}

.done {
  text-decoration: line-through;
  opacity: 0.55;
}

@media (max-width: 640px) {
  .home-view {
    padding: 1rem;
  }

  .hero-card,
  .demo-card {
    border-radius: 20px;
  }

  .todo-form {
    flex-direction: column;
    align-items: stretch;
  }

  .todo-list li {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
