<script setup lang="ts">
import { site } from '../../shared/site'

definePageMeta({ layout: 'legal', title: 'Terms of Use' })
</script>

<template>
  <p>By using {{ site.name }} you agree to these terms. If you do not agree, please do not use it.</p>

  <h2>The service</h2>
  <p>
    {{ site.name }} is a free service for bus routes, schedules, fares and rider-reported arrival and occupancy
    information. The pilot covers only the Ormoc to Baybay corridor, in both directions. This website
    currently provides project and policy pages, not transit-browsing screens. The Android app supports
    guest browsing of routes, stops, schedules and fares. Sign-in, reporting and other signed-in features are not currently available through the apps.
    {{ site.name }} does not sell tickets.
  </p>

  <h2>Information may be wrong</h2>
  <p>
    Information comes from riders and from schedules and fares entered by administrators, not from bus
    operators’ systems. It can be wrong, late or out of date. Check the age, confidence and status shown with
    each entry, and do not rely on it where being wrong could cause you harm or loss. As far as the law
    allows, the service is provided as is, without warranties.
  </p>

  <h2>Accounts</h2>
  <p>
    You can browse in the Android app without an account. Google Sign-In and signed-in features are not
    currently available through the website or Android app. If these features become available, you will
    need to sign in and accept the privacy notice before contributing.
  </p>

  <h2>Reporting rules</h2>
  <p>When reporting is available through the app, the API applies these rules:</p>
  <ul>
    <li>Report only what you are seeing now.</li>
    <li>Do not submit false or abusive reports or spam, and do not fake your location.</li>
    <li>You may send one report per route and report type every 5 minutes, and 30 reports a day.</li>
    <li>
      A report is rejected if your phone’s location reading is not accurate to within 50 m, or if your phone
      is not within about 300 m of a stop on the route. These checks are skipped if you pick your stop from
      the list because your location is unavailable.
    </li>
    <li>A report held offline for more than 5 minutes is discarded.</li>
  </ul>

  <h2>Moderation and suspension</h2>
  <p>
    The API publishes reports immediately for post-submission moderation. Moderators may keep, edit or hide
    reports and suspend or reinstate accounts. Three hidden reports in 30 days suspend an account until a
    moderator reviews it, and repeat spammers stay suspended. If these features are enabled for your
    account, you will see the suspension reason and an email address for appeals.
  </p>

  <h2>Ending your use</h2>
  <p>
    You can stop using {{ site.name }} at any time and ask us to
    <NuxtLink to="/data-deletion">delete your account and data</NuxtLink>.
  </p>

  <h2>Privacy</h2>
  <p>See the <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.</p>

  <h2>Changes</h2>
  <p>We may update these terms. The effective date above shows the current version.</p>
</template>
