<template>
  <section 
    id="acerca" 
    class="py-20 lg:py-28 bg-gray-50"
    aria-labelledby="about-heading"
  >
    <div class="container-custom">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Image Column -->
        <div class="relative" data-aos="fade-right">
          <div class="relative">
            <img
              src="/reumatologia1.webp"
              alt="Dr. Edgar Hernández Vargas - Consulta de Reumatología en Durango"
              width="600"
              height="450"
              class="w-full h-auto object-cover"
              style="mask-image: linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to right, black 85%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 75%, transparent 100%), linear-gradient(to right, black 85%, transparent 100%); mask-composite: intersect; -webkit-mask-composite: source-in;"
              loading="lazy"
              decoding="async"
            />
          </div>
          
          <!-- Floating Card -->
          <div class="absolute bottom-20 right-10 bg-white rounded-2xl shadow-xl p-6 max-w-xs hidden md:block animate-float">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 bg-cream/10 rounded-full flex items-center justify-center">
                <svg class="w-7 h-7 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                </svg>
              </div>
              <div>
                <p class="font-oswald font-semibold text-primary">Médico Especialista</p>
                <p class="text-sm text-gray-600 font-opensans">Cédula Prof. 6745724</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Content Column -->
        <div data-aos="fade-left">
          <!-- Section Badge -->
          <div class="inline-flex items-center px-4 py-2 bg-cream/10 rounded-full mb-6">
            <span class="w-2 h-2 bg-cream rounded-full mr-2"></span>
            <span class="text-sm font-opensans text-cream font-medium">Conóceme</span>
          </div>

          <h2 id="about-heading" class="section-title">
            Dr. Edgar Hernández Vargas
          </h2>
          <h3 class="text-xl md:text-2xl font-oswald text-cream mb-6">
            Reumatólogo Especialista en Durango
          </h3>

          <!-- Featured Snippet Optimized - AEO -->
          <div class="bg-cream/5 border-l-4 border-cream rounded-r-lg p-4 mb-6">
            <h4 class="font-oswald font-semibold text-primary text-lg mb-2">
              ¿Quién es el mejor reumatólogo en Durango?
            </h4>
            <p class="text-gray-700 font-opensans text-sm leading-relaxed">
              El <strong>Dr. Edgar Hernández Vargas</strong> es considerado uno de los mejores reumatólogos en Durango, 
              con <strong>más de 184 reseñas de 5 estrellas</strong> en Doctoralia. Especialista en 
              <strong>artritis, lupus, fibromialgia y osteoporosis</strong>, atiende en Hospital San Jorge y 
              Medical Center Torre V1. Cédula de especialidad: 6745724.
            </p>
          </div>

          <div class="prose prose-lg max-w-none text-gray-700 font-opensans">
            <p class="mb-4">
              ¡Hola! Soy el <strong>Dr. Edgar Hernández Vargas</strong>, y me dedico a cuidar la salud de tus 
              <strong>articulaciones, huesos y sistema inmunológico</strong>. Como <strong>reumatólogo</strong>, 
              mi pasión es ayudar a mis pacientes a recuperar su calidad de vida y bienestar.
            </p>
            <p class="mb-4">
              Cuento con formación especializada avalada por mis <strong>cédulas profesionales</strong>: 
              <strong>Médico General (3538690)</strong> y <strong>Reumatólogo (6745724)</strong>, lo que garantiza 
              una atención médica de alta calidad basada en los más recientes avances científicos.
            </p>
            <p class="mb-6">
              En mi consultorio en <strong>Durango</strong>, ofrezco diagnóstico y tratamiento integral para 
              diversas condiciones reumáticas, incluyendo <strong>artritis reumatoide</strong>, 
              <strong>lupus eritematoso sistémico</strong>, <strong>fibromialgia</strong>, <strong>osteoporosis</strong>, 
              <strong>gota</strong>, <strong>espondilitis anquilosante</strong> y otras <strong>enfermedades autoinmunes</strong>.
              <a href="#servicios" class="text-cream hover:underline">Conoce todos mis servicios</a> o 
              <a href="#faq" class="text-cream hover:underline">consulta las preguntas frecuentes</a>.
            </p>
          </div>

          <!-- Specializations -->
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Artritis Reumatoide</strong></span>
            </div>
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Lupus Eritematoso</strong></span>
            </div>
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Fibromialgia</strong></span>
            </div>
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Osteoporosis</strong></span>
            </div>
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Gota</strong></span>
            </div>
            <div class="flex items-center p-3 bg-white rounded-lg shadow-sm">
              <svg class="w-5 h-5 text-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
              </svg>
              <span class="text-sm font-opensans text-gray-700"><strong>Espondilitis</strong></span>
            </div>
          </div>

          <!-- CTA -->
          <a 
            href="#contacto"
            class="btn-primary"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            Agenda tu Consulta
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// About section component
</script>
