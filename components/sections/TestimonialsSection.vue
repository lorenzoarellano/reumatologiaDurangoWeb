<template>
  <section 
    id="testimonios" 
    class="py-20 lg:py-28 bg-gray-50"
    aria-labelledby="testimonials-heading"
  >
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div class="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
          <span class="w-2 h-2 bg-primary rounded-full mr-2"></span>
          <span class="text-sm font-opensans text-primary font-medium">Testimonios</span>
        </div>
        <h2 id="testimonials-heading" class="section-title">
          Lo que dicen nuestros pacientes
        </h2>
        <p class="section-subtitle">
          La <strong>satisfacción de mis pacientes</strong> es mi mayor motivación. 
          Conoce las experiencias de quienes han confiado en mi atención reumatológica.
        </p>
        
        <!-- Doctoralia Rating -->
        <div class="flex items-center justify-center gap-2 mt-6">
          <div class="flex">
            <template v-for="i in 5" :key="i">
              <svg class="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </template>
          </div>
          <span class="text-gray-600 font-opensans">
            <strong class="text-primary">+184 reseñas</strong> en 
            <a 
              href="https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango#profile-reviews"
              target="_blank"
              rel="noopener noreferrer"
              class="text-cream hover:underline"
            >
              Doctoralia
            </a>
          </span>
        </div>
      </div>

      <!-- Testimonials Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <article 
          v-for="(testimonial, index) in testimonials" 
          :key="testimonial.name"
          class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          :class="{ 'lg:col-span-2': index === 0 || index === 5 }"
        >
          <!-- Quote Icon -->
          <svg class="w-10 h-10 text-cream/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>

          <!-- Testimonial Text -->
          <p class="text-gray-700 font-opensans leading-relaxed mb-6 italic">
            "{{ testimonial.text }}"
          </p>

          <!-- Author -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-12 h-12 bg-gradient-to-br from-primary to-cream rounded-full flex items-center justify-center text-white font-oswald font-bold">
                {{ testimonial.initials }}
              </div>
              <div class="ml-3">
                <p class="font-oswald font-semibold text-primary">{{ testimonial.name }}</p>
                <p class="text-sm text-gray-500 font-opensans">Paciente verificado</p>
              </div>
            </div>
            <div class="flex">
              <template v-for="i in 5" :key="i">
                <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </template>
            </div>
          </div>
        </article>
      </div>

      <!-- CTA -->
      <div class="text-center mt-12">
        <a 
          href="https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango#profile-reviews"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-outline"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
          </svg>
          Ver todas las reseñas en Doctoralia
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const testimonials = [
  {
    name: 'Norma C. Corral Nuñez',
    initials: 'NC',
    text: 'Es un médico que te da la confianza para externar los padecimientos que uno trae y además él da apertura al diálogo, se ve que tiene amplios conocimientos de su especialidad y agradezco mucho el diagnóstico que me dio porque me dejó mucho más tranquila.'
  },
  {
    name: 'Verónica Avilés',
    initials: 'VA',
    text: 'Agradezco al dr que está al pendiente y sobre todo se da cuenta de cualquier signo o síntoma que no, nos hemos dado cuenta o olvidamos. Muy humano.'
  },
  {
    name: 'Brisa Cabrera',
    initials: 'BC',
    text: 'Muy buena explicación y atención atento y educado.'
  },
  {
    name: 'Nancy Enríquez',
    initials: 'NE',
    text: 'Una excelente atención, lo recomiendo ampliamente.'
  },
  {
    name: 'Sergio Meza Rodríguez',
    initials: 'SM',
    text: 'Excelente trato y dedicación, muy buena atención sobre todo.'
  },
  {
    name: 'Ma. Mercedes Toscano Flores',
    initials: 'MT',
    text: 'Es un doctor realmente excelente supo darme el medicamento correcto para mi artritis.'
  },
  {
    name: 'Luis Cavazos',
    initials: 'LC',
    text: 'El doctor presta mucha atención y da la información muy detallada.'
  },
  {
    name: 'América Ortiz',
    initials: 'AO',
    text: 'Excelente médico, revisión excelente, trato super amable.'
  }
]
</script>
