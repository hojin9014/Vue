

<script setup>
const students = [
  { id: 1, name: 'Kim', score: 95 },
  { id: 2, name: 'Lee', score: 88 },
  { id: 3, name: 'Park', score: 76 },
]
</script>

<template>
  <div class="about">
    <h1>학생 점수표</h1>

    <table>
      <thead>
        <tr>
          <th>번호</th>
          <th>이름</th>
          <th>점수</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="student in students" :key="student.id">
          <td>{{ student.id }}</td>
          <td>{{ student.name }}</td>
          <td>{{ student.score }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
.about {
  padding: 2rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ccc;
  padding: 0.75rem;
  text-align: left;
}

th {
  background-color: #f5f5f5;
}
</style>


<style>
/* scoped가 없으므로 이 스타일은 전역 범위에서 적용됩니다. */
@media (min-width: 1024px) {
  .about {
    /* 큰 화면에서는 화면 높이를 꽉 채우고 세로 중앙에 배치합니다. */
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
