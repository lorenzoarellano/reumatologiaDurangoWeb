<template>
  <section 
    id="servicios" 
    class="py-20 lg:py-28 bg-white"
    aria-labelledby="services-heading"
  >
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div class="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-6">
          <span class="w-2 h-2 bg-accent rounded-full mr-2"></span>
          <span class="text-sm font-opensans text-accent font-medium">Especialidades</span>
        </div>
        <h2 id="services-heading" class="section-title">
          Servicios de Reumatología
        </h2>
        <p class="section-subtitle">
          Ofrezco atención integral y especializada para el <strong>diagnóstico y tratamiento</strong> 
          de enfermedades que afectan las <strong>articulaciones, músculos, huesos y sistema inmunológico</strong>.
          <a href="#contacto" class="text-cream hover:underline">Agenda tu cita</a> para una evaluación personalizada.
        </p>
      </div>

      <!-- Services Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <article 
          v-for="service in services" 
          :key="service.title"
          class="card card-hover p-8 group"
        >
          <div 
            class="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300"
            :class="service.iconBg"
          >
            <component :is="service.icon" class="w-8 h-8" :class="service.iconColor" />
          </div>
          <h3 class="text-xl font-oswald font-semibold text-primary mb-3 group-hover:text-cream transition-colors">
            {{ service.title }}
          </h3>
          <p class="text-gray-600 font-opensans text-sm leading-relaxed mb-4">
            {{ service.description }}
          </p>
          <ul class="space-y-2">
            <li 
              v-for="item in service.items" 
              :key="item"
              class="flex items-start text-sm text-gray-600"
            >
              <svg class="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
              </svg>
              <span><strong>{{ item }}</strong></span>
            </li>
          </ul>
        </article>
      </div>

      <!-- Additional Info -->
      <div class="mt-16 bg-gradient-to-r from-primary to-primary-600 rounded-3xl p-8 md:p-12 text-white">
        <div class="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 class="text-2xl md:text-3xl font-oswald font-bold mb-4 text-white">
              ¿Cuándo consultar a un reumatólogo?
            </h3>
            <p class="text-white/90 font-opensans mb-6">
              Es importante acudir con un <strong class="text-white">especialista en reumatología</strong> si presentas:
            </p>
            <ul class="space-y-3">
              <li class="flex items-center">
                <svg class="w-5 h-5 text-cream mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-white"><strong class="text-cream">Dolor articular</strong> persistente o recurrente</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-cream mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-white"><strong class="text-cream">Rigidez matutina</strong> que dura más de 30 minutos</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-cream mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-white"><strong class="text-cream">Inflamación</strong> en articulaciones</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-cream mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-white"><strong class="text-cream">Fatiga crónica</strong> inexplicable</span>
              </li>
              <li class="flex items-center">
                <svg class="w-5 h-5 text-cream mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                <span class="text-white">Antecedentes familiares de <strong class="text-cream">enfermedades autoinmunes</strong></span>
              </li>
            </ul>
          </div>
          <div class="text-center md:text-right">
            <a 
              href="https://wa.me/526181581199?text=Hola%2C%20tengo%20síntomas%20y%20me%20gustaría%20consultar%20con%20el%20Dr.%20Edgar%20Hernández"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center px-8 py-4 bg-white text-primary font-oswald font-semibold rounded-xl 
                     hover:bg-cream hover:text-white transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Consultar Ahora
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { h } from 'vue'

// Icon Components
const JointIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' })
])

const BoneIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' })
])

const FatigueIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z' })
])

const AutoimmuneIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' })
])

const InflammationIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z' }),
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z' })
])

const DiagnosticIcon = () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' })
])

const services = [
  {
    title: 'Enfermedades de las Articulaciones',
    description: 'Diagnóstico y tratamiento especializado para condiciones que afectan tus articulaciones, mejorando tu movilidad y calidad de vida.',
    icon: JointIcon,
    iconBg: 'bg-primary/10 group-hover:bg-primary',
    iconColor: 'text-primary group-hover:text-white',
    items: ['Artritis Reumatoide', 'Osteoartritis', 'Artritis Psoriásica', 'Gota']
  },
  {
    title: 'Fatiga Crónica y Fibromialgia',
    description: 'Atención integral para el síndrome de fatiga crónica y fibromialgia, enfocado en aliviar el dolor y mejorar tu bienestar diario.',
    icon: FatigueIcon,
    iconBg: 'bg-cream/10 group-hover:bg-cream',
    iconColor: 'text-cream group-hover:text-white',
    items: ['Fibromialgia', 'Síndrome de Fatiga Crónica', 'Dolor Muscular Crónico', 'Trastornos del Sueño']
  },
  {
    title: 'Osteoporosis',
    description: 'Prevención, diagnóstico y tratamiento de la pérdida de densidad ósea para mantener tus huesos fuertes y saludables.',
    icon: BoneIcon,
    iconBg: 'bg-accent/10 group-hover:bg-accent',
    iconColor: 'text-accent group-hover:text-white',
    items: ['Densitometría Ósea', 'Prevención de Fracturas', 'Tratamiento Farmacológico', 'Suplementación']
  },
  {
    title: 'Conectivopatías',
    description: 'Manejo especializado de enfermedades del tejido conectivo que pueden afectar múltiples órganos y sistemas.',
    icon: AutoimmuneIcon,
    iconBg: 'bg-secondary/20 group-hover:bg-secondary',
    iconColor: 'text-secondary group-hover:text-white',
    items: ['Lupus Eritematoso Sistémico', 'Síndrome de Sjögren', 'Esclerodermia', 'Vasculitis']
  },
  {
    title: 'Enfermedades Inflamatorias',
    description: 'Tratamiento de condiciones inflamatorias crónicas que afectan la columna vertebral y articulaciones periféricas.',
    icon: InflammationIcon,
    iconBg: 'bg-orange-100 group-hover:bg-orange-500',
    iconColor: 'text-orange-500 group-hover:text-white',
    items: ['Espondilitis Anquilosante', 'Artritis Reactiva', 'Artritis Enteropática', 'Espondiloartritis']
  },
  {
    title: 'Diagnóstico Especializado',
    description: 'Evaluación completa con tecnología de punta para un diagnóstico preciso y un plan de tratamiento personalizado.',
    icon: DiagnosticIcon,
    iconBg: 'bg-green-100 group-hover:bg-green-500',
    iconColor: 'text-green-500 group-hover:text-white',
    items: ['Análisis de Laboratorio', 'Estudios de Imagen', 'Evaluación Funcional', 'Seguimiento Continuo']
  }
]
</script>
