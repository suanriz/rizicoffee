import { useCookie } from '#imports'
import { message } from 'ant-design-vue'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useAuth } from '@/composables/useAuth'
import { useCart } from '@/composables/useCart'
import type { CoffeeDetailType, GoodType } from '@/types'

vi.mock('ant-design-vue', () => ({ message: { success: vi.fn() } }))

const fetchMock = vi.fn()
vi.stubGlobal('$fetch', fetchMock)
vi.stubGlobal('useRuntimeConfig', () => ({ public: { apiBase: 'https://rizi-be.onrender.com' } }))

describe('useCart', () => {
  const mockItem: GoodType<CoffeeDetailType> = {
    id: 1,
    name: 'Coffee',
    price: 100,
    cover: 'coffee.jpg',
    link: '/store/1',
    category: 1,
    tag: [2],
    detail: {
      imgs: ['coffee.jpg'],
      features: { flavor: 'Bitter', flavorDetail: 'Dark Roast', roast: 'Dark', acidity: 'Low' },
      info: ['Test info'],
    },
  }
  const cartItem = { ...mockItem, count: 1, checked: true }

  beforeEach(() => {
    fetchMock.mockReset()
    vi.mocked(message.success).mockClear()
    useCookie<string | null>('auth_token').value = 'customer-token'
    useAuth().showLoginModal.value = false
  })

  it('fetches the authenticated customer cart', async () => {
    fetchMock.mockResolvedValue({ status: 'success', data: { items: [cartItem] } })
    const cart = useCart()
    cart.clear()
    await cart.fetchCart()
    expect(cart.items.value).toEqual([cartItem])
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/cart', {
      headers: { Authorization: 'Bearer customer-token' },
    })
  })

  it('can fetch the cart immediately with a newly issued login token', async () => {
    useCookie<string | null>('auth_token').value = null
    fetchMock.mockResolvedValue({ status: 'success', data: { items: [cartItem] } })
    const cart = useCart()
    cart.clear()

    await cart.fetchCart('new-login-token')

    expect(cart.items.value).toEqual([cartItem])
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/cart', {
      headers: { Authorization: 'Bearer new-login-token' },
    })
  })

  it('adds a product then refreshes the cart so duplicate counts come from the API', async () => {
    fetchMock
      .mockResolvedValueOnce({ status: 'success' })
      .mockResolvedValueOnce({ status: 'success', data: { items: [{ ...cartItem, count: 2 }] } })
    const cart = useCart()
    cart.clear()
    await cart.add(mockItem)
    expect(fetchMock).toHaveBeenNthCalledWith(1, '/api/v1/cart/items', {
      method: 'POST',
      headers: { Authorization: 'Bearer customer-token' },
      body: { goodsId: 1 },
    })
    expect(cart.items.value[0]?.count).toBe(2)
    expect(message.success).toHaveBeenCalledOnce()
  })

  it('updates a product quantity', async () => {
    fetchMock.mockResolvedValue({ status: 'success' })
    const cart = useCart()
    cart.items.value = [cartItem]
    await cart.updateCount(1, 3)
    expect(cart.items.value[0]?.count).toBe(3)
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/cart/items/1', {
      method: 'PATCH', headers: { Authorization: 'Bearer customer-token' }, body: { count: 3 },
    })
  })

  it('removes a product', async () => {
    fetchMock.mockResolvedValue({ status: 'success' })
    const cart = useCart()
    cart.items.value = [cartItem]
    await cart.remove(1)
    expect(cart.items.value).toEqual([])
    expect(fetchMock).toHaveBeenCalledWith('/api/v1/cart/items/1', {
      method: 'DELETE', headers: { Authorization: 'Bearer customer-token' },
    })
  })

  it('opens login instead of calling the API without a token', async () => {
    useCookie<string | null>('auth_token').value = null
    fetchMock.mockClear()
    const cart = useCart()
    await cart.add(mockItem)
    expect(useAuth().showLoginModal.value).toBe(true)
  })

  it('keeps selection state locally', () => {
    const cart = useCart()
    cart.items.value = [cartItem, { ...cartItem, id: 2 }]
    cart.checkAll(false)
    expect(cart.items.value.every(item => !item.checked)).toBe(true)
    cart.toggleChecked(1)
    expect(cart.items.value[0]?.checked).toBe(true)
  })
})
