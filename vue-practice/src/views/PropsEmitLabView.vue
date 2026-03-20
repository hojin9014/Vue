<script setup>
import { computed, ref } from 'vue'
import LabMissionForm from '../components/practice/LabMissionForm.vue'
import LabMissionList from '../components/practice/LabMissionList.vue'

const topics = ['props', 'emit', 'computed', 'router']
const activeTopic = ref('props')

let nextMissionId = 4
const missions = ref([
  { id: 1, title: '폼을 자식 컴포넌트로 분리하기', topic: 'props', level: 'basic', done: true },
  {
    id: 2,
    title: '자식에서 완료 토글 이벤트 올리기',
    topic: 'emit',
    level: 'intermediate',
    done: false,
  },
  {
    id: 3,
    title: '완료 개수를 computed로 계산하기',
    topic: 'computed',
    level: 'basic',
    done: false,
  },
  {
    id: 4,
    title: '선택한 주제만 보여주는 필터 만들기',
    topic: 'router',
    level: 'challenge',
    done: false,
  },
])

const filteredMissions = computed(() =>
  missions.value.filter((mission) => mission.topic === activeTopic.value),
)

const completedCount = computed(() => missions.value.filter((mission) => mission.done).length)
const filteredCompletedCount = computed(
  () => filteredMissions.value.filter((mission) => mission.done).length,
)

function addMission(payload) {
  nextMissionId += 1
  missions.value.unshift({
    id: nextMissionId,
    title: payload.title,
    topic: activeTopic.value,
    level: payload.level,
    done: false,
  })
}

function toggleMission(id) {
  missions.value = missions.value.map((mission) =>
    mission.id === id ? { ...mission, done: !mission.done } : mission,
  )
}

function removeMission(id) {
  missions.value = missions.value.filter((mission) => mission.id !== id)
}

function clearCompleted() {
  missions.value = missions.value.filter((mission) => !mission.done)
}
</script>

<template>
  <main class="lab-page">
    <section class="hero-card">
      <p class="eyebrow">Lab 1</p>
      <h1>Props / Emit 컴포넌트 실습</h1>
      <p class="hero-copy">
        부모가 데이터를 들고 있고, 자식은 `props`로 데이터를 받아서 보여주고 `emit`으로 변경 요청을
        올리는 흐름을 직접 읽고 바꿔볼 수 있는 페이지입니다.
      </p>

      <div class="flow-row">
        <span>Parent owns state</span>
        <span>props down</span>
        <span>emit up</span>
        <span>UI updates</span>
      </div>
    </section>

    <section class="lab-grid">
      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Overview</p>
          <h2>지금 보고 있는 데이터 흐름</h2>
        </div>

        <div class="stat-grid">
          <div class="stat-card">
            <span>전체 미션</span>
            <strong>{{ missions.length }}</strong>
          </div>
          <div class="stat-card">
            <span>완료 미션</span>
            <strong>{{ completedCount }}</strong>
          </div>
          <div class="stat-card">
            <span>선택 주제</span>
            <strong>{{ activeTopic }}</strong>
          </div>
          <div class="stat-card">
            <span>주제별 완료</span>
            <strong>{{ filteredCompletedCount }}/{{ filteredMissions.length }}</strong>
          </div>
        </div>

        <ul class="guide-list">
          <li>부모 페이지는 `missions`와 `activeTopic` 상태를 들고 있습니다.</li>
          <li>폼 자식은 주제 목록과 현재 주제를 `props`로 받습니다.</li>
          <li>체크박스와 삭제 버튼은 자식에서 눌리지만 실제 상태 변경은 부모에서 일어납니다.</li>
        </ul>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <p class="panel-step">Child A</p>
          <h2>폼 컴포넌트</h2>
        </div>

        <LabMissionForm
          :topics="topics"
          :active-topic="activeTopic"
          @add-mission="addMission"
          @change-topic="activeTopic = $event"
        />
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Child B</p>
          <h2>리스트 컴포넌트</h2>
        </div>

        <LabMissionList
          :missions="filteredMissions"
          @toggle-mission="toggleMission"
          @remove-mission="removeMission"
        />

        <div class="action-row">
          <button type="button" class="ghost-button" @click="clearCompleted">
            완료 항목 지우기
          </button>
        </div>
      </article>

      <article class="panel panel-wide">
        <div class="panel-heading">
          <p class="panel-step">Your Tasks</p>
          <h2>직접 바꿔볼 미션</h2>
        </div>

        <ul class="task-list">
          <li>`LabMissionForm.vue`에서 난이도 선택을 라디오 버튼으로 바꿔보세요.</li>
          <li>
            `LabMissionList.vue`에서 topic 칩을 누르면 그 주제로 바뀌도록 새 emit을 추가해 보세요.
          </li>
          <li>
            현재는 선택한 주제만 보이는데, `all` 옵션을 추가해서 전체 보기 필터를 만들어 보세요.
          </li>
          <li>
            완료 비율이 50% 이상이면 배경색이 달라지도록 부모 페이지에서 클래스를 제어해 보세요.
          </li>
        </ul>
      </article>
    </section>
  </main>
</template>

<style scoped>
.lab-page {
  display: grid;
  gap: 1.5rem;
  padding: 2rem;
}

.hero-card,
.panel {
  border: 1px solid var(--color-border);
  border-radius: 24px;
  background:
    radial-gradient(circle at top left, rgba(31, 122, 140, 0.16), transparent 32%),
    linear-gradient(135deg, var(--color-background), var(--color-background-soft));
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.06);
}

.hero-card {
  padding: 2rem;
}

.eyebrow,
.panel-step {
  color: #1f7a8c;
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

.flow-row,
.action-row {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 1.25rem;
}

.flow-row span {
  padding: 0.5rem 0.8rem;
  border-radius: 999px;
  background: rgba(31, 122, 140, 0.12);
  color: #1f7a8c;
  font-weight: 600;
}

.lab-grid {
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

.stat-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.75rem;
}

.stat-card {
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background-mute);
}

.stat-card span {
  font-size: 0.9rem;
  color: color-mix(in srgb, var(--color-text) 72%, white 28%);
}

.stat-card strong {
  display: block;
  margin-top: 0.35rem;
  font-size: 1.7rem;
  font-weight: 700;
}

.guide-list,
.task-list {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  margin: 1rem 0 0;
  list-style: none;
}

.guide-list li,
.task-list li {
  padding: 1rem;
  border: 1px dashed var(--color-border-hover);
  border-radius: 18px;
  background: color-mix(in srgb, var(--color-background-soft) 88%, white 12%);
}

.ghost-button {
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.8rem 1.15rem;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
}

@media (min-width: 940px) {
  .lab-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .lab-page {
    padding: 1rem;
  }

  .hero-card,
  .panel {
    border-radius: 20px;
  }
}
</style>
