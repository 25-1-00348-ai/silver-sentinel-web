<template>
  <div class="shell">
    <a class="skip" href="#main">Skip to content</a>
    <SiteNav />
    <main id="main" class="container main">
      <slot />
    </main>
    <SiteFooter />
    <CookieNotice />
    <CookieManager />
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main {
  flex: 1;
  padding-block: var(--space-6);
}

.skip {
  position: absolute;
  left: -100vw;
}

.skip:focus {
  left: var(--space-4);
  top: var(--space-2);
  background: var(--color-surface);
  padding: var(--space-2);
}
</style>
