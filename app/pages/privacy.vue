<script setup lang="ts">
import { serverRecords, thirdParties } from '../../shared/data-inventory'
import { site } from '../../shared/site'

definePageMeta({ layout: 'legal', title: 'Privacy Policy' })
</script>

<template>
  <p>
    This policy covers the {{ site.name }} website, Android app and server. {{ site.name }} is designed to
    follow the Data Privacy Act of 2012 (Republic Act No. 10173) of the Philippines.
  </p>

  <h2>What happens today</h2>
  <p>
    This website has no sign-in, forms, analytics or advertising, and it does not ask for your location.
    The website passes requests to its <code>/api</code> addresses, with your IP address and browser details,
    on to the {{ site.name }} server; its pages do not show information from the server yet. Our hosting
    provider processes technical request data to deliver the website and run the server, and your cookie choice stays in your browser so we do not ask again. If you
    email us, we receive your address and your message, and use them to answer you and handle your request.
  </p>

  <h2>What the server will record</h2>
  <p>When the server is available, you will be able to browse without signing in. It will record:</p>
  <section v-for="record in serverRecords" :key="record.title">
    <h3>{{ record.title }}</h3>
    <p>{{ record.items }}</p>
    <p class="muted">Retention: {{ record.retention }}</p>
  </section>

  <h2>Location</h2>
  <p>
    The Android app will read your phone’s location once, only when you submit a report, to check that you
    are within about 300 m of the stop or route. There is no continuous tracking, and your coordinates are
    not stored or logged. You can pick your stop from a list instead; the report is then marked as
    “location not verified”.
  </p>

  <h2>On your device</h2>
  <p>
    The Android app will keep recently viewed routes, stops and schedules for offline use, and may hold an
    unsent report for up to 5 minutes. For this website, see the
    <NuxtLink to="/cookies">Cookie Policy</NuxtLink>.
  </p>

  <h2>How we use it</h2>
  <ul>
    <li>To sign you in and keep your preferences and favorites.</li>
    <li>To show riders live arrival, occupancy and fare information.</li>
    <li>To limit spam and abuse, moderate reports and suspend people who repeatedly report false information.</li>
    <li>To produce basic statistics about how well the service works.</li>
    <li>To keep an audit record of what moderators and administrators do.</li>
  </ul>
  <p>
    At first sign-in you will see a consent screen and a plain-language privacy notice. We do not sell your
    data and we show no ads.
  </p>

  <h2>Automatic decisions</h2>
  <p>
    The server will give each contributor a trust weight that affects how much their reports count. It starts
    at 1, rises to at most 3 as others confirm your reports, and drops to 0 when a report is hidden as false.
    Three hidden reports in 30 days will suspend your account automatically until a moderator reviews it.
  </p>

  <h2>Who can see it</h2>
  <p>
    Reports show the bus or stop, never the reporter. A report is linked to an internal account identifier
    only to control abuse, and that link is never shown to other users. Moderators and administrators handle
    reports and accounts according to their role. Apps will reach the database only through our server.
  </p>

  <h2>Third parties</h2>
  <section v-for="party in thirdParties" :key="party.name">
    <h3>{{ party.name }}</h3>
    <p>{{ party.role }} {{ party.data }} {{ party.status }}</p>
    <p><a :href="party.policy" rel="noopener noreferrer">{{ party.name }} privacy policy</a></p>
  </section>
  <p>
    These providers may process data outside the Philippines.
  </p>

  <h2>Your rights</h2>
  <p>
    Under the Data Privacy Act you may ask to be informed about, access, correct, object to, block or erase
    your personal data, and to get a copy of it in a portable form. You may also claim damages where the law
    allows, and complain to the National Privacy Commission. To make a request, email us. To delete your
    account, see <NuxtLink to="/data-deletion">Data Deletion</NuxtLink>.
  </p>

  <h2>Changes</h2>
  <p>We update this page and its effective date when our practices change.</p>
</template>
