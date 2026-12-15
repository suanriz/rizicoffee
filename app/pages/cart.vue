<script lang="ts" setup>
import { useSeoMeta, definePageMeta } from '#imports'
import { computed, reactive, ref, watch, onMounted } from 'vue'
import type { UnwrapRef } from 'vue'

import type { CheckboxChangeEvent } from 'ant-design-vue/es/checkbox/interface'

import { useCartStore } from '@/stores/cartStore'
import type { GoodsListMailType } from '@/types'
import { EMAIL_TYPE } from '@/utils/constants'
import { sendEmail } from '@/utils/tool'

const isCheckoutModalShow = ref(false)
const cartStore = useCartStore()
const checkGroup = reactive({
  indeterminate: true,
  checkAll: false,
})
const cartData = computed(() => cartStore.items)

const onCheckAllChange = (e: CheckboxChangeEvent) => {
  const target = e.target as HTMLInputElement
  Object.assign(checkGroup, {
    checkAll: target.checked,
    indeterminate: false,
  })
  cartStore.checkAll(target.checked)
}

const renderPrice = () => {
  let totalPrice = 0
  let totalSale = 0
  cartData.value.forEach(good => {
    if (!good.checked) return
    totalPrice += good.price * (good?.count ?? 1)
    totalSale += (good.onSale || good.price) * (good?.count ?? 1)
  })
  return { totalPrice, totalSale }
}

const checkBoxStatus = (newValue: (boolean | undefined)[]) => {
  const checkAll = newValue.every(x => x)
  Object.assign(checkGroup, {
    indeterminate: !checkAll && newValue.some(x => x),
    checkAll: checkAll,
  })
}

const renderList = () => {
  let list = ''
  cartData.value.forEach((x, index) => {
    if (!x.checked) return
    list += `${index + 1}. ${x.name} x${x.count} NT$${(x.count ?? 1) * (x.onSale ?? x.price)}\n`
  })
  return list
}

const closeCheckoutModal = () => {
  isCheckoutModalShow.value = false
}

watch(() => cartData.value.map(x => x.checked), (newValue) => {
  checkBoxStatus(newValue)
})

onMounted(() => {
  requestIdleCallback?.(() => {
    checkBoxStatus(cartData.value.map(x => x.checked))
  })
})

useSeoMeta({
  title: '購物車',
  robots: 'noindex, nofollow'
})
definePageMeta({ title: '購物車', middleware: 'cart-auth' })
</script>

<template>
  <section class="contentWrap">
    <Divider title="購物車" />
    <div v-show="cartData.length > 0" class="p-[10px] font-[100] leading-[16px]">
      <a-checkbox
        v-model:checked="checkGroup.checkAll"
        :indeterminate="checkGroup.indeterminate"
        @change="onCheckAllChange"
      >
        Check all
      </a-checkbox>
    </div>
    <div
      v-if="cartData.length > 0"
      class="flex flex-col justify-start items-center border-y border-[var(--lightGray)] font-[100]"
    >
      <div
        v-for="good in cartData"
        :key="good.id"
        class="flex flex-col cartSm:flex-row justify-between cartSm:justify-center items-center not-first:border-t border-[var(--lightGray)] even:bg-[var(--cartLine)] hover:bg-[var(--mainGray)] w-full p-[10px]"
      >
        <div
          class="grow flex [@media_(max-width:255px)]:flex-wrap justify-start items-center gap-[10px] cartSm:mr-[10px] w-full"
        >
          <a-checkbox v-model:checked="good.checked" class="w-[20px] shrink-0" />
          <div class="flex grow justify-start items-center min-w-[77.88px] cart2Sm:w-full self-stretch">
            <span class="leading-[16px]">{{ good.name }}</span>
          </div>
        </div>
        <div
          class="shrink-2 flex flex-wrap cart2Sm:flex-nowrap justify-center cart2Sm:justify-end items-center gap-[10px] cart2Sm:pl-[30px] cartSm:pl-0 mt-[10px] cart2Sm:mt-0 w-full"
        >
          <div class="flex justify-center items-center text-center w-[90px]">
            <a-input-number
              v-model:value="good.count"
              class="font-sans"
              :min="1"
              :max="999"
              @change="value => cartStore.updateCount(good.id, Number(value))"
            />
          </div>
          <div class="flex flex-col justify-center items-center w-[66px]">
            <a-button @click="cartStore.remove(good.id)">
              刪除
            </a-button>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="noGood">
      還有沒商品資訊
      <MoreBtn link="/store" no-good-link>
        這裡有多種風味任您挑選
      </MoreBtn>
    </div>
    <div
      class="flex flex-col infoSm:flex-row flex-wrap justify-end gap-[10px] font-[100] p-[10px]"
    >
    </div>
  </section>
  <a-modal
    v-model:open="isCheckoutModalShow"
    title="以下是您選購的商品"
    cancel-text="取消"
    ok-text="購買"
    :closable="false"
    :keyboard="false"
    :mask-closable="false"
    @cancel="closeCheckoutModal"
    @ok=""
  >
    <ol>
      <li v-for="good in cartData.filter(x => x.checked)" :key="good.id">
        {{ `${good.name} x${good.count} NT$${(good.count ?? 1) * (good.onSale ?? good.price)}` }}
      </li>
    </ol>
    <br>
    <p class="text-right text-[var(--mainRed)]">
      結帳金額：NT$ {{ renderPrice().totalSale }}
    </p>
    <a-divider />
  </a-modal>
</template>
