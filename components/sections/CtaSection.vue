<template>
  <section 
    class="py-20 lg:py-28 relative overflow-hidden"
    aria-labelledby="cta-heading"
  >
    <!-- Background -->
    <div 
      class="absolute inset-0 bg-fixed bg-cover bg-center"
      :style="{ backgroundImage: `url('/background2.webp')` }"
    ></div>
    <div class="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80"></div>

    <div class="container-custom relative z-10">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="text-white">
          <div class="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-6">
            <span class="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse"></span>
            <span class="text-sm font-opensans">Reserva tu cita</span>
          </div>
          
          <h2 id="cta-heading" class="text-3xl md:text-4xl lg:text-5xl font-oswald font-bold text-white mb-6">
            Agenda tu cita hoy mismo y recupera tu bienestar articular
          </h2>
          
          <p class="text-lg text-white/90 font-opensans mb-8 leading-relaxed">
            No dejes que el <strong class="text-white">dolor articular</strong> limite tu vida. 
            En mi consultorio te ofrezco <strong class="text-white">atención personalizada</strong>, 
            un <strong class="text-white">diagnóstico preciso</strong> y un 
            <strong class="text-white">tratamiento efectivo</strong> para que vuelvas a disfrutar 
            de cada momento sin molestias.
          </p>

          <!-- Benefits -->
          <div class="grid sm:grid-cols-2 gap-4 mb-8">
            <div class="flex items-center">
              <svg class="w-6 h-6 text-cream mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <strong class="font-opensans text-white font-semibold">Atención personalizada</strong>
            </div>
            <div class="flex items-center">
              <svg class="w-6 h-6 text-cream mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <strong class="font-opensans text-white font-semibold">Citas puntuales</strong>
            </div>
            <div class="flex items-center">
              <svg class="w-6 h-6 text-cream mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
              </svg>
              <strong class="font-opensans text-white font-semibold">Diagnóstico preciso</strong>
            </div>
            <div class="flex items-center">
              <svg class="w-6 h-6 text-cream mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              <strong class="font-opensans text-white font-semibold">Trato humano</strong>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://wa.me/526181581199?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20con%20el%20Dr.%20Edgar%20Hernández%20Vargas"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-accent-600 text-white font-oswald font-semibold rounded-xl 
                     transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Agendar Cita
            </a>
            <a 
              href="tel:+526181581199"
              class="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-oswald font-semibold rounded-xl 
                     border-2 border-white/30 transform hover:scale-105 transition-all duration-300"
            >
              <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              Llamar Ahora
            </a>
          </div>
        </div>

        <!-- Doctor Image -->
        <div class="flex justify-center items-end">
          <div class="relative">
            <img
              src="/cta.webp"
              alt="Dr. Edgar Hernández Vargas - Reumatólogo en Durango"
              width="400"
              height="500"
              class="max-w-[250px] md:max-w-xs lg:max-w-md w-full h-auto"
              style="mask-image: linear-gradient(to bottom, black 75%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 75%, transparent 100%);"
              loading="lazy"
              decoding="async"
            />
            
            <!-- Floating Badge -->
            <div class="absolute bottom-12 -left-2 lg:bottom-20 lg:-left-6 bg-white rounded-2xl shadow-xl p-3 lg:p-4 animate-float">
              <div class="flex items-center gap-2 lg:gap-3">
                <div class="w-10 h-10 lg:w-12 lg:h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 lg:w-6 lg:h-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <div>
                  <p class="font-oswald font-bold text-primary text-base lg:text-lg">+184</p>
                  <p class="text-[10px] lg:text-sm text-gray-600 font-opensans">Pacientes satisfechos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// CTA Section component
</script>
