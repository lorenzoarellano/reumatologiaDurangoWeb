<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-20">
    <div class="text-center px-4">
      <h1 class="text-9xl font-oswald font-bold text-primary mb-4">
        {{ error?.statusCode || 500 }}
      </h1>
      <h2 class="text-2xl md:text-3xl font-oswald font-semibold text-gray-800 mb-4">
        {{ errorMessage }}
      </h2>
      <p class="text-gray-600 font-opensans mb-8 max-w-md mx-auto">
        Lo sentimos, ha ocurrido un error. Por favor, intenta nuevamente o regresa a la página principal.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button 
          @click="handleError"
          class="btn-primary"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
          </svg>
          Volver al Inicio
        </button>
        <a 
          href="https://wa.me/526181581199?text=Hola%2C%20tuve%20un%20problema%20con%20el%20sitio%20web"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-whatsapp"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          </svg>
          Contactar Soporte
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const errorMessage = computed(() => {
  switch (props.error?.statusCode) {
    case 404:
      return 'Página no encontrada'
    case 500:
      return 'Error del servidor'
    case 403:
      return 'Acceso denegado'
    default:
      return 'Ha ocurrido un error'
  }
})

const handleError = () => clearError({ redirect: '/' })
</script>

<style>
@import '@/assets/css/main.css';
</style>
