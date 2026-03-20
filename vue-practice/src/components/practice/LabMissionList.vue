<script setup>
defineProps({
  missions: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['toggle-mission', 'remove-mission'])

function emitToggle(id) {
  emit('toggle-mission', id)
}

function emitRemove(id) {
  emit('remove-mission', id)
}
</script>

<template>
  <div class="mission-list-shell">
    <p v-if="missions.length === 0" class="empty-state">
      아직 표시할 미션이 없습니다. 위 폼에서 새 미션을 추가해 보세요.
    </p>

    <ul v-else class="mission-list">
      <li v-for="mission in missions" :key="mission.id" class="mission-item">
        <label class="mission-main">
          <input :checked="mission.done" type="checkbox" @change="emitToggle(mission.id)" />
          <span class="mission-text" :class="{ done: mission.done }">
            {{ mission.title }}
          </span>
        </label>

        <div class="mission-meta">
          <span class="topic-chip">{{ mission.topic }}</span>
          <span class="level-chip" :data-level="mission.level">{{ mission.level }}</span>
          <button type="button" @click="emitRemove(mission.id)">삭제</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.mission-list-shell {
  display: grid;
  gap: 0.75rem;
}

.mission-list {
  display: grid;
  gap: 0.75rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.mission-item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background);
}

.mission-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mission-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.topic-chip,
.level-chip {
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.topic-chip {
  background: rgba(31, 122, 140, 0.12);
  color: #1f7a8c;
}

.level-chip {
  background: rgba(45, 147, 108, 0.12);
  color: #2d936c;
  text-transform: capitalize;
}

.level-chip[data-level='challenge'] {
  background: rgba(185, 28, 28, 0.12);
  color: #b91c1c;
}

.mission-text.done {
  text-decoration: line-through;
  opacity: 0.58;
}

button {
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.55rem 0.85rem;
  background: transparent;
  color: var(--color-text);
  cursor: pointer;
}

.empty-state {
  padding: 1rem;
  border: 1px dashed var(--color-border-hover);
  border-radius: 18px;
  background: var(--color-background-soft);
}

@media (max-width: 720px) {
  .mission-item {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
