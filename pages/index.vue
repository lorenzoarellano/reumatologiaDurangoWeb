<template>
  <div>
    <!-- Hero Section -->
    <SectionsHeroSection />
    
    <!-- About Section -->
    <SectionsAboutSection />
    
    <!-- Services Section -->
    <SectionsServicesSection />
    
    <!-- Parallax Divider -->
    <SectionsParallaxDivider />
    
    <!-- Testimonials Section -->
    <SectionsTestimonialsSection />
    
    <!-- FAQ Section -->
    <SectionsFaqSection />
    
    <!-- CTA Section -->
    <SectionsCtaSection />
    
    <!-- Contact Section -->
    <SectionsContactSection />
  </div>
</template>

<script setup lang="ts">
// SEO Meta Tags
useSeoMeta({
  title: 'Dr. Edgar Hernández Vargas | Reumatólogo en Durango | Artritis, Lupus, Fibromialgia',
  description: 'Dr. Edgar Hernández Vargas, reumatólogo en Durango. Especialista en artritis reumatoide, lupus, fibromialgia, osteoporosis y enfermedades autoinmunes. +184 reseñas en Doctoralia. Agenda tu cita en Hospital San Jorge o Medical Center Torre V1.',
  ogTitle: 'Dr. Edgar Hernández Vargas | Reumatólogo Especialista en Durango',
  ogDescription: 'Atención especializada en enfermedades reumáticas y autoinmunes. Diagnóstico y tratamiento de artritis, lupus, fibromialgia y osteoporosis.',
  ogImage: '/hero.webp',
  ogUrl: 'https://reumatologiadurango.com',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Dr. Edgar Hernández Vargas | Reumatólogo en Durango',
  twitterDescription: 'Especialista en enfermedades reumáticas. Consultas en Hospital San Jorge y Medical Center Torre V1.',
  twitterImage: '/hero.webp'
})

// JSON-LD Structured Data for the page
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        "name": "Dr. Edgar Hernández Vargas - Reumatólogo en Durango",
        "description": "Sitio web oficial del Dr. Edgar Hernández Vargas, especialista en reumatología en Durango, México. Diagnóstico y tratamiento de enfermedades reumáticas y autoinmunes.",
        "url": "https://reumatologiadurango.com",
        "specialty": "Reumatología",
        "audience": {
          "@type": "MedicalAudience",
          "audienceType": "Patient"
        },
        "mainEntity": {
          "@type": "Physician",
          "name": "Dr. Edgar Hernández Vargas",
          "medicalSpecialty": "Rheumatology"
        }
      })
    }
  ]
})
</script>
