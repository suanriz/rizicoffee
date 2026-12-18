import { message } from 'ant-design-vue'

import type { CoffeeDetailType, GoodType } from '@/types'

export type CartItem = GoodType<CoffeeDetailType> & {
  count: number
  checked: boolean
}

type ApiResponse<T> = {
  status: 'success'
  data: T
}

export const useCart = () => {
  const items = useState<CartItem[]>('cart_items', () => [])
  const loading = useState<boolean>('cart_loading', () => false)

  const getRequestOptions = (tokenOverride?: string) => {
    const token = useCookie<string | null>('auth_token')
    const authToken = tokenOverride || token.value
    const config = useRuntimeConfig()
    return {
      token: authToken,
      apiBase: config.public.apiBase,
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
    }
  }

  const requireLogin = () => {
    const { token } = getRequestOptions()
    if (token) return true
    const { showLoginModal, loginRedirect } = useAuth()
    loginRedirect.value = null
    showLoginModal.value = true
    return false
  }

  const fetchCart = async (tokenOverride?: string) => {
    if (!tokenOverride && !requireLogin()) {
      items.value = []
      return
    }
    const { apiBase, headers } = getRequestOptions(tokenOverride)
    loading.value = true
    try {
      const response = await $fetch<ApiResponse<{ items: CartItem[] }>>(`${apiBase}/api/v1/cart`, { headers })
      items.value = response.data.items
    } finally {
      loading.value = false
    }
  }

  const add = async (item: GoodType<CoffeeDetailType>) => {
    if (!requireLogin()) return
    const { apiBase, headers } = getRequestOptions()
    await $fetch(`${apiBase}/api/v1/cart/items`, {
      method: 'POST',
      headers,
      body: { goodsId: item.id },
    })
    await fetchCart()
    message.success('已加入購物車')
  }

  const updateCount = async (goodsId: number, count: number) => {
    if (!requireLogin()) return
    const { apiBase, headers } = getRequestOptions()
    await $fetch(`${apiBase}/api/v1/cart/items/${goodsId}`, {
      method: 'PATCH',
      headers,
      body: { count },
    })
    const item = items.value.find(x => x.id === goodsId)
    if (item) item.count = count
  }

  const remove = async (goodsId: number) => {
    if (!requireLogin()) return
    const { apiBase, headers } = getRequestOptions()
    await $fetch(`${apiBase}/api/v1/cart/items/${goodsId}`, { method: 'DELETE', headers })
    items.value = items.value.filter(item => item.id !== goodsId)
  }

  const clear = () => { items.value = [] }
  const checkAll = (value: boolean) => items.value.forEach(item => { item.checked = value })
  const toggleChecked = (id: number) => {
    const target = items.value.find(item => item.id === id)
    if (target) target.checked = !target.checked
  }

  return { items, loading, fetchCart, add, updateCount, remove, clear, checkAll, toggleChecked }
}
