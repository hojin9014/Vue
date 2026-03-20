<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const learnerName = ref('Vue 학습자')
const selectedTopic = ref('v-model')
const showPreview = ref(true)

const count = ref(0)

let nextId = 3
const newTodo = ref('')
const keyword = ref('')
const todos = ref([
  { id: 1, text: 'ref로 반응형 데이터 만들기', done: true },
  { id: 2, text: 'computed로 남은 할 일 개수 계산하기', done: false },
  { id: 3, text: 'v-for와 :key 구조 익히기', done: false },
])

const completedCount = computed(() => todos.value.filter((todo) => todo.done).length)
const remainingCount = computed(() => todos.value.length - completedCount.value)
const completionRate = computed(() => {
  if (todos.value.length === 0) {
    return 0
  }

  return Math.round((completedCount.value / todos.value.length) * 100)
})

const filteredTodos = computed(() => {
  const normalizedKeyword = keyword.value.trim().toLowerCase()

  if (!normalizedKeyword) {
    return todos.value
  }

  return todos.value.filter((todo) => todo.text.toLowerCase().includes(normalizedKeyword))
})

const counterMessage = computed(() => {
  if (count.value === 0) {
    return '아직 변화를 주지 않았어요.'
  }

  return count.value % 2 === 0 ? '지금 숫자는 짝수입니다.' : '지금 숫자는 홀수입니다.'
})

const profileSummary = computed(
  () => `${learnerName.value}님은 ${selectedTopic.value} 주제를 중심으로 Vue를 실습 중입니다.`,
)

function updateCount(step) {
  count.value += step
}

function resetCount() {
  count.value = 0
}

function addTodo() {
  const trimmedText = newTodo.value.trim()

  if (!trimmedText) {
    return
  }

  nextId += 1
  todos.value.unshift({ id: nextId, text: trimmedText, done: false })
  newTodo.value = ''
}

function removeTodo(todoId) {
  todos.value = todos.value.filter((todo) => todo.id !== todoId)
}

function markAllDone() {
  todos.value = todos.value.map((todo) => ({ ...todo, done: true }))
}

function resetPractice() {
  learnerName.value = 'Vue 학습자'
  selectedTopic.value = 'v-model'
  showPreview.value = true
  count.value = 0
  keyword.value = ''
  newTodo.value = ''
  todos.value = [
    { id: 1, text: 'ref로 반응형 데이터 만들기', done: true },
    { id: 2, text: 'computed로 남은 할 일 개수 계산하기', done: false },
    { id: 3, text: 'v-for와 :key 구조 익히기', done: false },
  ]
  nextId = 3
}
</script>

<template>
  <main class="practice-page">
    <section class="hero-card">
      <p class="eyebrow">Vue Practice Lab</p>
      <h1>한 화면에서 Vue 핵심 문법을 직접 만져보는 실습 페이지</h1>
      <p class="hero-copy">
        입력 바인딩, 조건부 렌더링, 계산된 값, 반복 렌더링을 작은 블록으로 나눠 바로 실험할 수 있게
        구성했습니다.
      </p>

      <div class="hero-actions">
        <button type="button" class="primary-button" @click="markAllDone">모든 Todo 완료</button>
        <button type="button" class="ghost-button" @click="resetPractice">실습 상태 초기화</button>
      </div>
    </section>

    <section class="practice-grid">
      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Step 1</p>
          <h2>v-model과 조건부 렌더링</h2>
        </div>

        <label class="field">
          <span>이름</span>
          <input v-model="learnerName" type="text" placeholder="이름을 입력해 보세요" />
        </label>

        <label class="field">
          <span>집중 주제</span>
          <select v-model="selectedTopic">
            <option value="v-model">v-model</option>
            <option value="v-if">v-if / v-else</option>
            <option value="v-for">v-for</option>
            <option value="computed">computed</option>
          </select>
        </label>

        <label class="checkbox-row">
          <input v-model="showPreview" type="checkbox" />
          <span>실시간 미리보기 표시</span>
        </label>

        <div v-if="showPreview" class="preview-card">
          <strong>Live Preview</strong>
          <p>{{ profileSummary }}</p>
        </div>
        <p v-else class="hint-text">체크를 다시 켜면 미리보기가 돌아옵니다.</p>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Step 2</p>
          <h2>ref와 computed 카운터</h2>
        </div>

        <div class="counter-shell">
          <p class="counter-value">{{ count }}</p>
          <p class="counter-message">{{ counterMessage }}</p>
        </div>

        <div class="button-row">
          <button type="button" @click="updateCount(-1)">-1</button>
          <button type="button" @click="updateCount(1)">+1</button>
          <button type="button" @click="updateCount(5)">+5</button>
          <button type="button" @click="resetCount">Reset</button>
        </div>

        <div class="mini-code">
          <code>const count = ref(0)</code>
          <code>const counterMessage = computed(() => ...)</code>
        </div>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Step 3</p>
          <h2>Todo로 v-for, 이벤트, 상태 관리 연습</h2>
        </div>

        <form class="todo-form" @submit.prevent="addTodo">
          <input v-model="newTodo" type="text" placeholder="새 실습 항목을 입력하세요" />
          <button type="submit" class="primary-button">추가</button>
        </form>

        <label class="field">
          <span>검색</span>
          <input v-model="keyword" type="text" placeholder="예: computed, ref, v-for" />
        </label>

        <div class="stats-grid">
          <div class="stat-card">
            <span>전체</span>
            <strong>{{ todos.length }}</strong>
          </div>
          <div class="stat-card">
            <span>완료</span>
            <strong>{{ completedCount }}</strong>
          </div>
          <div class="stat-card">
            <span>남음</span>
            <strong>{{ remainingCount }}</strong>
          </div>
          <div class="stat-card">
            <span>달성률</span>
            <strong>{{ completionRate }}%</strong>
          </div>
        </div>

        <ul class="todo-list">
          <li v-for="todo in filteredTodos" :key="todo.id" class="todo-item">
            <label class="todo-main">
              <input v-model="todo.done" type="checkbox" />
              <span :class="{ done: todo.done }">{{ todo.text }}</span>
            </label>
            <button type="button" class="ghost-button small" @click="removeTodo(todo.id)">
              삭제
            </button>
          </li>
        </ul>

        <p v-if="filteredTodos.length === 0" class="hint-text">
          검색 결과가 없습니다. 다른 키워드를 넣어 보세요.
        </p>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Step 4</p>
          <h2>직접 바꿔보는 추천 미션</h2>
        </div>

        <ul class="mission-list">
          <li>카운터 버튼에 `-5`를 추가하고 메시지를 원하는 문장으로 바꿔보세요.</li>
          <li>`selectedTopic` 옵션에 `watch`를 넣고 미리보기 문장도 함께 수정해 보세요.</li>
          <li>Todo 항목에 `difficulty` 속성을 추가해서 쉬움, 보통, 어려움을 표시해 보세요.</li>
          <li>`removeTodo`를 `todo.id` 대신 객체 비교 방식으로도 다시 실험해 보세요.</li>
        </ul>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Step 5</p>
          <h2>분리된 실습 페이지로 들어가기</h2>
        </div>

        <div class="lab-link-grid">
          <RouterLink to="/practice/props-emit" class="lab-link-card">
            <strong>Props / Emit Lab</strong>
            <p>부모-자식 컴포넌트 사이에서 데이터를 주고받는 흐름을 집중 연습합니다.</p>
            <span>폼 자식 + 리스트 자식 + 부모 상태 관리</span>
          </RouterLink>

          <RouterLink to="/practice/local-storage" class="lab-link-card">
            <strong>Watch / LocalStorage Lab</strong>
            <p>정적 웹에서도 상태를 오래 유지하는 방법을 실습합니다.</p>
            <span>자동 저장 + 테마 + 메모 상태 유지</span>
          </RouterLink>
        </div>
      </article>
    </section>
  </main>
</template>

<style scoped>
.practice-page {
  display: grid;
  gap: 1.5rem;
  padding: 2rem;
}

.hero-card,
.panel {
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, rgba(66, 184, 131, 0.18), transparent 36%),
    linear-gradient(135deg, var(--color-background), var(--color-background-soft));
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
}

.hero-card {
  padding: 2rem;
}

.eyebrow,
.panel-step {
  color: #2f855a;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero-card h1,
.panel h2 {
  color: var(--color-heading);
  font-weight: 700;
}

.hero-card h1 {
  margin-top: 0.75rem;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
}

.hero-copy {
  max-width: 56rem;
  margin-top: 1rem;
  font-size: 1rem;
}

.hero-actions,
.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.practice-grid {
  display: grid;
  gap: 1.5rem;
}

.panel {
  padding: 1.5rem;
}

.panel-wide {
  grid-column: 1 / -1;
}

.panel-heading {
  margin-bottom: 1rem;
}

.field,
.checkbox-row {
  display: grid;
  gap: 0.5rem;
}

.field + .field,
.field + .checkbox-row,
.checkbox-row + .preview-card,
.counter-shell + .button-row,
.todo-form + .field,
.field + .stats-grid {
  margin-top: 1rem;
}

.field span,
.checkbox-row span,
.stat-card span {
  font-size: 0.9rem;
  color: color-mix(in srgb, var(--color-text) 70%, white 30%);
}

input[type='text'],
select {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-background);
  color: var(--color-text);
  font-size: 1rem;
}

.checkbox-row {
  grid-template-columns: auto 1fr;
  align-items: center;
}

.preview-card,
.counter-shell,
.stat-card,
.mini-code {
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background-mute);
}

.preview-card {
  padding: 1rem;
}

.preview-card strong {
  display: block;
  margin-bottom: 0.5rem;
}

.counter-shell {
  padding: 1.25rem;
  text-align: center;
}

.counter-value {
  font-size: clamp(2.4rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1;
}

.counter-message {
  margin-top: 0.75rem;
}

button {
  border: 0;
  border-radius: 999px;
  padding: 0.8rem 1.1rem;
  background: #234e52;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

button:hover {
  transform: translateY(-1px);
  opacity: 0.92;
}

.primary-button {
  background: linear-gradient(135deg, #beb316, #8ac915);
}

.ghost-button {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.ghost-button.small {
  padding: 0.55rem 0.9rem;
}

.mini-code {
  display: grid;
  gap: 0.45rem;
  margin-top: 1rem;
  padding: 1rem;
  font-size: 0.95rem;
}

.todo-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.75rem;
}

.stat-card {
  padding: 1rem;
}

.stat-card strong {
  display: block;
  margin-top: 0.35rem;
  font-size: 1.6rem;
  font-weight: 700;
}

.todo-list,
.mission-list {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
  padding: 0;
  list-style: none;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background);
}

.todo-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.done {
  text-decoration: line-through;
  opacity: 0.55;
}

.hint-text {
  margin-top: 1rem;
  color: color-mix(in srgb, var(--color-text) 76%, white 24%);
}

.mission-list li {
  padding: 1rem;
  border: 1px dashed var(--color-border-hover);
  border-radius: 18px;
  background: color-mix(in srgb, var(--color-background-soft) 85%, white 15%);
}

.lab-link-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.lab-link-card {
  display: grid;
  gap: 0.55rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-background);
  color: inherit;
}

.lab-link-card strong {
  color: var(--color-heading);
  font-size: 1.1rem;
  font-weight: 700;
}

.lab-link-card span {
  color: #2f855a;
  font-size: 0.9rem;
  font-weight: 600;
}

@media (min-width: 900px) {
  .practice-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .practice-page {
    padding: 1rem;
  }

  .hero-card,
  .panel {
    border-radius: 20px;
  }

  .todo-form {
    grid-template-columns: 1fr;
  }

  .todo-item {
    flex-direction: column;
    align-items: stretch;
  }

  .todo-main {
    align-items: flex-start;
  }
}
</style>
