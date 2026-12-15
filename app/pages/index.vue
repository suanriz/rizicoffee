<script setup lang="ts">
import { definePageMeta } from '#imports'
import { onMounted, ref } from 'vue'

const config = useRuntimeConfig()
const healthApi = `${config.public.apiBase}/api/health`
const healthResult = ref('載入中…')

onMounted(async () => {
  try {
    const response = await fetch(healthApi)
    const body = await response.text()
    healthResult.value = `HTTP ${response.status}\n${body}`
  } catch (error) {
    healthResult.value = error instanceof Error ? error.message : '請求失敗'
  }
})

definePageMeta({
  layout: false
})
</script>

<template>
  <Nav />
  <IndexCarousel />
  <main class="w-full flex flex-col flex-1">
    <div class="contentWrap mb-0">
      <section aria-label="健康檢查 API 測試" class="mb-6">
        <p>GET {{ healthApi }}</p>
        <pre class="whitespace-pre-wrap break-all">{{ healthResult }}</pre>
      </section>
      <IndexNews />
    </div>
  </main>
  <Footer />
</template>
