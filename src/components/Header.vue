<script setup lang="ts">
import { computed } from 'vue'
import { useNewsStore } from '../stores/news.store'

const newsStore = useNewsStore()

const favoritesCount = computed(() => newsStore.favorites.length)
</script>

<template>
  <header class="header">
    <div class="header__container">
      <RouterLink to="/" class="logo">
        <span class="logo__icon">FN</span>
        <span class="logo__text">Fake News</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink to="/" class="nav__link">
          Главная
        </RouterLink>

        <RouterLink to="/news" class="nav__link">
          Новости
        </RouterLink>

        <RouterLink to="/favorites" class="nav__link">
          Избранное
          <span class="favorites-count">
          {{ favoritesCount }}
        </span>
        </RouterLink>
      </nav>

      <button class="menu-button" aria-label="Открыть меню">
        ☰
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #111827;
  border-bottom: 1px solid #1f2937;
}

.header__container {
  max-width: 1200px;
  height: 72px;
  margin: 0 auto;
  padding: 0 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;

  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 20px;
}

.logo__icon {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 38px;
  height: 38px;

  border-radius: 10px;
  background: #3b82f6;

  font-size: 14px;
  font-weight: 800;
}

.logo__text {
  white-space: nowrap;
}

.nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav__link {
  display: flex;
  align-items: center;
  gap: 8px;

  padding: 10px 16px;
  border-radius: 8px;

  color: #9ca3af;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;

  transition: 0.2s ease;
}

.nav__link:hover {
  color: #ffffff;
  background: #1f2937;
}

.nav__link.router-link-active {
  color: #ffffff;
  background: #2563eb;
}

.favorites-count {
  min-width: 20px;
  height: 20px;
  padding: 0 5px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 10px;
  background: #ffffff;
  color: #2563eb;

  font-size: 11px;
  font-weight: 700;
}

.menu-button {
  display: none;

  border: none;
  background: transparent;
  color: #ffffff;

  font-size: 26px;
  cursor: pointer;
}

@media (max-width: 700px) {
  .header__container {
    height: 64px;
    padding: 0 16px;
  }

  .logo__text {
    font-size: 18px;
  }

  .nav {
    display: none;
  }

  .menu-button {
    display: block;
  }
}
</style>