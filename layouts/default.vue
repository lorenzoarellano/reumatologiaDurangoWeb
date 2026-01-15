<template>
  <div class="min-h-screen flex flex-col">
    <!-- Skip to Content - Accessibility -->
    <a 
      href="#main-content" 
      class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:outline-none"
    >
      Saltar al contenido principal
    </a>

    <!-- Cookie Banner -->
    <CookieBanner />
    
    <!-- Header -->
    <TheHeader />

    <!-- Breadcrumbs - SEO -->
    <nav 
      v-if="showBreadcrumbs" 
      aria-label="Breadcrumb" 
      class="bg-gray-100 py-2 hidden md:block"
    >
      <div class="container-custom">
        <ol class="flex items-center space-x-2 text-sm font-opensans">
          <li>
            <a href="#inicio" class="text-gray-500 hover:text-primary transition-colors">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
              </svg>
            </a>
          </li>
          <li class="flex items-center">
            <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
            </svg>
            <span class="ml-2 text-primary font-medium">{{ currentSection }}</span>
          </li>
        </ol>
      </div>
    </nav>
    
    <!-- Main Content -->
    <main id="main-content" class="flex-grow">
      <slot />
    </main>
    
    <!-- Footer -->
    <TheFooter />
    
    <!-- Floating WhatsApp Button -->
    <WhatsAppButton />
    
    <!-- Modals -->
    <PrivacyModal />
    <TermsModal />
    <CookiesModal />
  </div>
</template>

<script setup lang="ts">
// Default layout for the application

// Breadcrumbs logic
const showBreadcrumbs = ref(false)
const currentSection = ref('Inicio')

const sectionNames: Record<string, string> = {
  '#inicio': 'Inicio',
  '#acerca': 'Sobre el Doctor',
  '#servicios': 'Servicios',
  '#testimonios': 'Testimonios',
  '#faq': 'Preguntas Frecuentes',
  '#contacto': 'Contacto'
}

onMounted(() => {
  const updateBreadcrumb = () => {
    const hash = window.location.hash || '#inicio'
    currentSection.value = sectionNames[hash] || 'Inicio'
    showBreadcrumbs.value = hash !== '#inicio' && hash !== ''
  }

  updateBreadcrumb()
  window.addEventListener('hashchange', updateBreadcrumb)

  // Intersection Observer for automatic breadcrumb updates
  const sections = document.querySelectorAll('section[id]')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = `#${entry.target.id}`
        currentSection.value = sectionNames[id] || 'Inicio'
        showBreadcrumbs.value = id !== '#inicio'
      }
    })
  }, { threshold: 0.3 })

  sections.forEach((section) => observer.observe(section))
})
</script>
