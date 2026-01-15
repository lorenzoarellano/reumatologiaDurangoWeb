<template>
  <section 
    id="faq" 
    class="py-20 lg:py-28 bg-white"
    aria-labelledby="faq-heading"
  >
    <div class="container-custom">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16">
        <!-- Left Column - Header -->
        <div class="lg:sticky lg:top-32 lg:self-start">
          <div class="inline-flex items-center px-4 py-2 bg-cream/10 rounded-full mb-6">
            <span class="w-2 h-2 bg-cream rounded-full mr-2"></span>
            <span class="text-sm font-opensans text-cream font-medium">Preguntas Frecuentes</span>
          </div>
          <h2 id="faq-heading" class="section-title">
            ¿Tienes dudas sobre tu consulta?
          </h2>
          <p class="text-gray-600 font-opensans mb-8">
            Aquí encontrarás respuestas a las preguntas más comunes sobre 
            <strong>reumatología</strong>, nuestros <a href="#servicios" class="text-cream hover:underline">servicios</a> y cómo podemos ayudarte 
            a mejorar tu <strong>salud articular</strong>. ¿Quieres conocer más sobre el <a href="#acerca" class="text-cream hover:underline">Dr. Edgar Hernández</a>?
          </p>
          
          <!-- Contact CTA -->
          <div class="bg-gray-50 rounded-2xl p-6">
            <p class="font-opensans text-gray-700 mb-4">
              ¿No encuentras la respuesta que buscas? Contáctanos directamente:
            </p>
            <a 
              href="https://wa.me/526181581199?text=Hola%2C%20tengo%20una%20pregunta%20para%20el%20Dr.%20Edgar%20Hernández"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp w-full justify-center"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Pregúntanos por WhatsApp
            </a>
          </div>
        </div>

        <!-- Right Column - FAQ Items -->
        <div class="space-y-4">
          <div 
            v-for="(faq, index) in faqs" 
            :key="index"
            class="bg-gray-50 rounded-2xl overflow-hidden transition-all duration-300"
            :class="{ 'ring-2 ring-primary': openIndex === index }"
          >
            <button 
              @click="toggleFaq(index)"
              class="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              :aria-expanded="openIndex === index"
            >
              <h3 class="font-oswald font-semibold text-primary text-lg pr-4">
                {{ faq.question }}
              </h3>
              <span 
                class="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                :class="openIndex === index ? 'bg-primary text-white rotate-180' : 'bg-white text-primary'"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                </svg>
              </span>
            </button>
            <Transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="max-h-0 opacity-0"
              enter-to-class="max-h-96 opacity-100"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="max-h-96 opacity-100"
              leave-to-class="max-h-0 opacity-0"
            >
              <div v-show="openIndex === index" class="overflow-hidden">
                <div class="px-6 pb-6 text-gray-700 font-opensans leading-relaxed" v-html="faq.answer">
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const openIndex = ref<number | null>(0)

const toggleFaq = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

const faqs = [
  {
    question: '¿Qué es un reumatólogo y qué enfermedades trata?',
    answer: 'Un <strong>reumatólogo</strong> es un médico especialista en el diagnóstico y tratamiento de enfermedades que afectan las <strong>articulaciones, músculos, huesos, tendones y el sistema inmunológico</strong>. Tratamos condiciones como <strong>artritis reumatoide, lupus, fibromialgia, osteoporosis, gota, espondilitis anquilosante</strong> y otras enfermedades autoinmunes.'
  },
  {
    question: '¿Cuáles son los síntomas que indican que debo consultar a un reumatólogo?',
    answer: 'Deberías considerar consultar a un <strong>reumatólogo en Durango</strong> si experimentas: <strong>dolor articular</strong> persistente (más de 6 semanas), <strong>rigidez matutina</strong> prolongada (más de 30 minutos), <strong>inflamación</strong> en articulaciones, <strong>fatiga crónica</strong> inexplicable, <strong>debilidad muscular</strong>, erupciones cutáneas inusuales, o si tienes antecedentes familiares de enfermedades autoinmunes.'
  },
  {
    question: '¿Cuánto dura una consulta de reumatología?',
    answer: 'Una <strong>primera consulta de reumatología</strong> suele durar entre 45 minutos y 1 hora, ya que incluye una revisión detallada de tu historial médico, examen físico completo y discusión del plan de tratamiento. Las <strong>consultas de seguimiento</strong> generalmente duran entre 20-30 minutos, dependiendo de la complejidad del caso.'
  },
  {
    question: '¿Qué debo llevar a mi primera cita con el reumatólogo?',
    answer: 'Para tu primera consulta, te recomendamos llevar: estudios de laboratorio recientes (si los tienes), <strong>radiografías o estudios de imagen</strong> previos, lista de <strong>medicamentos actuales</strong>, historial de enfermedades previas, y cualquier referencia médica. Esto nos ayudará a hacer un diagnóstico más preciso y rápido.'
  },
  {
    question: '¿El tratamiento reumatológico es doloroso?',
    answer: 'No necesariamente. La mayoría de los <strong>tratamientos reumatológicos</strong> se basan en medicamentos orales, terapias biológicas, fisioterapia y cambios en el estilo de vida. Algunos procedimientos como las infiltraciones articulares pueden causar molestias leves, pero se realizan con anestesia local para minimizar cualquier incomodidad.'
  },
  {
    question: '¿Las enfermedades reumáticas tienen cura?',
    answer: 'Muchas <strong>enfermedades reumáticas</strong> son crónicas, pero con el tratamiento adecuado se pueden controlar efectivamente, logrando <strong>remisión de síntomas</strong> y mejorando significativamente la calidad de vida. El diagnóstico temprano y el seguimiento constante son clave para obtener los mejores resultados.'
  },
  {
    question: '¿Cuáles son los horarios de consulta del Dr. Edgar Hernández?',
    answer: 'Atendemos en dos ubicaciones en <strong>Durango</strong>: <strong>Hospital San Jorge</strong> (Av. Gral. Lázaro Cárdenas Sur 249, tel. 618 158 1199) y <strong>Medical Center Torre V1</strong> (Av. Universidad 234, Lomas del Guadiana, tel. 618 130 2859). Para conocer los horarios disponibles y agendar tu cita, contáctanos por <strong>WhatsApp</strong>.'
  },
  {
    question: '¿Se pueden agendar citas de emergencia para dolor articular agudo?',
    answer: 'Sí, entendemos que el <strong>dolor articular agudo</strong> puede ser muy incapacitante. Contamos con espacios para urgencias reumatológicas. Envíanos un mensaje por <strong>WhatsApp</strong> describiendo tu situación para darte atención prioritaria.'
  },
  {
    question: '¿Qué diferencia hay entre un reumatólogo y un traumatólogo?',
    answer: 'Un <strong>traumatólogo u ortopedista</strong> se especializa en lesiones y problemas mecánicos del sistema músculo-esquelético, a menudo tratando con cirugía. Un <strong>reumatólogo</strong> se enfoca en enfermedades inflamatorias, autoinmunes y degenerativas de articulaciones y tejidos conectivos, utilizando principalmente tratamiento médico. Muchas veces trabajamos en conjunto para el mejor resultado del paciente.'
  }
]
</script>
