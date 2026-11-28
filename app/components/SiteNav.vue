<script setup lang="ts">
import { site } from '../../shared/site'
</script>

<template>
  <header class="bar">
    <nav class="container" aria-label="Main">
      <NuxtLink to="/" class="brand">
        <img src="/icon.svg" alt="" class="icon" width="32" height="32">
        <span>{{ site.name }}</span>
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.bar {
  background: var(--color-surface);
  border-bottom: var(--border-width) solid var(--color-border);
  padding-block: var(--space-2);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--size-control);
  color: var(--color-text);
  font-size: var(--text-lg);
  font-weight: var(--weight-bold);
  text-decoration: none;
}

.icon {
  width: var(--size-icon);
  height: var(--size-icon);
}
</style>
