<template>
  <section 
    id="inicio" 
    class="relative min-h-screen flex items-center bg-primary"
    aria-label="Inicio - Dr. Edgar Hernández Vargas Reumatólogo"
  >
    <!-- Background Gradient -->
    <div class="absolute inset-0 z-0 bg-gradient-to-br from-primary via-primary to-secondary/30"></div>

    <!-- Content -->
    <div class="container-custom relative z-20 py-24 md:py-32 lg:py-20">
      <div class="grid lg:grid-cols-2 gap-12 items-start min-h-[80vh]">
        <!-- Text Content -->
        <div class="text-white lg:pt-16">
          <!-- Badge -->
          <div class="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-fade-in">
            <span class="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse"></span>
            <span class="text-sm font-opensans">Especialista en Reumatología</span>
          </div>

          <!-- Main Heading -->
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-oswald font-bold text-white leading-tight mb-6 animate-slide-up">
            Tu bienestar articular <br>
            <span class="text-cream">está en buenas manos</span>
          </h1>

          <!-- Subheading -->
          <p class="text-lg md:text-xl text-white/90 font-opensans leading-relaxed mb-8 animate-slide-up animate-delay-100">
            Soy el <strong class="text-white">Dr. Edgar Hernández Vargas</strong>, 
            <strong class="text-white">reumatólogo en Durango</strong>. 
            Brindo atención especializada y personalizada para el diagnóstico y tratamiento de 
            <strong class="text-white">enfermedades reumáticas, autoinmunes, artritis, lupus, fibromialgia y osteoporosis</strong>.
          </p>

          <!-- Rating -->
          <div class="flex items-center mb-8 animate-slide-up animate-delay-200">
            <div class="flex items-center">
              <template v-for="i in 5" :key="i">
                <svg class="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </template>
            </div>
            <a 
              href="https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango#profile-reviews"
              target="_blank"
              rel="noopener noreferrer"
              class="ml-3 text-white/90 hover:text-white font-opensans text-sm underline transition-colors"
            >
              <strong class="text-white">+184 reseñas</strong> en Doctoralia
            </a>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 animate-slide-up animate-delay-300">
            <!-- Hospital San Jorge -->
            <div class="flex flex-col">
              <span class="text-white/70 text-xs font-opensans mb-2 ml-1">Hospital San Jorge: 618 158 1199</span>
              <a 
                href="https://wa.me/526181581199?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20con%20el%20Dr.%20Edgar%20Hernández%20en%20Hospital%20San%20Jorge"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-whatsapp"
                aria-label="Agendar cita en Hospital San Jorge"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Agendar Cita
              </a>
            </div>

            <!-- Medical Center Torre V1 -->
            <div class="flex flex-col">
              <span class="text-white/70 text-xs font-opensans mb-2 ml-1">Medical Center Torre V1: 618 130 2859</span>
              <a 
                href="https://wa.me/526181302859?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20con%20el%20Dr.%20Edgar%20Hernández%20en%20Medical%20Center%20Torre%20V1"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary"
                aria-label="Agendar cita en Medical Center Torre V1"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                </svg>
                Agendar Cita
              </a>
            </div>
          </div>

          <!-- Trust Badges -->
          <div class="flex flex-wrap items-center gap-6 mt-10 pt-8 border-t border-white/20 animate-fade-in animate-delay-400">
            <div class="flex items-center">
              <svg class="w-8 h-8 text-cream mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <div>
                <p class="text-white font-semibold text-sm">Cédula Profesional</p>
                <p class="text-white/70 text-xs">Verificada</p>
              </div>
            </div>
            <div class="flex items-center">
              <svg class="w-8 h-8 text-cream mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <div>
                <p class="text-white font-semibold text-sm">Atención Personalizada</p>
                <p class="text-white/70 text-xs">Citas puntuales</p>
              </div>
            </div>
            <div class="flex items-center">
              <svg class="w-8 h-8 text-cream mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <div>
                <p class="text-white font-semibold text-sm">2 Ubicaciones</p>
                <p class="text-white/70 text-xs">En Durango</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right side - Doctor Image -->
        <div class="flex justify-center items-start lg:items-start">
          <div class="relative mt-8 lg:mt-8">
            <img
              src="/hero.webp"
              alt="Dr. Edgar Hernández Vargas - Reumatólogo especialista en Durango"
              width="600"
              height="800"
              class="max-w-[280px] md:max-w-sm lg:max-w-md w-full h-auto"
              style="mask-image: linear-gradient(to bottom, black 0%, black 80%, transparent 100%); -webkit-mask-image: linear-gradient(to bottom, black 0%, black 80%, transparent 100%);"
              loading="eager"
              fetchpriority="high"
            />
            <!-- Floating Badge -->
            <div class="absolute bottom-16 -left-2 lg:bottom-20 lg:-left-6 bg-white rounded-xl shadow-xl p-3 lg:p-4 animate-float">
              <div class="flex items-center gap-2 lg:gap-3">
                <div class="w-10 h-10 lg:w-12 lg:h-12 bg-cream/20 rounded-full flex items-center justify-center">
                  <svg class="w-5 h-5 lg:w-6 lg:h-6 text-cream" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-primary font-oswald font-bold text-base lg:text-lg">+184</p>
                  <p class="text-gray-600 text-[10px] lg:text-xs font-opensans">Opiniones en Doctoralia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
      <a href="#acerca" class="flex flex-col items-center text-white/80 hover:text-white transition-colors" aria-label="Ver más contenido">
        <span class="text-xs font-opensans mb-2">Conoce más</span>
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
// Hero section component
</script>
