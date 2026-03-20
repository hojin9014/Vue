<script setup>
import { ref } from 'vue'

defineProps({
  topics: {
    type: Array,
    required: true,
  },
  activeTopic: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['add-mission', 'change-topic'])

const title = ref('')
const level = ref('basic')

function submitMission() {
  const trimmedTitle = title.value.trim()

  if (!trimmedTitle) {
    return
  }

  emit('add-mission', {
    title: trimmedTitle,
    level: level.value,
  })

  title.value = ''
  level.value = 'basic'
}

function handleTopicChange(event) {
  emit('change-topic', event.target.value)
}
</script>

<template>
  <form class="mission-form" @submit.prevent="submitMission">
    <label class="field">
      <span>현재 주제</span>
      <select :value="activeTopic" @change="handleTopicChange">
        <option v-for="topic in topics" :key="topic" :value="topic">
          {{ topic }}
        </option>
      </select>
    </label>

    <label class="field">
      <span>새 미션 제목</span>
      <input v-model="title" type="text" placeholder="예: 삭제 버튼을 자식 컴포넌트로 옮기기" />
    </label>

    <label class="field">
      <span>난이도</span>
      <select v-model="level">
        <option value="basic">Basic</option>
        <option value="intermediate">Intermediate</option>
        <option value="challenge">Challenge</option>
      </select>
    </label>

    <button type="submit">미션 추가</button>
  </form>
</template>

<style scoped>
.mission-form {
  display: grid;
  gap: 1rem;
}

.field {
  display: grid;
  gap: 0.45rem;
}

.field span {
  font-size: 0.9rem;
  color: color-mix(in srgb, var(--color-text) 72%, white 28%);
}

input,
select {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-background);
  color: var(--color-text);
}

button {
  justify-self: start;
  border: 0;
  border-radius: 999px;
  padding: 0.8rem 1.15rem;
  background: linear-gradient(135deg, #1f7a8c, #2d936c);
  color: white;
  font-weight: 600;
  cursor: pointer;
}
</style>
