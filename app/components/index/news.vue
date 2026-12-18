<script lang="ts" setup>
import { ref, computed } from 'vue'

import { useNews } from '@/composables/useNews'

const query = ref({ page: 1, pageSize: 3, type: 0 })
const { data } = await useNews(query)
const newsData = computed(() => data.value.list)
</script>

<template>
  <section class="w-full aspect-[115/49]">
    <Divider title="最新消息" />
    {{ newsData }}
  </section>
</template>
