<script setup lang="ts">
const items = [
  '~/img/DevPortfolioMockup.png',
  '~/img/DevPortfolioMockup.png',
  '~/img/DevPortfolioMockup.png',
  '~/img/DevPortfolioMockup.png',
  '~/img/DevPortfolioMockup.png',
  '~/img/DevPortfolioMockup.png'
]
</script>

<template>
  <UCarousel
    v-slot="{ item }"
    loop
    arrows
    dots
    :autoplay="{ delay: 4000 }"
    :items="items"
    :ui="{ item: 'basis-1/3' }"
  >
    <slot />
  </UCarousel>
</template>
