<script lang="ts" setup>
import { useRuntimeConfig } from '#imports'

import type { InfoDataType } from '@/types'
import {
  CONTACT_INFO,
} from '@/utils/constants'

</script>

<template>
  <footer class="w-full bg-[var(--mainGray)] text-[var(--mainTxt)] font-[300] text-[12px] leading-[12px] py-[20px]">
    <div class="px-[4%] m-auto max-w-[1280px]">
      <div class="flex flex-col md:flex-row items-center md:justify-between">
        <div class="max-w-[246px] aspect-[246/108]">
        </div>
        <div class="my-[3.4%] footerSm:mx-0 flex flex-col footerSm:flex-row justify-between items-center footerSm:items-end md:w-[60%] md:ml-[6%]">
          <div>
          </div>
          <div
            v-for="contactGroup in CONTACT_INFO"
            :key="JSON.stringify(contactGroup)"
            class="flex flex-col footer2Sm:flex-row footerSm:flex-col justify-center items-stretch footerSm:ml-[14px]"
          >
            <NuxtLink
              v-for="contact in contactGroup"
              :key="contact.name"
              :to="contact.link"
              class="!text-[var(--mainTxt)] hover:!text-[var(--mainRed)] no-underline tracking-[.08em] mt-[14px] mx-[6px] footerSm:mx-0 leading-[14px]"
            >
              {{ contact.name }}
            </NuxtLink>
          </div>
        </div>
      </div>
      <div class="flex flex-col-reverse md:flex-row items-center md:justify-between md:mt-[20px]">
        <div>
          <p class="mt-[14px] md:mt-0 text-center leading-[1.5em]">
            Copyright © {{ new Date().getFullYear() }} RIZI Company. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>
