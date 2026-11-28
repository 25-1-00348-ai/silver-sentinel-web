<script setup lang="ts">
import { site } from '../../shared/site'

useHead({ title: site.name })
</script>

<template>
  <div class="prose">
    <h1>Live bus info, shared by riders</h1>
    <p>
      {{ site.name }} is a crowdsourced transit app that helps commuters know when a bus is coming,
      how much the fare is and how full it is. The pilot covers the Ormoc to Baybay corridor, in both
      directions.
    </p>
    <div class="card">
      <h2>Coming soon</h2>
      <p>Routes, schedules, fares and live information are not available on this website yet.</p>
    </div>
  </div>
</template>
