<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div 
      v-if="isVisible"
      class="fixed bottom-0 left-0 right-0 z-50 bg-primary text-white p-4 shadow-2xl"
    >
      <div class="container-custom">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="flex items-start gap-3 flex-1">
            <svg class="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <p class="text-sm font-opensans">
              Utilizamos cookies para mejorar tu experiencia en nuestro sitio web. Al continuar navegando, aceptas nuestra 
              <button @click="openCookiesModal" class="underline hover:text-accent transition-colors">política de cookies</button>.
            </p>
          </div>
          <div class="flex items-center gap-3">
            <button 
              @click="acceptCookies"
              class="px-6 py-2 bg-accent hover:bg-accent-600 text-white font-oswald font-medium rounded-lg transition-all duration-300"
            >
              Aceptar
            </button>
            <button 
              @click="declineCookies"
              class="px-6 py-2 bg-white/10 hover:bg-white/20 text-white font-oswald font-medium rounded-lg transition-all duration-300"
            >
              Rechazar
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const isVisible = ref(false)

const checkCookieConsent = () => {
  if (typeof window !== 'undefined') {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      isVisible.value = true
    }
  }
}

const acceptCookies = () => {
  localStorage.setItem('cookie-consent', 'accepted')
  isVisible.value = false
}

const declineCookies = () => {
  localStorage.setItem('cookie-consent', 'declined')
  isVisible.value = false
}

const openCookiesModal = () => {
  const event = new CustomEvent('open-cookies-modal')
  window.dispatchEvent(event)
}

onMounted(() => {
  setTimeout(() => {
    checkCookieConsent()
  }, 1000)
})
</script>
