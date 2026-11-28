<script setup lang="ts">
import { useNewsStore } from '../stores/news.store'
import NewsCard from '../components/NewsCard.vue'

const newsStore = useNewsStore()
</script>

<template>
  <main class="favorites-page">
    <section class="favorites-header">
      <span class="favorites-label">ВАШЕ ЛИЧНОЕ ПРОСТРАНСТВО</span>

      <h1>Избранное</h1>

      <p>
        Здесь собраны новости, которые вы сохранили.
      </p>

      <div class="favorites-count">
        <span>{{ newsStore.favorites.length }}</span>
        {{ newsStore.favorites.length === 1 ? 'сохранённая новость' : 'сохранённых новостей' }}
      </div>
    </section>

    <section v-if="newsStore.favorites.length === 0" class="empty-state">
      <div class="empty-icon">♡</div>

      <h2>Пока здесь пусто</h2>

      <p>
        Сохраняйте интересные новости, нажимая на сердечко
        в карточке понравившейся публикации.
      </p>

      <RouterLink to="/news" class="browse-button">
        Перейти к новостям
        <span>→</span>
      </RouterLink>
    </section>

    <section v-else class="favorites-list">
      <NewsCard
        v-for="item in newsStore.favorites"
        :key="item.id"
        :news="item"
      />
    </section>
  </main>
</template>

<style scoped>

.favorites-page {
  display: flex;
  flex-direction: column;
  gap: 36px;
  min-width: 0;
}

.favorites-header {
  text-align: center;
  padding: 20px 0 0;
}

.favorites-label {
  color: #356ae6;
  font-size: 12px;
  font-weight: 750;
  letter-spacing: 1.8px;
}

.favorites-header h1 {
  margin: 12px 0;
  color: #172033;
  font-size: 42px;
  font-weight: 750;
  letter-spacing: -1.5px;
}

.favorites-header p {
  margin: 0;
  color: #64748b;
  font-size: 16px;
  line-height: 1.6;
}

.favorites-count {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  padding: 9px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  background: #ffffff;
  color: #64748b;
  font-size: 13px;
  font-weight: 600;
}

.favorites-count span {
  color: #356ae6;
  font-weight: 750;
}

.favorites-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  min-width: 0;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 65px 24px;
  border: 1px solid #e2e8f0;
  border-radius: 18px;
  background: #ffffff;
  text-align: center;
}

.empty-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #f1f5ff;
  color: #356ae6;
  font-size: 42px;
}

.empty-state h2 {
  margin: 22px 0 10px;
  color: #172033;
  font-size: 24px;
}

.empty-state p {
  max-width: 420px;
  margin: 0;
  color: #64748b;
  font-size: 15px;
  line-height: 1.7;
}

.browse-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 26px;
  padding: 13px 20px;
  border-radius: 10px;
  background: #356ae6;
  color: #ffffff;
  font-size: 14px;
  font-weight: 650;
  text-decoration: none;
  transition: background 0.2s ease;
}

.browse-button:hover {
  background: #2856c7;
}

/* Планшеты */
@media (max-width: 900px) {
  .favorites-list {
    gap: 20px;
  }

  .favorites-header h1 {
    font-size: 38px;
  }
}

/* Телефоны */
@media (max-width: 700px) {
  .favorites-page {
    gap: 28px;
  }

  .favorites-header {
    padding-top: 8px;
  }

  .favorites-header h1 {
    font-size: 32px;
    letter-spacing: -1px;
  }

  .favorites-header p {
    font-size: 14px;
  }

  .favorites-list {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .empty-state {
    padding: 45px 20px;
  }
}

/* Узкие телефоны */
@media (max-width: 380px) {
  .favorites-label {
    font-size: 10px;
    letter-spacing: 1.2px;
  }

  .favorites-header h1 {
    font-size: 28px;
  }

  .favorites-count {
    font-size: 12px;
    padding: 8px 12px;
  }

  .empty-state h2 {
    font-size: 21px;
  }

  .browse-button {
    width: 100%;
    padding: 12px;
    font-size: 13px;
  }
}

</style>