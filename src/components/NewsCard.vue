<script setup lang="ts">
import type { News } from '../types/news'
import { useNewsStore } from '../stores/news.store'
import { RouterLink } from 'vue-router'

defineProps<{
  news: News
}>()
const newsStore = useNewsStore()

const isFavorite = (id: number) => {
  return newsStore.favorites.some((item) => item.id === id)
}

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}
</script>


<template>
  <article class="news-card">

    <RouterLink
      :to="`/news/${news.id}`"
      class="news-card__link"
    >
      <img :src="news.imageUrl" :alt="news.title" />

      <h2>{{ news.title }}</h2>

      <p>{{ news.description }}</p>

      <div class="news-card__meta">
      <span>{{ news.source }}</span>

      <span class="news-card__separator">•</span>

      <time :datetime="news.publishedAt">
        {{ formatDate(news.publishedAt) }}
      </time>
    </div>
    </RouterLink>

    <button
      :class="{ 'is-favorite': isFavorite(news.id) }"
      @click="
        isFavorite(news.id)
          ? newsStore.removeFromFavorites(news.id)
          : newsStore.addToFavorites(news)
      "
    >
      {{ isFavorite(news.id) ? '❤️ В избранном' : '♡ В избранное' }}
    </button>

  </article>
</template>


<style scoped>


.news-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.news-card:hover {
  transform: translateY(-5px);
  border-color: #d4deeb;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
}

/* Изображение */

.news-card img {
  width: 100%;
  height: 230px;
  object-fit: cover;
  background: #f1f5f9;
}

/* Ссылка на новость */

.news-card__link {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-width: 0;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.news-card__link:focus-visible {
  outline: 3px solid #356ae6;
  outline-offset: -3px;
  border-radius: 14px;
}

/* Заголовок */

.news-card__link h2 {
  margin: 22px 24px 12px;
  color: #172033;
  font-size: 19px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: -0.4px;
  text-align: left;
  overflow-wrap: anywhere;
  transition: color 0.2s ease;
}

.news-card__link:hover h2 {
  color: #356ae6;
}

/* Описание */

.news-card__link p {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  margin: 0 24px 20px;
  color: #64748b;
  font-size: 14px;
  line-height: 1.7;
  text-align: left;
  overflow-wrap: anywhere;
}

/* Источник и дата */

.news-card__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0 24px 20px;
  color: #94a3b8;
  font-size: 12px;
}

.news-card__meta > span:first-child {
  color: #356ae6;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.news-card__separator {
  color: #cbd5e1;
}

.news-card__meta time {
  color: #94a3b8;
}

/* Избранное */

.news-card button {
  align-self: flex-start;
  min-height: 42px;
  margin: 0 24px 22px;
  padding: 10px 16px;
  border: 1px solid #dbe5f3;
  border-radius: 9px;
  background: #f1f5ff;
  color: #356ae6;
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.2s ease;
}

.news-card button:hover {
  background: #e5edff;
  border-color: #b9ccfa;
}

.news-card button.is-favorite {
  background: #fff1f2;
  border-color: #fecdd3;
  color: #e05268;
}

.news-card button.is-favorite:hover {
  background: #ffe4e8;
}

/* Планшеты */

@media (max-width: 900px) {
  .news-card img {
    height: 200px;
  }

  .news-card__link h2 {
    margin: 18px 20px 10px;
    font-size: 17px;
  }

  .news-card__link p {
    margin: 0 20px 16px;
  }

  .news-card__meta {
    margin: 0 20px 18px;
  }

  .news-card button {
    margin: 0 20px 20px;
  }
}

/* Телефоны */

@media (max-width: 520px) {
  .news-card {
    border-radius: 13px;
  }

  .news-card:hover {
    transform: none;
  }

  .news-card img {
    height: auto;
    aspect-ratio: 16 / 9;
  }

  .news-card__link h2 {
    margin: 17px 16px 9px;
    font-size: 16px;
    line-height: 1.45;
  }

  .news-card__link p {
    margin: 0 16px 14px;
    font-size: 13px;
    line-height: 1.6;
  }

  .news-card__meta {
    gap: 6px;
    margin: 0 16px 16px;
    font-size: 11px;
  }

  .news-card button {
    align-self: stretch;
    min-height: 44px;
    margin: 0 16px 16px;
    font-size: 13px;
  }
}

/* Очень маленькие экраны */

@media (max-width: 360px) {
  .news-card__link h2 {
    font-size: 15px;
  }

  .news-card__meta {
    font-size: 10px;
  }
}


</style>