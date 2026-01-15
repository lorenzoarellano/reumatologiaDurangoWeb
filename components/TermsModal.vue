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
            <h2 class="text-xl font-oswald font-semibold">Términos y Condiciones</h2>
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
            
            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">1. Aceptación de los Términos</h3>
            <p class="text-gray-700 mb-4">
              Al acceder y utilizar el sitio web del <strong>Dr. Edgar Hernández Vargas</strong>, usted acepta estos 
              términos y condiciones en su totalidad. Si no está de acuerdo con alguna parte de estos términos, 
              le solicitamos que no utilice nuestro sitio web.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">2. Servicios Médicos</h3>
            <p class="text-gray-700 mb-4">
              Este sitio web proporciona información sobre los servicios de <strong>reumatología</strong> ofrecidos por 
              el Dr. Edgar Hernández Vargas. La información contenida en este sitio tiene fines exclusivamente 
              informativos y no constituye consejo médico, diagnóstico ni tratamiento.
            </p>
            <p class="text-gray-700 mb-4">
              <strong>Importante:</strong> La información en este sitio web no sustituye la consulta médica profesional. 
              Siempre consulte con un profesional de la salud calificado para obtener un diagnóstico y tratamiento 
              adecuado a su condición particular.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">3. Citas y Consultas</h3>
            <p class="text-gray-700 mb-4">Las citas agendadas a través de nuestros canales están sujetas a:</p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Disponibilidad del médico</li>
              <li>Confirmación por parte de nuestro personal</li>
              <li>Pago de honorarios según las tarifas vigentes</li>
              <li>Políticas de cancelación (se recomienda cancelar con 24 horas de anticipación)</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">4. Propiedad Intelectual</h3>
            <p class="text-gray-700 mb-4">
              Todo el contenido de este sitio web, incluyendo pero no limitado a textos, gráficos, logotipos, 
              imágenes y software, es propiedad del Dr. Edgar Hernández Vargas o de sus respectivos propietarios, 
              y está protegido por las leyes de propiedad intelectual de México.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">5. Limitación de Responsabilidad</h3>
            <p class="text-gray-700 mb-4">
              El Dr. Edgar Hernández Vargas no será responsable por:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Decisiones tomadas basándose únicamente en la información de este sitio</li>
              <li>Interrupciones o errores en el funcionamiento del sitio web</li>
              <li>Daños derivados del uso o la imposibilidad de usar este sitio</li>
              <li>Contenido de sitios web externos enlazados desde esta página</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">6. Uso Permitido</h3>
            <p class="text-gray-700 mb-4">
              Usted se compromete a utilizar este sitio web únicamente para fines lícitos y de manera que no 
              infrinja los derechos de terceros ni restrinja o impida el uso del sitio por parte de otros usuarios.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">7. Enlaces a Terceros</h3>
            <p class="text-gray-700 mb-4">
              Este sitio puede contener enlaces a sitios web de terceros (como Doctoralia, redes sociales, etc.). 
              No somos responsables del contenido ni de las prácticas de privacidad de dichos sitios.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">8. Modificaciones</h3>
            <p class="text-gray-700 mb-4">
              Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. 
              Los cambios entrarán en vigor inmediatamente después de su publicación en este sitio web.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">9. Ley Aplicable</h3>
            <p class="text-gray-700 mb-4">
              Estos términos y condiciones se rigen por las leyes de los Estados Unidos Mexicanos. 
              Cualquier disputa será sometida a los tribunales competentes del estado de Durango, México.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">10. Contacto</h3>
            <p class="text-gray-700 mb-4">
              Si tiene preguntas sobre estos términos y condiciones, puede contactarnos a través de:
            </p>
            <ul class="list-none mb-4 text-gray-700">
              <li><strong>Teléfono:</strong> 618 130 2859 (Torre V1) / 618 158 1199 (Hospital San Jorge)</li>
              <li><strong>WhatsApp:</strong> 618 130 2859</li>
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
  window.addEventListener('open-terms-modal', openModal)
})

onUnmounted(() => {
  window.removeEventListener('open-terms-modal', openModal)
  document.body.style.overflow = ''
})
</script>
