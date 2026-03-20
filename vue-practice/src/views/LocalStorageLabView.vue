<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'

const storageKey = 'vue-practice-local-storage-lab'

const state = reactive({
  nickname: 'Vue 학습자',
  theme: 'forest',
  focusMode: false,
  notes: [
    { id: 1, text: 'watch로 상태 변화를 감지해 보기' },
    { id: 2, text: 'localStorage에 저장해 새로고침 후에도 유지하기' },
  ],
})

const draftNote = ref('')
const saveStatus = ref('아직 저장 전입니다.')
let nextNoteId = 2

const noteCount = computed(() => state.notes.length)
const themeClassName = computed(() => `theme-${state.theme}`)

function addNote() {
  const trimmedText = draftNote.value.trim()

  if (!trimmedText) {
    return
  }

  nextNoteId += 1
  state.notes.unshift({
    id: nextNoteId,
    text: trimmedText,
  })
  draftNote.value = ''
}

function removeNote(noteId) {
  state.notes = state.notes.filter((note) => note.id !== noteId)
}

function resetSavedState() {
  localStorage.removeItem(storageKey)
  state.nickname = 'Vue 학습자'
  state.theme = 'forest'
  state.focusMode = false
  state.notes = [
    { id: 1, text: 'watch로 상태 변화를 감지해 보기' },
    { id: 2, text: 'localStorage에 저장해 새로고침 후에도 유지하기' },
  ]
  nextNoteId = 2
  draftNote.value = ''
  saveStatus.value = '저장된 상태를 지우고 기본값으로 되돌렸습니다.'
}

onMounted(() => {
  const savedState = localStorage.getItem(storageKey)

  if (!savedState) {
    saveStatus.value = '브라우저에 저장된 값이 없습니다. 지금부터 변경 사항이 자동 저장됩니다.'
    return
  }

  const parsedState = JSON.parse(savedState)

  state.nickname = parsedState.nickname ?? state.nickname
  state.theme = parsedState.theme ?? state.theme
  state.focusMode = parsedState.focusMode ?? state.focusMode
  state.notes = Array.isArray(parsedState.notes) ? parsedState.notes : state.notes
  nextNoteId = state.notes.reduce((maxId, note) => Math.max(maxId, note.id), 0)
  saveStatus.value = '저장된 상태를 불러왔습니다.'
})

watch(
  state,
  () => {
    localStorage.setItem(storageKey, JSON.stringify(state))
    saveStatus.value = `${new Date().toLocaleTimeString('ko-KR')}에 자동 저장됨`
  },
  { deep: true },
)
</script>

<template>
  <main class="storage-page" :class="[themeClassName, { focused: state.focusMode }]">
    <section class="hero-card">
      <p class="eyebrow">Lab 2</p>
      <h1>Watch / LocalStorage 실습</h1>
      <p class="hero-copy">
        브라우저 저장소를 써서 정적 웹에서도 상태를 오래 유지할 수 있습니다. 이 페이지는 값을 바꾸는
        순간 `watch`가 감지해서 자동으로 저장합니다.
      </p>

      <div class="status-bar">
        <span>저장 키: {{ storageKey }}</span>
        <span>{{ saveStatus }}</span>
      </div>
    </section>

    <section class="storage-grid">
      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Controls</p>
          <h2>저장되는 값들</h2>
        </div>

        <label class="field">
          <span>닉네임</span>
          <input v-model="state.nickname" type="text" placeholder="이름을 입력하세요" />
        </label>

        <label class="field">
          <span>테마</span>
          <select v-model="state.theme">
            <option value="forest">Forest</option>
            <option value="sand">Sand</option>
            <option value="midnight">Midnight</option>
          </select>
        </label>

        <label class="toggle-row">
          <input v-model="state.focusMode" type="checkbox" />
          <span>Focus Mode 켜기</span>
        </label>

        <div class="action-row">
          <button type="button" class="ghost-button" @click="resetSavedState">저장 상태 초기화</button>
        </div>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Preview</p>
          <h2>새로고침 후에도 유지되는 화면</h2>
        </div>

        <div class="preview-shell">
          <strong>{{ state.nickname }}</strong>
          <p>선택한 테마: {{ state.theme }}</p>
          <p>등록한 메모 수: {{ noteCount }}</p>
          <p>{{ state.focusMode ? '집중 모드가 켜져 있습니다.' : '일반 모드입니다.' }}</p>
        </div>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Notes</p>
          <h2>저장되는 메모 목록</h2>
        </div>

        <form class="note-form" @submit.prevent="addNote">
          <input v-model="draftNote" type="text" placeholder="새 메모를 적어 보세요" />
          <button type="submit">메모 추가</button>
        </form>

        <ul class="note-list">
          <li v-for="note in state.notes" :key="note.id" class="note-item">
            <span>{{ note.text }}</span>
            <button type="button" class="ghost-button small" @click="removeNote(note.id)">삭제</button>
          </li>
        </ul>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Your Tasks</p>
          <h2>직접 바꿔볼 미션</h2>
        </div>

        <ul class="task-list">
          <li>`watch` 옵션에 `immediate`를 넣었을 때 저장 상태 문구가 어떻게 바뀌는지 실험해 보세요.</li>
          <li>메모에 `createdAt` 시간을 추가해서 저장된 시각도 함께 남겨 보세요.</li>
          <li>현재는 전체 상태를 한 키에 저장합니다. `theme`와 `notes`를 서로 다른 키로 나눠 저장해 보세요.</li>
          <li>브라우저 저장소를 비울 때 사용자 확인창을 띄우는 버튼으로 바꿔보세요.</li>
        </ul>
      </article>
    </section>
  </main>
</template>

<style scoped>
.storage-page {
  display: grid;
  gap: 1.5rem;
  padding: 2rem;
  --lab-accent: #2d936c;
  --lab-surface: rgba(45, 147, 108, 0.12);
}

.storage-page.theme-sand {
  --lab-accent: #b7791f;
  --lab-surface: rgba(183, 121, 31, 0.12);
}

.storage-page.theme-midnight {
  --lab-accent: #4c51bf;
  --lab-surface: rgba(76, 81, 191, 0.16);
}

.storage-page.focused {
  filter: saturate(1.04);
}

.hero-card,
.panel {
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background:
    radial-gradient(circle at top right, var(--lab-surface), transparent 34%),
    linear-gradient(135deg, var(--color-background), var(--color-background-soft));
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
}

.hero-card {
  padding: 2rem;
}

.eyebrow,
.panel-step {
  color: var(--lab-accent);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1,
h2 {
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

.status-bar,
.action-row {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
}

.status-bar span {
  padding: 0.55rem 0.85rem;
  border-radius: 999px;
  background: var(--lab-surface);
  color: var(--lab-accent);
  font-weight: 600;
}

.storage-grid {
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

.field {
  display: grid;
  gap: 0.45rem;
}

.field + .field,
.field + .toggle-row {
  margin-top: 1rem;
}

.field span,
.toggle-row span {
  font-size: 0.9rem;
  color: color-mix(in srgb, var(--color-text) 72%, white 28%);
}

input[type='text'],
select {
  width: 100%;
  padding: 0.82rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-background);
  color: var(--color-text);
}

.toggle-row {
  display: flex;
  gap: 0.7rem;
  align-items: center;
  margin-top: 1rem;
}

.preview-shell {
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--lab-surface);
}

.preview-shell strong {
  display: block;
  margin-bottom: 0.45rem;
  font-size: 1.4rem;
}

.note-form {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.75rem;
}

.note-list,
.task-list {
  display: grid;
  gap: 0.75rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

.note-item,
.task-list li {
  padding: 1rem;
  border-radius: 18px;
}

.note-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border: 1px solid var(--color-border);
  background: var(--color-background);
}

.task-list li {
  border: 1px dashed var(--color-border-hover);
  background: color-mix(in srgb, var(--color-background-soft) 88%, white 12%);
}

button {
  border: 0;
  border-radius: 999px;
  padding: 0.8rem 1.15rem;
  background: linear-gradient(135deg, var(--lab-accent), #1f7a8c);
  color: white;
  font-weight: 600;
  cursor: pointer;
}

.ghost-button {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.ghost-button.small {
  padding: 0.55rem 0.9rem;
}

@media (min-width: 940px) {
  .storage-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .storage-page {
    padding: 1rem;
  }

  .hero-card,
  .panel {
    border-radius: 20px;
  }

  .note-form {
    grid-template-columns: 1fr;
  }

  .note-item {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
