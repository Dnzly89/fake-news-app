
<script setup lang="ts">
import { useNewsStore } from '../stores/news.store'
import { onMounted, ref } from 'vue'
import NewsCard from '../components/NewsCard.vue'

const newsStore = useNewsStore()
const categories = [
  { name: 'Все новости', query: '' },
  { name: 'Технологии', query: 'technology' },
  { name: 'Бизнес', query: 'business' },
  { name: 'Спорт', query: 'sports' },
  { name: 'Здоровье', query: 'health' },
  { name: 'Наука', query: 'science' },
]
const searchQuery = ref('')
const activeCategory = ref('')

const selectCategory = (category: { name: string; query: string }) => {
  activeCategory.value = category.query

  if (category.query) {
    newsStore.searchNews(category.query)
  } else {
    newsStore.fetchNews()
  }

  searchQuery.value = ''
}

const handleSearch = () => {
  if (!searchQuery.value.trim()) return

  activeCategory.value = ''
  newsStore.searchNews(searchQuery.value)
}

const clearSearch = () => {
  searchQuery.value = ''
  activeCategory.value = ''
  newsStore.fetchNews()
}

onMounted(() => {
  if (newsStore.news.length === 0) {
    newsStore.fetchNews()
  }
})
</script>

<template>
  <section class="news-page">
    <div class="news-header">
      <span class="news-label">БУДЬТЕ В КУРСЕ СОБЫТИЙ</span>
      <h1>Новости</h1>
<div class="categories">
  <button
    v-for="category in categories"
    :key="category.name"
    :class="{ 'is-active': activeCategory === category.query }"
    @click="selectCategory(category)"
  >
    {{ category.name }}
  </button>
</div>
      <p>Самые интересные события со всего мира</p>
    </div>

    <form class="search-form" @submit.prevent="handleSearch">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Найти новости..."
      />

      <button type="submit" :disabled="newsStore.isLoading">
        Найти
      </button>

      <button
        v-if="searchQuery"
        type="button"
        class="clear-button"
        @click="clearSearch"
      >
        Очистить
      </button>
    </form>


    <p v-if="newsStore.isLoading" class="status">
      Загружаем новости...
    </p>

    <p v-else-if="newsStore.error" class="status error">
      {{ newsStore.error }}
    </p>

    <div
      v-else-if="newsStore.news.length"
      class="news-list"
    >
      <NewsCard
        v-for="item in newsStore.news"
        :key="item.id"
        :news="item"
      />
    </div>

    <p v-else class="status">
      Новости не найдены.
    </p>
  </section>
</template>

<style scoped>

.news-page {
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
}

.news-header {
  text-align: center;
  padding: 20px 0 4px;
}

.news-header h1 {
  margin: 12px 0;
  color: #172033;
  font-size: 42px;
  font-weight: 750;
  letter-spacing: -1.5px;
}

.news-header p {
  margin: 18px 0 0;
  color: #64748b;
  font-size: 17px;
}

.news-label {
  color: #356ae6;
  font-size: 12px;
  font-weight: 750;
  letter-spacing: 1.8px;
}

/* Категории */

.categories {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin: 28px 0;
}

.categories button {
  flex-shrink: 0;
  padding: 11px 20px;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  background: #ffffff;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.categories button:hover {
  border-color: #356ae6;
  color: #356ae6;
  background: #f1f5ff;
}

.categories button.is-active {
  border-color: #356ae6;
  background: #356ae6;
  color: #ffffff;
}

.categories button:focus-visible {
  outline: 3px solid #bfceff;
  outline-offset: 3px;
}

/* Поиск */

.search-form {
  display: flex;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.search-form input {
  flex: 1;
  min-width: 0;
  padding: 16px 20px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  outline: none;
  background: #ffffff;
  color: #172033;
  font-size: 15px;
  transition: 0.2s ease;
}

.search-form input::placeholder {
  color: #94a3b8;
}

.search-form input:focus {
  border-color: #356ae6;
  box-shadow: 0 0 0 4px rgba(53, 106, 230, 0.1);
}

.search-form button {
  flex-shrink: 0;
  min-height: 48px;
  padding: 14px 28px;
  border: 1px solid #356ae6;
  border-radius: 12px;
  background: #356ae6;
  color: #ffffff;
  font-weight: 650;
  cursor: pointer;
  transition: 0.2s ease;
}

.search-form button:hover:not(:disabled) {
  background: #2856c7;
  border-color: #2856c7;
}

.search-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.search-form .clear-button {
  border-color: #e2e8f0;
  background: #ffffff;
  color: #475569;
}

.search-form .clear-button:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

/* Сетка новостей */

.news-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
}

.status {
  padding: 40px 20px;
  text-align: center;
  color: #64748b;
  font-size: 16px;
}

.status.error {
  color: #dc2626;
}

/* Планшеты */

@media (max-width: 900px) {
  .news-page {
    gap: 24px;
  }

  .news-list {
    gap: 20px;
  }

  .categories {
    gap: 8px;
    margin: 22px 0;
  }

  .categories button {
    padding: 10px 16px;
  }
}

/* Телефоны */

@media (max-width: 600px) {
  .news-header {
    padding-top: 8px;
  }

  .news-header h1 {
    font-size: 34px;
    letter-spacing: -1px;
  }

  .news-header p {
    margin-top: 12px;
    font-size: 14px;
  }

  .news-label {
    font-size: 10px;
    letter-spacing: 1.3px;
  }

  .categories {
    justify-content: flex-start;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
    margin: 20px -16px;
    padding: 4px 16px 12px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .categories::-webkit-scrollbar {
    display: none;
  }

  .categories button {
    padding: 10px 16px;
    font-size: 13px;
    white-space: nowrap;
  }

  .search-form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .search-form input {
    grid-column: 1 / -1;
    width: 100%;
    min-height: 48px;
    padding: 13px 15px;
  }

  .search-form button {
    width: 100%;
    padding: 12px 10px;
    font-size: 13px;
  }

  .news-list {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

/* Очень маленькие телефоны */

@media (max-width: 360px) {
  .news-header h1 {
    font-size: 30px;
  }

  .search-form {
    gap: 8px;
  }

  .search-form button {
    font-size: 12px;
  }
}

</style>
