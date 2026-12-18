import { describe, it, expect } from 'vitest'
import { normalizeItem, filterItems } from '../src/utils/itemsHelper'
import brokenItems from '../src/data/broken_items.json'

describe('itemsHelper audit tests', () => {
  it('B04: безопасно нормализует записи с отсутствующим или null title', () => {
    const normalized = brokenItems.map((item, i) => normalizeItem(item, i))
    expect(normalized).toHaveLength(3)
    expect(normalized[1].title).toContain('без заголовка')
    expect(normalized[2].title).toContain('без заголовка')
  })

  it('корректно фильтрует элементы по статусу', () => {
    const list = [{ id: 1, status: 'new' }, { id: 2, status: 'done' }]
    expect(filterItems(list, 'done')).toHaveLength(1)
    expect(filterItems(list, 'all')).toHaveLength(2)
  })

  it('не падает при передаче пустого или некорректного списка', () => {
    expect(filterItems(null, 'new')).toEqual([])
    expect(filterItems([], 'done')).toEqual([])
  })
})
