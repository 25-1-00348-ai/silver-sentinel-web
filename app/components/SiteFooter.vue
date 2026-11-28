<script setup lang="ts">
import { site } from '../../shared/site'

const { managerOpen } = useCookieConsent()
const links = [
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
  { to: '/cookies', label: 'Cookies' },
  { to: '/data-deletion', label: 'Data Deletion' },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <nav aria-label="Legal">
        <ul class="links">
          <li v-for="link in links" :key="link.to">
            <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
          </li>
          <li>
            <button type="button" class="btn-link" data-test="manage-cookies" @click="managerOpen = true">
              Manage Cookies
            </button>
          </li>
        </ul>
      </nav>
      <p class="muted">© {{ site.copyrightYear }} {{ site.operator }}. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: var(--border-width) solid var(--color-border);
  padding-block: var(--space-5);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  padding: 0;
  list-style: none;
}
</style>
