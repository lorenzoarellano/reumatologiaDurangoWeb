<template>
  <!-- Parallax Divider -->
  <section 
    class="relative h-80 md:h-96 overflow-hidden"
    aria-hidden="true"
  >
    <div 
      class="absolute inset-0 bg-fixed bg-cover bg-center"
      :style="{ backgroundImage: `url('/background.webp')` }"
    ></div>
    <div class="absolute inset-0 bg-primary/70"></div>
    <div class="relative z-10 h-full flex items-center justify-center">
      <div class="text-center text-white px-4">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-oswald font-bold mb-4">
          Tu salud articular es nuestra prioridad
        </h2>
        <p class="text-lg md:text-xl text-white/90 font-opensans max-w-2xl mx-auto">
          Más de <strong class="text-white">184 pacientes satisfechos</strong> confían en nuestra 
          atención especializada en <strong class="text-white">reumatología</strong>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Parallax divider section
</script>
