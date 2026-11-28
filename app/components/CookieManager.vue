<script setup lang="ts">
const { consent, managerOpen, load, save } = useCookieConsent()
const dialog = ref<HTMLDialogElement>()
const optional = ref(false)

function sync(open: boolean) {
  const element = dialog.value
  if (!element) return
  if (open && !element.open) {
    load()
    optional.value = consent.value?.optional ?? false
    element.showModal()
  }
  else if (!open && element.open) {
    element.close()
  }
}

watch(managerOpen, sync)
onMounted(() => sync(managerOpen.value))
</script>

<template>
  <!-- @close also covers the Escape key. -->
  <dialog ref="dialog" class="dialog" aria-labelledby="cookie-title" @close="managerOpen = false">
    <h2 id="cookie-title">Manage Cookies</h2>
    <p>
      <label>
        <input type="checkbox" checked disabled>
        <strong>Necessary (always on)</strong>
      </label>
      <br>
      Keeps the site working and remembers your choice.
    </p>
    <p>
      <label>
        <input v-model="optional" type="checkbox" data-test="optional">
        <strong>Optional</strong>
      </label>
      <br>
      Nothing optional is used today: no analytics and no advertising. This records your preference.
    </p>
    <p><NuxtLink to="/cookies" @click="managerOpen = false">Read the Cookie Policy</NuxtLink></p>
    <div class="actions">
      <button type="button" class="btn btn-primary" data-test="save" @click="save(optional)">Save choice</button>
      <button type="button" class="btn" data-test="cancel" @click="managerOpen = false">Cancel</button>
    </div>
  </dialog>
</template>
