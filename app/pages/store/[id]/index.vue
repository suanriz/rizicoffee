<script lang="ts" setup>
import { useSeoMeta, useRoute, definePageMeta } from '#imports'
import { computed } from 'vue'

import {
  useGoodsDetail,
  useGoodsSharedState,
  useGoodsList,
} from '@/composables/useGoods'

import { useCartStore } from '@/stores/cartStore'
import { useFavouriteStore } from '@/stores/favouriteStore'
import type { GoodType, CoffeeDetailType } from '@/types'
import { STORE_DETAIL_TYPE } from '@/utils/constants'

const route = useRoute()
const detailId = computed(() => Number(route.params.id))
const { data, status, error, refresh } = useGoodsDetail(detailId)
const { goodsList } = useGoodsSharedState()
const good = computed<GoodType<CoffeeDetailType> | '商品不存在'>(() => data.value?.id ? data.value : '商品不存在')
const favouriteStore = useFavouriteStore()
const cartStore = useCartStore()
const recommendParams = computed(() => ({
  category: typeof good.value === 'object' ? good.value.category : 0,
  page: 1,
  pageSize: 6
}))

const { data: recData } = await useGoodsList(recommendParams)
const recommendList = computed(() => {
  const currentId = detailId.value
  const list = recData.value?.list || goodsList.value
  return list
    .filter(x => x.id !== currentId)
    .slice(0, 4)
})

useSeoMeta({
  title: () =>
    typeof good.value === 'object' && good.value?.id
      ? good.value.name
      : '商品詳細資訊',
})
definePageMeta({
  breadcrumb: [{ title: '線上購物', to: '/store' }],
})
</script>

<template>
  <p v-if="status === 'idle' || status === 'pending'" role="status" class="contentWrap">
    商品載入中…
  </p>
  <p v-else-if="status === 'error' && error?.statusCode !== 404" class="contentWrap">
    商品載入失敗。
    <a-button @click="refresh()">
      重試
    </a-button>
  </p>
  <section v-else-if="typeof good === `object` && good?.id" class="contentWrap !mt-[30px]">
    {{good}}
  </section>
  <div v-else-if="typeof good === 'string'" class="noGood">
    商品不存在
    <MoreBtn link="/store" no-good-link>
      這裡有多種風味任您挑選
    </MoreBtn>
  </div>
</template>
