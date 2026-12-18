export function normalizeItem(raw, fallbackIndex = 0) {
  if (!raw || typeof raw !== 'object') {
    return { id: fallbackIndex + 1, title: 'Без названия', status: 'new', priority: 1 }
  }
  const title = raw.title === null || raw.title === undefined || String(raw.title).trim() === ''
    ? `Элемент #${raw.id ?? fallbackIndex + 1} (без заголовка)`
    : String(raw.title).trim()

  return {
    id: raw.id ?? fallbackIndex + 1,
    title,
    status: raw.status ?? (raw.active === true ? 'done' : 'new'),
    priority: Number(raw.priority ?? 1)
  }
}

export function filterItems(items, filter) {
  if (!Array.isArray(items)) return []
  if (!filter || filter === 'all') return items
  return items.filter(item => item.status === filter)
}
