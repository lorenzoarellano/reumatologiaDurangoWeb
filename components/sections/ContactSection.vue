<template>
  <section 
    id="contacto" 
    class="py-20 lg:py-28 bg-gray-50"
    aria-labelledby="contact-heading"
  >
    <div class="container-custom">
      <!-- Section Header -->
      <div class="text-center max-w-3xl mx-auto mb-16">
        <div class="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
          <span class="w-2 h-2 bg-primary rounded-full mr-2"></span>
          <span class="text-sm font-opensans text-primary font-medium">Contacto</span>
        </div>
        <h2 id="contact-heading" class="section-title">
          Visítanos en nuestros consultorios
        </h2>
        <p class="section-subtitle">
          Contamos con <strong>dos ubicaciones en Durango</strong> para tu comodidad. 
          Agenda tu cita en el consultorio que te quede más cerca.
        </p>
      </div>

      <!-- Contact Grid -->
      <div class="grid lg:grid-cols-3 gap-8 mb-16">
        <!-- Contact Info Card -->
        <div class="lg:col-span-1 space-y-6">
          <!-- Main Phone -->
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div>
                <p class="font-oswald font-semibold text-lg text-primary">Agenda tu Consulta</p>
                <p class="text-gray-600 text-sm font-opensans">Lunes a Viernes</p>
              </div>
            </div>
            <a 
              href="tel:+526181581199"
              class="text-2xl font-oswald font-bold text-primary hover:text-cream transition-colors"
            >
              618 158 1199
            </a>
          </div>

          <!-- WhatsApp -->
          <div class="bg-green-500 text-white rounded-2xl p-6 shadow-lg">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </div>
              <div>
                <p class="font-oswald font-semibold text-lg">WhatsApp</p>
                <p class="text-white/80 text-sm font-opensans">Respuesta rápida</p>
              </div>
            </div>
            <a 
              href="https://wa.me/526181581199?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20con%20el%20Dr.%20Edgar%20Hernández"
              target="_blank"
              rel="noopener noreferrer"
              class="text-2xl font-oswald font-bold hover:underline"
            >
              618 158 1199
            </a>
          </div>

          <!-- Social Media -->
          <div class="bg-white rounded-2xl p-6 shadow-lg">
            <p class="font-oswald font-semibold text-lg text-primary mb-4">Síguenos</p>
            <div class="flex gap-4">
              <a 
                href="https://www.instagram.com/dredgarhdezreuma"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                aria-label="Síguenos en Instagram"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"/>
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/people/Dr-Edgar-Hern%C3%A1ndez-Vargas-Reumatologo/100046933395173/"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                aria-label="Síguenos en Facebook"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango"
                target="_blank"
                rel="noopener noreferrer"
                class="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                aria-label="Ver perfil en Doctoralia"
              >
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Maps Grid -->
        <div class="lg:col-span-2 space-y-8">
          <!-- Location 1: Hospital San Jorge -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="p-6 border-b">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="font-oswald font-semibold text-xl text-primary mb-2">Hospital San Jorge</h3>
                  <p class="text-gray-600 font-opensans flex items-start">
                    <svg class="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    Avenida General Lázaro Cárdenas Sur 249, Durango
                  </p>
                </div>
                <a 
                  href="https://wa.me/526181581199?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20en%20Hospital%20San%20Jorge"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp text-sm"
                >
                  <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  </svg>
                  618 158 1199
                </a>
              </div>
            </div>
            <div class="h-64">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.1234567890123!2d-104.6532!3d24.0277!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869bb7e5b2a1e8e7%3A0x1234567890abcdef!2sAv.%20Gral.%20L%C3%A1zaro%20C%C3%A1rdenas%20Sur%20249%2C%20Durango!5e0!3m2!1ses-419!2smx!4v1234567890"
                class="w-full h-full border-0"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación Hospital San Jorge - Dr. Edgar Hernández Vargas"
                style="filter: saturate(0.8) hue-rotate(180deg);"
              ></iframe>
            </div>
          </div>

          <!-- Location 2: Medical Center Torre V1 -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="p-6 border-b">
              <div class="flex items-start justify-between">
                <div>
                  <h3 class="font-oswald font-semibold text-xl text-primary mb-2">Medical Center Torre V1</h3>
                  <p class="text-gray-600 font-opensans flex items-start">
                    <svg class="w-5 h-5 text-accent mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                    Avenida Universidad 234, Lomas del Guadiana, Durango
                  </p>
                </div>
                <a 
                  href="https://wa.me/526181302859?text=Hola%2C%20me%20gustaría%20agendar%20una%20cita%20en%20Medical%20Center%20Torre%20V1"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-whatsapp text-sm"
                >
                  <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  </svg>
                  618 130 2859
                </a>
              </div>
            </div>
            <div class="h-64">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.1234567890123!2d-104.6732!3d24.0477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x869bb7e5b2a1e8e7%3A0xabcdef1234567890!2sAv.%20Universidad%20234%2C%20Lomas%20del%20Guadiana%2C%20Durango!5e0!3m2!1ses-419!2smx!4v1234567890"
                class="w-full h-full border-0"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                title="Ubicación Medical Center Torre V1 - Dr. Edgar Hernández Vargas"
                style="filter: saturate(0.8) hue-rotate(180deg);"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Contact section component
</script>
