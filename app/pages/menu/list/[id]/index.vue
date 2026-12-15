<script lang="ts" setup>
import { useSeoMeta, useRoute, definePageMeta } from '#imports'
import { computed } from 'vue'

import {
  useMenuDetail,
  useMenuSharedState,
  useMenuList,
} from '@/composables/useMenu'
import type { GoodType, CakeDetailType } from '@/types'
import { GOOD_DETAIL_TYPE } from '@/utils/constants'

const route = useRoute()
const detailId = computed(() => Number(route.params.id))
const { data } = await useMenuDetail(detailId)
const { menuList } = useMenuSharedState()
const cake = computed<GoodType<CakeDetailType> | '商品不存在'>(() => data.value?.id ? data.value : '商品不存在')
const recommendParams = computed(() => ({
  type: typeof cake.value === 'object' ? cake.value.type : 0,
  page: 1,
  pageSize: 6
}))
const { data: recData } = await useMenuList(recommendParams)
const recommendList = computed(() => {
  const currentId = detailId.value
  const list = recData.value?.list || menuList.value
  return list
    .filter(x => x.id !== currentId)
    .slice(0, 4)
})

useSeoMeta({ title: () => typeof cake.value === 'object' && cake.value?.id ? cake.value.name : '商品不存在' })
definePageMeta({
  breadcrumb: [
    { title: '門市菜單', to: '/menu' },
    { title: '菜單列表', to: '/menu/list' },
  ]
})
</script>

<template>
  <section v-if="typeof cake === `object` && cake?.id" class="contentWrap !mt-[30px]">
    {{cake}}
  </section>
  <div v-if="typeof cake === 'string'" class="noGood">
    商品不存在
    <MoreBtn link="/menu/list" no-good-link>
      看看其他店內限定販售的商品
    </MoreBtn>
  </div>
</template>

<style scoped>
table th {
  background-color: var(--tableTH);
}

table td,
table th {
  border: 1px solid var(--deepGray);
  font-size: 16px;
  font-weight: 100;
  letter-spacing: 0.04em;
  color: var(--mainTxt);
  padding: 13px;
  text-align: center;
  margin-left: 40px;
}
</style>
