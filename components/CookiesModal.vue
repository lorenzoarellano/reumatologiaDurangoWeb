<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div 
        v-if="isOpen"
        class="fixed inset-0 z-[100] flex items-center justify-center p-4"
        @click.self="closeModal"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
        
        <!-- Modal Content -->
        <div 
          class="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden animate-scale-in"
        >
          <!-- Header -->
          <div class="sticky top-0 bg-primary text-white px-6 py-4 flex items-center justify-between">
            <h2 class="text-xl font-oswald font-semibold">Aviso de Cookies</h2>
            <button 
              @click="closeModal"
              class="p-2 hover:bg-white/10 rounded-full transition-colors duration-300"
              aria-label="Cerrar modal"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <!-- Body -->
          <div class="p-6 overflow-y-auto max-h-[calc(90vh-120px)] prose prose-sm max-w-none">
            <p class="text-gray-600 mb-4"><strong>Última actualización:</strong> {{ currentDate }}</p>
            
            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">¿Qué son las Cookies?</h3>
            <p class="text-gray-700 mb-4">
              Las <strong>cookies</strong> son pequeños archivos de texto que se almacenan en su dispositivo cuando 
              visita un sitio web. Estas nos ayudan a mejorar su experiencia de navegación y a entender cómo 
              interactúa con nuestro sitio.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Tipos de Cookies que Utilizamos</h3>
            
            <h4 class="font-semibold text-gray-800 mt-4 mb-2">1. Cookies Esenciales</h4>
            <p class="text-gray-700 mb-4">
              Son necesarias para el funcionamiento básico del sitio web. Sin estas cookies, el sitio no puede 
              funcionar correctamente. Incluyen cookies para:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Mantener su sesión de navegación</li>
              <li>Recordar sus preferencias de cookies</li>
              <li>Garantizar la seguridad del sitio</li>
            </ul>

            <h4 class="font-semibold text-gray-800 mt-4 mb-2">2. Cookies de Análisis</h4>
            <p class="text-gray-700 mb-4">
              Nos ayudan a entender cómo los visitantes interactúan con nuestro sitio web, proporcionando 
              información sobre las páginas visitadas, el tiempo de permanencia y posibles errores.
            </p>

            <h4 class="font-semibold text-gray-800 mt-4 mb-2">3. Cookies de Funcionalidad</h4>
            <p class="text-gray-700 mb-4">
              Permiten que el sitio recuerde sus elecciones (como su idioma preferido) para proporcionar 
              una experiencia más personalizada.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Cookies de Terceros</h3>
            <p class="text-gray-700 mb-4">
              Nuestro sitio puede incluir servicios de terceros que establecen sus propias cookies:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Google Maps:</strong> Para mostrar la ubicación de nuestros consultorios</li>
              <li><strong>Google Fonts:</strong> Para cargar las fuentes del sitio web</li>
              <li><strong>Redes Sociales:</strong> Botones de compartir y enlaces a perfiles</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Gestión de Cookies</h3>
            <p class="text-gray-700 mb-4">
              Usted puede controlar y/o eliminar las cookies según desee. Puede eliminar todas las cookies 
              que ya están en su dispositivo y puede configurar la mayoría de los navegadores para que no 
              las acepten.
            </p>
            <p class="text-gray-700 mb-4">
              Para gestionar las cookies en los navegadores más comunes:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
              <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
              <li><strong>Safari:</strong> Preferencias → Privacidad → Cookies</li>
              <li><strong>Edge:</strong> Configuración → Cookies y permisos del sitio</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Duración de las Cookies</h3>
            <p class="text-gray-700 mb-4">Las cookies pueden ser:</p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Cookies de sesión:</strong> Se eliminan cuando cierra el navegador</li>
              <li><strong>Cookies persistentes:</strong> Permanecen por un período determinado (hasta 1 año)</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Actualizaciones</h3>
            <p class="text-gray-700 mb-4">
              Podemos actualizar este aviso de cookies ocasionalmente. Le recomendamos revisar esta página 
              periódicamente para mantenerse informado sobre cómo utilizamos las cookies.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">Contacto</h3>
            <p class="text-gray-700 mb-4">
              Si tiene preguntas sobre nuestra política de cookies, contáctenos:
            </p>
            <ul class="list-none mb-4 text-gray-700">
              <li><strong>Teléfono:</strong> 618 130 2859 (Torre V1) / 618 158 1199 (Hospital San Jorge)</li>
              <li><strong>Ubicación:</strong> Hospital San Jorge, Av. Gral. Lázaro Cárdenas Sur 249, Durango</li>
            </ul>
          </div>
          
          <!-- Footer -->
          <div class="sticky bottom-0 bg-gray-50 px-6 py-4 border-t">
            <button 
              @click="closeModal"
              class="w-full btn-primary"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const isOpen = ref(false)
const currentDate = new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })

const openModal = () => {
  isOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  isOpen.value = false
  document.body.style.overflow = ''
}

onMounted(() => {
  window.addEventListener('open-cookies-modal', openModal)
})

onUnmounted(() => {
  window.removeEventListener('open-cookies-modal', openModal)
  document.body.style.overflow = ''
})
</script>
