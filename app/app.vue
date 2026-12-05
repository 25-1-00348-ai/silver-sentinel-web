<script setup lang="ts">
import { pageHead } from '../shared/seo'

const route = useRoute()
useHead(computed(() => pageHead(route.path, String(route.meta.title ?? ''))))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
