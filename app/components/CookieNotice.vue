<script setup lang="ts">
const { consent, loaded, managerOpen, load, save } = useCookieConsent()
onMounted(load)
</script>

<template>
  <section v-if="loaded && !consent" class="notice" aria-label="Cookie notice" data-test="notice">
    <div class="container">
      <p>
        This site sets no cookies. It uses browser storage only to work and to remember your choice.
        See the <NuxtLink to="/cookies">Cookie Policy</NuxtLink>.
      </p>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-test="notice-ok" @click="save(false)">Got it</button>
        <button type="button" class="btn" @click="managerOpen = true">Manage Cookies</button>
      </div>
    </div>
  </section>
</template>
