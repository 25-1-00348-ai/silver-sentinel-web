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
    This website has no sign-in, user-submission forms, analytics or advertising, and it does not ask for
    your location. It provides project and policy pages and an API proxy, but no transit-browsing screens.
    The API proxy passes your requests, with your IP address and browser details, on to the {{ site.name }}
    server. The Android app currently supports guest browsing of routes, stops, schedules and fares. Vercel
    hosts the website and API and processes technical request data to serve them. Your cookie choice stays in your
    browser and is not sent to us. If you email us, we receive your address and message to answer you and
    handle your request.
  </p>

  <h2>What the server records</h2>
  <p>
    The API and database are live. When the relevant API features are used, the server records the
    information below. Sign-in and contribution are not currently available through the website or Android
    app.
  </p>
  <section v-for="record in serverRecords" :key="record.title">
    <h3>{{ record.title }}</h3>
    <p>{{ record.items }}</p>
    <p class="muted">Retention: {{ record.retention }}</p>
  </section>

  <h2>Location</h2>
  <p>
    When a report includes coordinates, the API uses them to check that the location reading is accurate
    within 50 m and within about 300 m of a stop on the route. Coordinates are not stored or logged; the
    report records only whether the location was verified. A report can instead identify a stop selected
    from a list and is then marked “location not verified”. The current Android app does not request
    location or submit reports.
  </p>

  <h2>On your device</h2>
  <p>
    The Android app does not currently cache transit data for offline use or queue reports. For browser
    storage used by this website, see the <NuxtLink to="/cookies">Cookie Policy</NuxtLink>.
  </p>

  <h2>How we use it</h2>
  <ul>
    <li>To manage accounts, consent, language preferences and saved favorites when those features are used.</li>
    <li>To provide route, schedule, fare and live information through the API.</li>
    <li>To limit spam and abuse, moderate reports and suspend repeat offenders when contribution features are used.</li>
    <li>To produce basic service statistics and keep an audit record of moderator and administrator actions.</li>
  </ul>
  <p>
    The API requires consent before accepting reports or responses. These sign-in and contribution flows are
    not currently available through the apps. We do not sell your data and this website shows no ads.
  </p>

  <h2>Automatic decisions</h2>
  <p>
    The server assigns contributors a trust weight that affects how much their reports count. It starts at
    1, rises to at most 3 as others confirm reports, and drops to 0 when a report is hidden as false. Three
    hidden reports in 30 days suspend an account automatically until a moderator reviews it.
  </p>

  <h2>Who can see it</h2>
  <p>
    Reports show the bus or stop, never the reporter. A report is linked to an internal account identifier
    only to control abuse, and that link is never shown to other users. Moderators and administrators handle
    reports and accounts according to their role. The website and Android app access the database only
    through our server.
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
