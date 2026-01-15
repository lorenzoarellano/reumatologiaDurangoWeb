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
            <h2 class="text-xl font-oswald font-semibold">Política de Privacidad</h2>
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
            
            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">1. Información que Recopilamos</h3>
            <p class="text-gray-700 mb-4">
              El <strong>Dr. Edgar Hernández Vargas</strong> recopila información personal que usted nos proporciona voluntariamente cuando:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Agenda una cita a través de nuestros canales de contacto</li>
              <li>Nos contacta por WhatsApp, teléfono o correo electrónico</li>
              <li>Visita nuestro consultorio para recibir atención médica</li>
              <li>Navega por nuestro sitio web</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">2. Tipos de Datos Personales</h3>
            <p class="text-gray-700 mb-4">Los datos personales que podemos recopilar incluyen:</p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li><strong>Datos de identificación:</strong> nombre completo, fecha de nacimiento, género</li>
              <li><strong>Datos de contacto:</strong> teléfono, correo electrónico, dirección</li>
              <li><strong>Datos de salud:</strong> historial médico, síntomas, diagnósticos previos, medicamentos</li>
              <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">3. Uso de la Información</h3>
            <p class="text-gray-700 mb-4">Utilizamos su información personal para:</p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Brindar atención médica especializada en reumatología</li>
              <li>Gestionar citas y recordatorios</li>
              <li>Comunicarnos sobre su tratamiento</li>
              <li>Cumplir con obligaciones legales y regulatorias</li>
              <li>Mejorar nuestros servicios médicos</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">4. Protección de Datos de Salud</h3>
            <p class="text-gray-700 mb-4">
              Sus datos de salud son tratados con la máxima confidencialidad, de acuerdo con la <strong>Ley General de Salud</strong>, 
              la <strong>NOM-004-SSA3-2012</strong> (del expediente clínico) y la <strong>Ley Federal de Protección de Datos Personales 
              en Posesión de los Particulares</strong>. El secreto médico es una obligación fundamental de nuestra práctica.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">5. Compartir Información</h3>
            <p class="text-gray-700 mb-4">
              No vendemos, comercializamos ni transferimos su información personal a terceros, excepto cuando:
            </p>
            <ul class="list-disc pl-6 mb-4 text-gray-700">
              <li>Sea necesario para su atención médica (laboratorios, otros especialistas)</li>
              <li>Sea requerido por autoridades competentes</li>
              <li>Usted otorgue su consentimiento expreso</li>
            </ul>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">6. Sus Derechos ARCO</h3>
            <p class="text-gray-700 mb-4">
              Usted tiene derecho a <strong>Acceder</strong>, <strong>Rectificar</strong>, <strong>Cancelar</strong> 
              u <strong>Oponerse</strong> al tratamiento de sus datos personales. Para ejercer estos derechos, 
              contáctenos a través de nuestros canales oficiales.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">7. Seguridad de la Información</h3>
            <p class="text-gray-700 mb-4">
              Implementamos medidas de seguridad administrativas, técnicas y físicas para proteger su información 
              contra acceso no autorizado, alteración, divulgación o destrucción.
            </p>

            <h3 class="text-lg font-oswald font-semibold text-primary mt-6 mb-3">8. Contacto</h3>
            <p class="text-gray-700 mb-4">
              Para cualquier consulta sobre esta política de privacidad o el tratamiento de sus datos personales:
            </p>
            <ul class="list-none mb-4 text-gray-700">
              <li><strong>Responsable:</strong> Dr. Edgar Hernández Vargas</li>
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
  window.addEventListener('open-privacy-modal', openModal)
})

onUnmounted(() => {
  window.removeEventListener('open-privacy-modal', openModal)
  document.body.style.overflow = ''
})
</script>
