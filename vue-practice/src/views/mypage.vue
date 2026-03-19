<script setup>
// `script setup`에서는 템플릿에서 사용할 데이터를 바로 선언할 수 있습니다.
// 실제 정보가 있다면 아래 값만 바꿔서 사용하면 됩니다.
const profile = {
  age: '25세',
  gender: '남성',
  phone: '010-1234-5678',
}
</script>

<template>
  <section class="mypage">
    <h1>마이페이지</h1>

    <div class="profile-card">
      <p class="profile-row">
        <!-- 왼쪽에는 항목 이름을 표시합니다. -->
        <strong>나이</strong>
        <!-- 중괄호 문법으로 JavaScript 값을 화면에 출력합니다. -->
        <span>{{ profile.age }}</span>
      </p>
      <p class="profile-row">
        <strong>성별</strong>
        <span>{{ profile.gender }}</span>
      </p>
      <p class="profile-row">
        <strong>전화번호</strong>
        <span>{{ profile.phone }}</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
/* 페이지 전체 바깥 여백입니다. */
.mypage {
  padding: 2rem;
}

/* 개인정보를 감싸는 카드 박스입니다. */
.profile-card {
  max-width: 420px;
  margin-top: 1.5rem;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background-color: var(--color-background-soft);
}

/* 각 정보 한 줄을 좌우로 정렬합니다. */
.profile-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--color-border);
}

/* 마지막 줄은 아래 구분선을 제거해 깔끔하게 보이게 합니다. */
.profile-row:last-child {
  border-bottom: 0;
}

/* 항목 제목은 강조 색으로 보여 줍니다. */
.profile-row strong {
  color: var(--color-heading);
}
</style>
