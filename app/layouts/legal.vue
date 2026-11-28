<script setup lang="ts">
import { site } from '../../shared/site'

const route = useRoute()
const title = computed(() => String(route.meta.title ?? ''))
useHead({ title: () => `${title.value} · ${site.name}` })
</script>

<template>
  <SiteShell>
    <article class="prose">
      <h1>{{ title }}</h1>
      <p class="muted">Effective {{ site.effectiveDate }}</p>
      <slot />
      <h2>Contact</h2>
      <p>
        {{ site.operator }} runs {{ site.name }} at {{ site.url }}. Questions about this page:
        <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.
      </p>
    </article>
  </SiteShell>
</template>
