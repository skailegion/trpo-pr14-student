import { ref, computed, onMounted } from 'vue'
import brokenItems from '../data/broken_items.json'
import { normalizeItem, filterItems } from '../utils/itemsHelper'

export function useItems() {
  const items = ref([])
  const currentFilter = ref('all')
  const loading = ref(false)
  const error = ref('')
  const lastDurationMs = ref(0)

  const filteredItems = computed(() => filterItems(items.value, currentFilter.value))

  function loadItems(source = brokenItems) {
    const start = performance.now()
    items.value = Array.isArray(source) ? source.map((item, i) => normalizeItem(item, i)) : []
    lastDurationMs.value = +(performance.now() - start).toFixed(3)
  }

  function runBenchmark1000() {
    const big = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, title: `Нагрузка ${i + 1}`, active: i % 2 === 0 }))
    loadItems(big)
  }

  function setFilter(id) { currentFilter.value = id }

  function addItem(title, status = 'new', priority = 1) {
    const nextId = items.value.length ? Math.max(...items.value.map(i => i.id)) + 1 : 1
    items.value.unshift(normalizeItem({ id: nextId, title, status, priority }))
  }

  function removeItem(id) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function toggleStatus(id) {
    const order = ['new', 'doing', 'done']
    const target = items.value.find(item => item.id === id)
    if (target) target.status = order[(order.indexOf(target.status) + 1) % order.length]
  }

  onMounted(() => loadItems(brokenItems))

  return { items, currentFilter, loading, error, filteredItems, lastDurationMs, loadItems, runBenchmark1000, setFilter, addItem, removeItem, toggleStatus }
}
