<script setup lang="ts">
import { site } from '../../shared/site'

definePageMeta({ layout: 'legal', title: 'Terms of Use' })
</script>

<template>
  <p>By using {{ site.name }} you agree to these terms. If you do not agree, please do not use it.</p>

  <h2>The service</h2>
  <p>
    {{ site.name }} is a free service where riders share bus arrival, occupancy and fare information. The pilot
    covers only the Ormoc to Baybay corridor, in both directions. This website is for viewing information;
    reporting will be available only in the Android app. The service is still being built, and these terms
    describe features that are not available yet. {{ site.name }} does not sell tickets.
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
    You can browse without an account. To report, confirm, dispute, flag or save favorites, you will sign in
    with Google and accept the consent screen.
  </p>

  <h2>Reporting rules</h2>
  <ul>
    <li>Report only what you are seeing now.</li>
    <li>Do not submit false or abusive reports or spam, and do not fake your location.</li>
    <li>You may send one report per route and report type every 5 minutes, and 30 reports a day.</li>
    <li>
      A report is rejected if your phone is not within about 300 m of the stop or route. This check is skipped
      if you pick your stop from the list because your location is unavailable.
    </li>
    <li>A report held offline for more than 5 minutes is discarded.</li>
  </ul>

  <h2>Moderation and suspension</h2>
  <p>
    Reports publish immediately and are moderated afterwards. Moderators may keep, edit or hide reports and
    suspend or reinstate accounts. Three hidden reports in 30 days suspends your account until a moderator
    reviews it, and repeat spammers stay suspended. If you are suspended, you will see the reason and an email
    address for appeals.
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
