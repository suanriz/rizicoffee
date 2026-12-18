<script lang="ts" setup>
import { useSeoMeta, definePageMeta, useRoute } from '#imports'
import { computed, ref, watch } from 'vue'

import { useMenuList } from '@/composables/useMenu'

const route = useRoute()
const pageConfig = ref({
  current: 1,
  pageSize: 8,
})
const activeTab = ref(Number(route.query.type) || 0)
const queryParams = computed(() => ({
  type: activeTab.value,
  page: pageConfig.value.current,
  pageSize: pageConfig.value.pageSize
}))
const { data } = await useMenuList(queryParams, { writeShared: true })
const menuList = computed(() => data.value?.list || [])
const total = computed(() => data.value?.total || 0)

watch(() => route.query.type, (newType) => {
  activeTab.value = Number(newType) || 0
  pageConfig.value.current = 1
})

useSeoMeta({ title: '菜單列表', description: '查看各類咖啡豆、甜點與輕食的詳細介紹。' })
definePageMeta({
  title: '菜單列表',
  breadcrumb: [{ title: '門市菜單', to: '/menu' }],
})
</script>

<template>
  <section class="contentWrap">
    <Divider title="菜單列表" />
    <div class="flex flex-col md:flex-row">
      <div
        class="shopWrap"
        data-aos="fade-left"
        data-aos-duration="800"
        data-aos-easing="ease-in-sine"
      >
        <div class="shopItem">
          <GoodCard v-for="good in menuList" :key="good.name" :data="good" />
        </div>
        <a-pagination
          v-model:current="pageConfig.current"
          v-model:page-size="pageConfig.pageSize"
          :total="total"
          :show-size-changer="false"
        />
      </div>
    </div>
  </section>
</template>
