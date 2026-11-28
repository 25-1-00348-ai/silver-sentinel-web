<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.status === 404)
useHead({ title: () => (notFound.value ? 'Page not found' : 'Something went wrong') })
</script>

<template>
  <SiteShell>
    <h1>{{ notFound ? 'Page not found' : 'Something went wrong' }}</h1>
    <p>{{ notFound ? 'There is no page at this address.' : 'Please try again.' }}</p>
    <p><a href="/">Go to the home page</a></p>
  </SiteShell>
</template>
