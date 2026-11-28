<script setup lang="ts">
import { browserStorage } from '../../shared/data-inventory'

definePageMeta({ layout: 'legal', title: 'Cookie Policy' })

const { managerOpen } = useCookieConsent()
</script>

<template>
  <p>
    This website sets no cookies. It uses your browser’s local and session storage, listed below.
    It has no analytics or advertising storage.
  </p>

  <h2>Browser storage keys</h2>
  <div class="table-wrap">
    <table class="table">
      <thead>
        <tr>
          <th scope="col">Key</th>
          <th scope="col">Type</th>
          <th scope="col">Set by</th>
          <th scope="col">Purpose</th>
          <th scope="col">How long</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="entry in browserStorage" :key="entry.key">
          <td><code>{{ entry.key }}</code></td>
          <td>{{ entry.type }}</td>
          <td>{{ entry.setBy }}</td>
          <td>{{ entry.purpose }}</td>
          <td>{{ entry.lifetime }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2>Your choice</h2>
  <p>
    The storage above is necessary. Nothing optional is used today. Your choice is saved only in this browser
    and is not sent to us. You can change it at any time, or clear this site’s data in your browser settings.
  </p>
  <p>
    <button type="button" class="btn" @click="managerOpen = true">Manage Cookies</button>
  </p>

  <h2>Third parties</h2>
  <p>
    The site loads no third-party scripts or fonts. Vercel hosts it and processes request data. See the
    <NuxtLink to="/privacy">Privacy Policy</NuxtLink> for all providers.
  </p>
</template>
