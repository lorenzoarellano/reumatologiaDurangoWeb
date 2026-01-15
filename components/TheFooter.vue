<template>
  <footer class="bg-primary text-white">
    <!-- Main Footer -->
    <div class="container-custom py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <!-- Logo & About -->
        <div class="lg:col-span-1">
          <img 
            src="/logo.webp" 
            alt="Dr. Edgar Hernández Vargas - Reumatólogo" 
            class="h-16 w-auto mb-6 brightness-0 invert object-contain"
          />
          <p class="text-white/80 font-opensans text-sm leading-relaxed mb-6">
            <strong class="text-white">Dr. Edgar Hernández Vargas</strong>, especialista en 
            <strong class="text-white">reumatología</strong> con amplia experiencia en el diagnóstico 
            y tratamiento de enfermedades reumáticas y autoinmunes en <strong class="text-white">Durango</strong>.
          </p>
          <!-- Social Media -->
          <div class="flex space-x-4">
            <a 
              href="https://www.facebook.com/people/Dr-Edgar-Hern%C3%A1ndez-Vargas-Reumatologo/100046933395173/"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Síguenos en Facebook"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a 
              href="https://www.instagram.com/dredgarhdezreuma"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Síguenos en Instagram"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
              </svg>
            </a>
            <a 
              href="https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-white/10 hover:bg-accent rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Ver perfil en Doctoralia"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="font-oswald text-lg font-semibold mb-6 text-white">Navegación</h4>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.href">
              <a 
                :href="link.href"
                class="text-white/80 hover:text-accent font-opensans text-sm transition-colors duration-300 inline-flex items-center"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h4 class="font-oswald text-lg font-semibold mb-6 text-white">Especialidades</h4>
          <ul class="space-y-3">
            <li v-for="service in services" :key="service">
              <span class="text-white/80 font-opensans text-sm inline-flex items-center">
                <svg class="w-4 h-4 mr-2 text-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ service }}
              </span>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="font-oswald text-lg font-semibold mb-6 text-white">Contacto</h4>
          <ul class="space-y-4">
            <li>
              <a 
                href="tel:+526181581199"
                class="text-white/80 hover:text-accent font-opensans text-sm transition-colors duration-300 inline-flex items-start"
              >
                <svg class="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                <span>
                  <strong class="text-white block">Teléfono Principal</strong>
                  618 158 1199
                </span>
              </a>
            </li>
            <li class="flex items-start">
              <svg class="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span class="text-white/80 font-opensans text-sm">
                <strong class="text-white block">Hospital San Jorge</strong>
                Av. Gral. Lázaro Cárdenas Sur 249, Durango
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Footer -->
    <div class="border-t border-white/10">
      <div class="container-custom py-6">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-white/60 font-opensans text-sm text-center md:text-left">
            © {{ currentYear }} Dr. Edgar Hernández Vargas. Todos los derechos reservados.
          </p>
          
          <!-- Legal Links -->
          <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
            <button 
              @click="openPrivacyModal"
              class="text-white/60 hover:text-accent transition-colors duration-300"
            >
              Política de Privacidad
            </button>
            <span class="text-white/30">|</span>
            <button 
              @click="openTermsModal"
              class="text-white/60 hover:text-accent transition-colors duration-300"
            >
              Términos y Condiciones
            </button>
            <span class="text-white/30">|</span>
            <button 
              @click="openCookiesModal"
              class="text-white/60 hover:text-accent transition-colors duration-300"
            >
              Aviso de Cookies
            </button>
          </div>

          <a 
            href="https://doctordigital.mx/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-white/60 hover:text-accent font-opensans text-sm transition-colors duration-300 inline-flex items-center"
          >
            Created by 👾 DoctorDigitalMx
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Acerca de', href: '#acerca' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Preguntas Frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' }
]

const services = [
  'Artritis Reumatoide',
  'Lupus Eritematoso',
  'Fibromialgia',
  'Osteoporosis',
  'Gota',
  'Espondilitis Anquilosante'
]

const openPrivacyModal = () => {
  const event = new CustomEvent('open-privacy-modal')
  window.dispatchEvent(event)
}

const openTermsModal = () => {
  const event = new CustomEvent('open-terms-modal')
  window.dispatchEvent(event)
}

const openCookiesModal = () => {
  const event = new CustomEvent('open-cookies-modal')
  window.dispatchEvent(event)
}
</script>
