import { defineStore } from 'pinia'
import type { News } from '../types/news'
import axios from 'axios'

export const useNewsStore = defineStore('news', {
    state: () => ({
    news: [] as News[],
    favorites: [] as News[],
    isLoading: false,
    error: '',
    }),

    actions: {
addToFavorites(news: News) {
  const alreadyExists = this.favorites.some(
    (item) => item.id === news.id
  )

  if (!alreadyExists) {
    this.favorites.push(news)
    this.saveFavorites()
  }
},
async fetchNews() {
  this.isLoading = true
  this.error = ''

  try {
    const response = await axios.get(
      'https://newsapi.org/v2/top-headlines',
      {
        params: {
          apiKey: import.meta.env.VITE_NEWS_API_KEY,
          country: 'us',
          pageSize: 20,
        },
      }
    )

    this.news = response.data.articles.map((article: any, index: number) => ({
      id: index + 1,
      title: article.title,
      description: article.description || 'Описание отсутствует',
      url: article.url,
      imageUrl: article.urlToImage || 'https://picsum.photos/400/250',
      publishedAt: article.publishedAt,
      source: article.source.name,
    }))
  } catch {
    this.error = 'Не удалось загрузить новости'
  } finally {
    this.isLoading = false
  }
},

loadFavorites() {
  const savedFavorites = localStorage.getItem('favorites')

  if (savedFavorites) {
    this.favorites = JSON.parse(savedFavorites) as News[]
  }
},

saveFavorites() {
  localStorage.setItem('favorites', JSON.stringify(this.favorites))
},

async searchNews(query: string) {
  if (!query.trim()) {
    await this.fetchNews()
    return
  }

  this.isLoading = true
  this.error = ''

  try {
    const response = await axios.get(
      'https://newsapi.org/v2/everything',
      {
        params: {
          apiKey: import.meta.env.VITE_NEWS_API_KEY,
          q: query,
          sortBy: 'publishedAt',
          pageSize: 20,
        },
      }
    )

    this.news = response.data.articles.map((article: any, index: number) => ({
      id: index + 1,
      title: article.title,
      description: article.description || 'Описание отсутствует',
      url: article.url,
      imageUrl: article.urlToImage || 'https://picsum.photos/400/250',
      publishedAt: article.publishedAt,
      source: article.source.name,
    }))
  } catch {
    this.error = 'Не удалось выполнить поиск новостей'
  } finally {
    this.isLoading = false
  }
},

    removeFromFavorites(id: number) {
  this.favorites = this.favorites.filter(
    (item) => item.id !== id
  )

  this.saveFavorites()
},
  },
})
