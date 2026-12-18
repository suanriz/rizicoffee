<script lang="ts" setup>
import { ref, computed } from 'vue'

import { useNews } from '@/composables/useNews'
import type { NewsModelType, NewsType } from '@/types'

const query = ref({ page: 1, pageSize: 3, type: 0 })
const { data } = await useNews(query)
const newsData = computed(() => data.value.list)
const modalConfig = ref<NewsModelType>({
  isOpen: false,
  list: [],
  data: {
    id: 0,
    title: '',
    introduction: '',
    img: '',
    type: 0
  }
})

const handleOpenModal = (article: NewsType) => {
  modalConfig.value.isOpen = true
  modalConfig.value.list = newsData.value
  modalConfig.value.data = article
}
</script>

<template>
  <section class="w-full aspect-[115/49]">
    <Divider title="最新消息" />
    {{ newsData }}
  </section>
  <NewsModal v-model="modalConfig" />
</template>
