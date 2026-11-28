<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useNewsStore } from '../stores/news.store'

const route = useRoute()
const newsStore = useNewsStore()

const newsId = Number(route.params.id)

const news = computed(() => {
  return newsStore.news.find((item) => item.id === newsId)
})

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

onMounted(async () => {
  if (newsStore.news.length === 0) {
    await newsStore.fetchNews()
  }
})
</script>

<template>
  <main class="article-page">
    <RouterLink to="/news" class="back-link">
      ← Все новости
    </RouterLink>

    <article v-if="news" class="article">
      <div class="article-image">
        <img :src="news.imageUrl" :alt="news.title" />
      </div>

      <div class="article-content">
        <div class="article-meta">
          <span class="article-source">{{ news.source }}</span>
          <span class="meta-separator">•</span>
          <time :datetime="news.publishedAt">
            {{ formatDate(news.publishedAt) }}
          </time>
        </div>

        <h1>{{ news.title }}</h1>

        <div class="article-divider"></div>

        <p class="article-description">
          {{ news.description }}
        </p>

        <div class="article-footer">
          <a
            :href="news.url"
            target="_blank"
            rel="noopener noreferrer"
            class="original-link"
          >
            Читать полную статью
            <span>↗</span>
          </a>
        </div>
      </div>
    </article>

    <div v-else class="not-found">
      <h1>Новость не найдена</h1>
      <p>Возможно, список новостей изменился или статья больше недоступна.</p>
      <RouterLink to="/news" class="back-button">
        Вернуться к новостям
      </RouterLink>
    </div>
  </main>
</template>

<style scoped>
.article-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 20px 0 60px;
  text-align: left;
}

.back-link {
 display: flex;
  width: fit-content;
  align-items: center;
  margin-bottom: 28px;
  color: #356ae6;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: color 0.2s ease;
}

.back-link:hover {
  color: #2856c7;
}

.article {
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04);
}

.article-image {
  width: 100%;
  height: 420px;
  overflow: hidden;
  background: #f1f5f9;
}

.article-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.article-content {
  padding: 36px 48px 42px;
}

.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 22px;
  color: #94a3b8;
  font-size: 13px;
}

.article-source {
  color: #356ae6;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}

.meta-separator {
  color: #cbd5e1;
}

.article h1 {
  margin: 0;
  color: #172033;
  font-size: 36px;
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -0.8px;
  overflow-wrap: anywhere;
}

.article-divider {
  width: 60px;
  height: 4px;
  margin: 28px 0;
  border-radius: 4px;
  background: #356ae6;
}

.article-description {
  margin: 0;
  color: #475569;
  font-size: 17px;
  line-height: 1.9;
}

.article-footer {
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.original-link,
.back-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 20px;
  border-radius: 10px;
  background: #356ae6;
  color: #ffffff;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: background 0.2s ease;
}

.original-link:hover,
.back-button:hover {
  background: #2856c7;
}

.not-found {
  padding: 70px 24px;
  text-align: center;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
}

.not-found h1 {
  color: #172033;
}

.not-found p {
  margin-bottom: 24px;
  color: #64748b;
}

@media (max-width: 700px) {
  .article-page {
    padding-top: 10px;
  }

  .article-image {
    height: 260px;
  }

  .article-content {
    padding: 24px 20px 28px;
  }

  .article h1 {
    font-size: 27px;
  }

  .article-description {
    font-size: 15px;
  }
}
</style>