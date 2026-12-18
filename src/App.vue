<template>
  <div class="page">
    <header class="header"><div class="container header__inner">
      <strong>ТРПО · Практическая работа №14 (Оптимизация и тесты)</strong>
      <span>Показано: {{ filteredItems.length }} из {{ items.length }} ({{ lastDurationMs }} мс)</span>
    </div></header>
    <main class="container">
      <section class="panel">
        <FilterPanel :filters="filters" :current-filter="currentFilter" @change-filter="setFilter" />
        <div class="state-switcher">
          <button type="button" class="btn-mini" @click="loadItems()">broken_items.json</button>
          <button type="button" class="btn-mini" @click="runBenchmark1000()">Тест 1000 элементов</button>
        </div>
      </section>
      <section class="panel">
        <form class="add-form" @submit.prevent="handleSubmit">
          <div class="field">
            <input v-model.trim="newTitle" type="text" placeholder="Название новой задачи..." />
            <span v-if="formError" class="field-error">{{ formError }}</span>
          </div>
          <select v-model="newStatus"><option value="new">Новые</option><option value="doing">В работе</option><option value="done">Готово</option></select>
          <select v-model.number="newPriority"><option :value="1">Приоритет 1</option><option :value="2">Приоритет 2</option><option :value="3">Приоритет 3</option></select>
          <button type="submit" class="btn-primary">Добавить</button>
        </form>
      </section>
      <div v-if="filteredItems.length === 0" class="state-box">Список пуст.</div>
      <ItemList v-else :items="filteredItems" @remove="removeItem" @toggle-status="toggleStatus" />
    </main>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import { useItems } from './composables/useItems'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

const filters = [{ id: 'all', title: 'Все' }, { id: 'new', title: 'Новые' }, { id: 'doing', title: 'В работе' }, { id: 'done', title: 'Готово' }]
const { items, currentFilter, filteredItems, lastDurationMs, loadItems, runBenchmark1000, setFilter, addItem, removeItem, toggleStatus } = useItems()
const newTitle = ref(''), newStatus = ref('new'), newPriority = ref(1), formError = ref('')

function handleSubmit() {
  if (!newTitle.value || newTitle.value.length < 3) { formError.value = 'Минимум 3 символа.'; return }
  formError.value = ''
  addItem(newTitle.value, newStatus.value, newPriority.value)
  newTitle.value = ''
}
</script>
<style>
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; background: #f5f7fb; color: #1f2937; }
.container { max-width: 1100px; margin: 0 auto; padding: 20px 16px; }
.header { background: #111827; color: #fff; }
.header__inner { display: flex; justify-content: space-between; align-items: center; }
.panel { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; margin-bottom: 16px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; }
.filters, .state-switcher { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.filter-btn, .btn-mini, .btn-secondary, .btn-danger, .btn-primary { padding: 8px 14px; border-radius: 8px; border: 1px solid #d1d5db; background: #fff; cursor: pointer; font: inherit; }
.filter-btn.active, .btn-primary { background: #315efb; color: #fff; border-color: #315efb; }
.btn-danger { color: #dc2626; border-color: #fecaca; }
.btn-mini { padding: 4px 10px; font-size: 13px; }
.add-form { display: flex; flex-wrap: wrap; gap: 10px; width: 100%; align-items: flex-start; }
.field { flex: 1 1 240px; display: flex; flex-direction: column; }
input, select { padding: 8px 12px; border: 1px solid #d1d5db; border-radius: 8px; font: inherit; }
.field-error { color: #dc2626; font-size: 13px; margin-top: 4px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
.card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; }
.card__top { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px; }
.badge { background: #eef2ff; color: #315efb; padding: 2px 8px; border-radius: 99px; font-weight: 600; }
.card__actions { display: flex; gap: 8px; margin-top: 12px; }
.state-box { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 32px; text-align: center; }
</style>
