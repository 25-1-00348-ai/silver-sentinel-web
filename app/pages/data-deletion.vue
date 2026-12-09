<script setup lang="ts">
import { deletionMailto } from '../../shared/mailto'
import { site } from '../../shared/site'

definePageMeta({ layout: 'legal', title: 'Data Deletion' })

const mailto = deletionMailto(site)
</script>

<template>
  <p>
    You can ask us to delete your {{ site.name }} account and associated data. You do not need to sign in to
    this website to ask.
  </p>

  <h2>Request by email</h2>
  <ol>
    <li>Press the button below. It opens a prefilled message in your email app.</li>
    <li>Add the email address of the Google account you use with {{ site.name }}.</li>
    <li>Send it from that address, so we can confirm the account is yours.</li>
  </ol>
  <p>
    <a class="btn btn-primary" data-test="delete-email" :href="mailto">Email a deletion request</a>
  </p>
  <p>
    If nothing opens, write to {{ site.contactEmail }} with the subject
    “Delete my {{ site.name }} account and data”.
  </p>

  <h2>What happens next</h2>
  <ul>
    <li>Your account and data are deleted within 30 days of your request.</li>
    <li>Raw reports are deleted after 90 days in any case.</li>
    <li>The audit log of moderator and administrator actions is kept for 1 year.</li>
    <li>Statistics that do not name you are kept.</li>
  </ul>
  <p>
    Google Sign-In is not currently available through the website or Android app, so you may have no
    account to delete. The API and database are live; see the
    <NuxtLink to="/privacy">Privacy Policy</NuxtLink> for what the server records when its features are used.
  </p>

  <h2>Data in your browser</h2>
  <p>Your cookie choice is stored only on your device. Clear this site’s data in your browser to remove it.</p>
</template>
