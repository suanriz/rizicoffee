<script lang="ts" setup>
import { computed } from 'vue'

import { useCartStore } from '@/stores/cartStore'
import type { CakeDetailType, CoffeeDetailType, GoodType } from '@/types'

const props = defineProps<{ data: GoodType<CakeDetailType | CoffeeDetailType>, lcp?: boolean }>()
const { name, link, cover, price, onSale, tag } = props.data
const cartStore = useCartStore()
const isCoffee = computed(() => !Object.prototype.hasOwnProperty.call(props.data, 'indexImg'))
const productLink = computed(() => isCoffee.value ? `/store/${props.data.id}` : link)
</script>

<template>
  <div class="group w-full rounded-t-[10px] shadow-[0_0_2px_var(--deepGray),0_0_10px_var(--tagBG)] hover:shadow-[0_0_2px_var(--shadow),0_0_10px_var(--shadow)] hover:bg-[var(--tableTH)]">
    <NuxtLink :to="productLink" class="flex flex-col no-underline text-[var(--mainBlack)] h-full">
      <div class="flex flex-col flex-1 p-[5%_8%_7%] relative">
        <button
          v-if="isCoffee"
          dir="rtl"
          class="absolute bg-[var(--cardAddToCart)] text-[var(--mainWhite)] m-auto text-center text-base leading-[30px] tracking-[.5em] font-[500] p-0 border-0 bottom-full left-0 w-full h-[30px] indent-[-.5em] transition duration-[.5s] opacity-0 group-hover:opacity-100 hover:bg-[var(--cardAddToCartHover)]"
          @click.prevent="cartStore.add(data as GoodType<CoffeeDetailType>)"
        >
          加入購物車
        </button>
        {{ props.data }}
      </div>
    </NuxtLink>
  </div>
</template>
