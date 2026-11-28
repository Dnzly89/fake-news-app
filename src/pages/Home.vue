
<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useNewsStore } from '../stores/news.store'
import NewsCard from '../components/NewsCard.vue'

const newsStore = useNewsStore()

const featuredNews = computed(() => newsStore.news[0])

const latestNews = computed(() => newsStore.news.slice(1, 7))

onMounted(() => {
  if (newsStore.news.length === 0) {
    newsStore.fetchNews()
  }
})
</script>

<template>
  <div class="home">
    <!-- Приветственный блок -->
    <section class="hero">
      <div class="hero__content">
        <span class="hero__label">ВАШ НОВОСТНОЙ ПОРТАЛ</span>

        <h1>
          Новости, которые
          <span>важны</span>
        </h1>

        <p>
          Будьте в курсе главных событий, открывайте новые
          истории и следите за тем, что происходит в мире.
        </p>

        <RouterLink to="/news" class="hero__button">
          Все новости →
        </RouterLink>
      </div>

      <div class="hero__decoration">
        <span>FN</span>
      </div>
    </section>

    <!-- Загрузка -->
    <section v-if="newsStore.isLoading" class="status">
      Загружаем последние новости...
    </section>

    <!-- Ошибка -->
    <section v-else-if="newsStore.error" class="status status--error">
      {{ newsStore.error }}
      <button @click="newsStore.fetchNews()">
        Попробовать снова
      </button>
    </section>

    <!-- Главная новость -->
    <section v-else-if="featuredNews" class="featured">
      <div class="section-heading">
        <div>
          <span class="section-label">В центре внимания</span>
          <h2>Главная новость</h2>
        </div>
      </div>

      <RouterLink
        :to="`/news/${featuredNews.id}`"
        class="featured__card"
      >
        <img
          :src="featuredNews.imageUrl"
          :alt="featuredNews.title"
        />

        <div class="featured__overlay">
          <span class="featured__tag">Главное</span>
          <h3>{{ featuredNews.title }}</h3>
          <p>{{ featuredNews.description }}</p>
        </div>
      </RouterLink>
    </section>

    <!-- Последние новости -->
    <section v-if="latestNews.length" class="latest">
      <div class="section-heading">
        <div>
          <span class="section-label">Будьте в курсе</span>
          <h2>Последние новости</h2>
        </div>

        <RouterLink to="/news" class="section-link">
          Все новости →
        </RouterLink>
      </div>

      <div class="news-grid">
        <NewsCard
          v-for="news in latestNews"
          :key="news.id"
          :news="news"
        />
      </div>
    </section>

    <section
      v-if="!newsStore.isLoading && !newsStore.error && !newsStore.news.length"
      class="status"
    >
      Новости пока отсутствуют.
    </section>
  </div>
</template>

<style scoped>

.home {
  display: flex;
  flex-direction: column;
  gap: 56px;
  min-width: 0;
}

.hero {
  position: relative;
  overflow: hidden;
  min-height: 320px;
  padding: 48px;
  border-radius: 20px;
  background: #111827;
  color: white;
  display: flex;
  align-items: center;
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 600px;
  min-width: 0;
}

.hero__label,
.section-label {
  color: #3b82f6;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.hero h1 {
  margin: 18px 0;
  font-size: clamp(34px, 5vw, 54px);
  line-height: 1.1;
}

.hero h1 span {
  color: #60a5fa;
}

.hero p {
  max-width: 480px;
  color: #cbd5e1;
  line-height: 1.7;
}

.hero__button {
  display: inline-block;
  margin-top: 20px;
  padding: 13px 22px;
  border-radius: 9px;
  background: #2563eb;
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.2s;
}

.hero__button:hover {
  background: #1d4ed8;
}

.hero__decoration {
  position: absolute;
  right: 8%;
  top: 50%;
  transform: translateY(-50%);
  font-size: clamp(120px, 22vw, 280px);
  font-weight: 900;
  color: rgba(255, 255, 255, 0.04);
  pointer-events: none;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 16px;
  margin-bottom: 22px;
}

.section-heading h2 {
  margin: 8px 0 0;
  font-size: 28px;
  color: #111827;
}


.featured__card {
  position: relative;
  display: block;
  width: 100%;
  height: 380px;
  overflow: hidden;
  border-radius: 16px;
  color: white;
  text-decoration: none;
  background: #1f2937;
  isolation: isolate;
}

.featured__card img {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.4s;
  overflow: clip;
}

.featured__card:hover img {
  transform: scale(1.04);
}


.featured__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: end;
  padding: 32px;
  background: linear-gradient(
    transparent 5%,
    rgba(0, 0, 0, 0.85) 100%
  );
}

.featured__tag {
  width: fit-content;
  padding: 6px 12px;
  border-radius: 5px;
  background: #2563eb;
  font-size: 12px;
  font-weight: 700;
}

.featured__overlay h3 {
  max-width: 750px;
  margin: 14px 0 8px;
  font-size: clamp(22px, 3vw, 32px);
  overflow-wrap: anywhere;
}

.featured__overlay p {
  max-width: 700px;
  margin: 0;
  color: #e5e7eb;
  line-height: 1.5;
}

.section-link {
  color: #2563eb;
  text-decoration: none;
  font-weight: 600;
  white-space: nowrap;
}

.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  min-width: 0;
}

.status {
  padding: 40px 20px;
  text-align: center;
  color: #6b7280;
}

.status--error {
  color: #dc2626;
}

.status button {
  display: block;
  margin: 16px auto 0;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

/* Планшеты */
@media (max-width: 900px) {
  .hero {
    padding: 36px;
  }

  .news-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
  }

  .featured__card {
    height: 340px;
  }
}

/* Телефоны */
@media (max-width: 600px) {
  .home {
    gap: 38px;
  }

  .hero {
    min-height: 280px;
    padding: 26px 22px;
    border-radius: 16px;
  }

  .hero__content {
    max-width: 100%;
  }

  .hero h1 {
    font-size: clamp(32px, 8vw, 42px);
  }

  .hero p {
    font-size: 14px;
  }

  .hero__decoration {
    right: -5%;
    font-size: 150px;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }

  .section-heading h2 {
    font-size: 23px;
  }

  .news-grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .featured__card {
    height: 280px;
    min-height: 0;
    aspect-ratio: auto;
  }

  .featured__overlay {
    padding: 18px;
  }

  .featured__overlay h3 {
    font-size: 21px;
  }

  .featured__overlay p {
    font-size: 13px;
  }

  .section-link {
    font-size: 14px;
  }
}

/* Узкие телефоны */
@media (max-width: 380px) {
  .hero {
    padding: 22px 18px;
  }

  .hero__label,
  .section-label {
    font-size: 10px;
    letter-spacing: 1px;
  }

  .hero h1 {
    font-size: 30px;
  }

  .hero__button {
    padding: 12px 17px;
    font-size: 14px;
  }

  .featured__overlay {
    padding: 14px;
  }

  .featured__overlay h3 {
    font-size: 18px;
  }
}
</style>
