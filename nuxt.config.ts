// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  ssr: true,

  site: {
    url: 'https://reumatologiadurango.com'
  },

  app: {
    head: {
      htmlAttrs: {
        lang: 'es-MX'
      },
      title: 'Dr. Edgar Hernández Vargas | Reumatólogo en Durango | Especialista en Artritis, Lupus y Osteoporosis',
      noscript: [
        // Google Tag Manager (noscript)
        {
          innerHTML: '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KBRSVGTG" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
          body: true
        }
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Dr. Edgar Hernández Vargas, Reumatólogo en Durango. Especialista en artritis reumatoide, lupus, fibromialgia, osteoporosis y enfermedades autoinmunes. Consultas en Hospital San Jorge y Medical Center Torre V1. Agenda tu cita hoy.' 
        },
        { name: 'author', content: 'Dr. Edgar Hernández Vargas' },
        { name: 'robots', content: 'index, follow' },
        { name: 'googlebot', content: 'index, follow' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'es_MX' },
        { property: 'og:url', content: 'https://reumatologiadurango.com' },
        { property: 'og:title', content: 'Dr. Edgar Hernández Vargas | Reumatólogo en Durango' },
        { property: 'og:description', content: 'Especialista en enfermedades reumáticas, autoinmunes, artritis, lupus, fibromialgia y osteoporosis. Atención personalizada en Durango.' },
        { property: 'og:image', content: 'https://reumatologiadurango.com/social-share-cover.jpg' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Dr. Edgar Hernández Vargas - Reumatólogo en Durango' },
        { property: 'og:site_name', content: 'Dr. Edgar Hernández Vargas - Reumatólogo' },
        // Twitter Card
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Dr. Edgar Hernández Vargas | Reumatólogo en Durango' },
        { name: 'twitter:description', content: 'Especialista en enfermedades reumáticas y autoinmunes en Durango. Agenda tu consulta.' },
        { name: 'twitter:image', content: 'https://reumatologiadurango.com/social-share-cover.jpg' },
        { name: 'twitter:image:alt', content: 'Dr. Edgar Hernández Vargas - Reumatólogo en Durango' },
        // Geo tags para GEO
        { name: 'geo.region', content: 'MX-DUR' },
        { name: 'geo.placename', content: 'Durango' },
        { name: 'geo.position', content: '24.0277;-104.6532' },
        { name: 'ICBM', content: '24.0277, -104.6532' },
        // Schema markup hints
        { name: 'rating', content: '5' },
        { name: 'reviewCount', content: '184' },
        // Mobile & PWA meta tags
        { name: 'theme-color', content: '#4e5b7f' },
        { name: 'msapplication-TileColor', content: '#4e5b7f' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { name: 'apple-mobile-web-app-title', content: 'Dr. Edgar Reumatología' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'mobile-web-app-capable', content: 'yes' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'canonical', href: 'https://reumatologiadurango.com' },
        // Preload LCP image
        { rel: 'preload', as: 'image', href: '/hero.webp', type: 'image/webp' },
        // Preload critical fonts
        { rel: 'preload', as: 'font', href: 'https://fonts.gstatic.com/s/oswald/v53/TK3_WkUHHAIjg75cFRf3bXL8LICs1_FvsUZiZQ.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
        { rel: 'preload', as: 'font', href: 'https://fonts.gstatic.com/s/opensans/v40/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsjZ0B4gaVI.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
        // DNS prefetch for external resources
        { rel: 'dns-prefetch', href: 'https://fonts.googleapis.com' },
        { rel: 'dns-prefetch', href: 'https://fonts.gstatic.com' },
        { rel: 'dns-prefetch', href: 'https://www.google.com' },
        { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' }
      ],
      script: [
        // Google Tag Manager
        {
          innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KBRSVGTG');`
        },
        // Google Analytics 4 (gtag.js)
        {
          src: 'https://www.googletagmanager.com/gtag/js?id=G-9F6TBTH8H0',
          async: true
        },
        {
          innerHTML: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-9F6TBTH8H0');`
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Dr. Edgar Hernández Vargas | Reumatólogo en Durango",
            "description": "Sitio web oficial del Dr. Edgar Hernández Vargas, reumatólogo en Durango. Especialista en artritis, lupus, fibromialgia y osteoporosis.",
            "url": "https://reumatologiadurango.com",
            "speakable": {
              "@type": "SpeakableSpecification",
              "cssSelector": [
                "#inicio h1",
                "#inicio p",
                "#acerca h2",
                "#acerca .prose p",
                "#faq h3",
                "#contacto h2"
              ]
            },
            "mainEntity": {
              "@type": "Physician",
              "name": "Dr. Edgar Hernández Vargas"
            }
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            "name": "Dr. Edgar Hernández Vargas",
            "description": "Reumatólogo especialista en enfermedades reumáticas, autoinmunes, artritis, lupus, fibromialgia y osteoporosis en Durango, México.",
            "image": "/hero.webp",
            "url": "https://reumatologiadurango.com",
            "telephone": ["+526181581199", "+526181302859"],
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "Avenida General Lázaro Cárdenas Sur 249",
                "addressLocality": "Durango",
                "addressRegion": "Durango",
                "addressCountry": "MX",
                "postalCode": "34000"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "Avenida Universidad 234, Lomas del Guadiana",
                "addressLocality": "Durango",
                "addressRegion": "Durango",
                "addressCountry": "MX"
              }
            ],
            "medicalSpecialty": "Rheumatology",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "reviewCount": "184",
              "bestRating": "5",
              "worstRating": "1"
            },
            "sameAs": [
              "https://www.instagram.com/dredgarhdezreuma",
              "https://www.facebook.com/people/Dr-Edgar-Hern%C3%A1ndez-Vargas-Reumatologo/100046933395173/",
              "https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango"
            ],
            "hasCredential": [
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Cédula Profesional Médico General",
                "identifier": "3538690"
              },
              {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Cédula Profesional Reumatólogo",
                "identifier": "6745724"
              }
            ]
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "¿Quién es el mejor reumatólogo en Durango?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El Dr. Edgar Hernández Vargas es considerado uno de los mejores reumatólogos en Durango, con más de 184 reseñas de 5 estrellas en Doctoralia. Especialista en artritis, lupus, fibromialgia y osteoporosis, atiende en Hospital San Jorge y Medical Center Torre V1. Cédula de especialidad: 6745724."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuál es el mejor doctor para artritis en Durango?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El Dr. Edgar Hernández Vargas es especialista en artritis reumatoide y otras enfermedades articulares en Durango. Con certificación en reumatología y más de 184 opiniones positivas, ofrece tratamientos personalizados incluyendo terapias biológicas y DMARDs. Consultorios en Hospital San Jorge (618 158 1199) y Torre V1 (618 130 2859)."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué es un reumatólogo y qué enfermedades trata?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Un reumatólogo es un médico especialista en el diagnóstico y tratamiento de enfermedades que afectan las articulaciones, músculos, huesos, tendones y el sistema inmunológico. Tratamos condiciones como artritis reumatoide, lupus, fibromialgia, osteoporosis, gota, espondilitis anquilosante y otras enfermedades autoinmunes."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuáles son los síntomas que indican que debo consultar a un reumatólogo?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deberías considerar consultar a un reumatólogo en Durango si experimentas: dolor articular persistente (más de 6 semanas), rigidez matutina prolongada (más de 30 minutos), inflamación en articulaciones, fatiga crónica inexplicable, debilidad muscular, erupciones cutáneas inusuales, o si tienes antecedentes familiares de enfermedades autoinmunes."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuánto dura una consulta de reumatología?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Una primera consulta de reumatología suele durar entre 45 minutos y 1 hora, ya que incluye una revisión detallada de tu historial médico, examen físico completo y discusión del plan de tratamiento. Las consultas de seguimiento generalmente duran entre 20-30 minutos, dependiendo de la complejidad del caso."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué debo llevar a mi primera cita con el reumatólogo?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Para tu primera consulta, te recomendamos llevar: estudios de laboratorio recientes (si los tienes), radiografías o estudios de imagen previos, lista de medicamentos actuales, historial de enfermedades previas, y cualquier referencia médica. Esto nos ayudará a hacer un diagnóstico más preciso y rápido."
                }
              },
              {
                "@type": "Question",
                "name": "¿El tratamiento reumatológico es doloroso?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No necesariamente. La mayoría de los tratamientos reumatológicos se basan en medicamentos orales, terapias biológicas, fisioterapia y cambios en el estilo de vida. Algunos procedimientos como las infiltraciones articulares pueden causar molestias leves, pero se realizan con anestesia local para minimizar cualquier incomodidad."
                }
              },
              {
                "@type": "Question",
                "name": "¿Las enfermedades reumáticas tienen cura?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Muchas enfermedades reumáticas son crónicas, pero con el tratamiento adecuado se pueden controlar efectivamente, logrando remisión de síntomas y mejorando significativamente la calidad de vida. El diagnóstico temprano y el seguimiento constante son clave para obtener los mejores resultados."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuáles son los horarios de consulta del Dr. Edgar Hernández?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Atendemos en dos ubicaciones en Durango: Hospital San Jorge (Av. Gral. Lázaro Cárdenas Sur 249, tel. 618 158 1199) y Medical Center Torre V1 (Av. Universidad 234, Lomas del Guadiana, tel. 618 130 2859). Para conocer los horarios disponibles y agendar tu cita, contáctanos por WhatsApp."
                }
              },
              {
                "@type": "Question",
                "name": "¿Se pueden agendar citas de emergencia para dolor articular agudo?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Sí, entendemos que el dolor articular agudo puede ser muy incapacitante. Contamos con espacios para urgencias reumatológicas. Envíanos un mensaje por WhatsApp describiendo tu situación para darte atención prioritaria."
                }
              },
              {
                "@type": "Question",
                "name": "¿Qué diferencia hay entre un reumatólogo y un traumatólogo?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Un traumatólogo u ortopedista se especializa en lesiones y problemas mecánicos del sistema músculo-esquelético, a menudo tratando con cirugía. Un reumatólogo se enfoca en enfermedades inflamatorias, autoinmunes y degenerativas de articulaciones y tejidos conectivos, utilizando principalmente tratamiento médico. Muchas veces trabajamos en conjunto para el mejor resultado del paciente."
                }
              }
            ]
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Consultorio Reumatología Dr. Edgar Hernández Vargas",
            "image": "/logo.webp",
            "@id": "https://reumatologiadurango.com",
            "url": "https://reumatologiadurango.com",
            "telephone": "+526181302859",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Avenida General Lázaro Cárdenas Sur 249, Hospital San Jorge",
              "addressLocality": "Durango",
              "addressRegion": "Durango",
              "postalCode": "34000",
              "addressCountry": "MX"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 24.0277,
              "longitude": -104.6532
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "09:00",
              "closes": "19:00"
            }
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Enfermedades Reumáticas tratadas por el Dr. Edgar Hernández Vargas",
            "description": "Lista de condiciones médicas tratadas por el especialista en reumatología en Durango",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Artritis Reumatoide",
                  "alternateName": "AR",
                  "description": "Enfermedad autoinmune crónica que causa inflamación de las articulaciones, dolor, rigidez matutina y puede afectar otros órganos.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M05-M06",
                    "codingSystem": "ICD-10"
                  },
                  "possibleTreatment": {
                    "@type": "MedicalTherapy",
                    "name": "Tratamiento con DMARDs y terapias biológicas"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Lupus Eritematoso Sistémico",
                  "alternateName": "LES",
                  "description": "Enfermedad autoinmune sistémica que puede afectar piel, articulaciones, riñones, cerebro y otros órganos.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M32",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 3,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Fibromialgia",
                  "description": "Síndrome de dolor crónico generalizado acompañado de fatiga, alteraciones del sueño y problemas cognitivos.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M79.7",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 4,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Osteoporosis",
                  "description": "Enfermedad ósea caracterizada por disminución de la densidad ósea y mayor riesgo de fracturas.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M80-M81",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 5,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Gota",
                  "description": "Artritis inflamatoria causada por depósito de cristales de ácido úrico en las articulaciones.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M10",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 6,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Espondilitis Anquilosante",
                  "description": "Enfermedad inflamatoria crónica que afecta principalmente la columna vertebral causando dolor y rigidez.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M45",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 7,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Artritis Psoriásica",
                  "description": "Forma de artritis inflamatoria asociada a la psoriasis que afecta articulaciones y piel.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M07",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 8,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Síndrome de Sjögren",
                  "description": "Enfermedad autoinmune que afecta las glándulas productoras de lágrimas y saliva, causando sequedad.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M35.0",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 9,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Vasculitis",
                  "description": "Grupo de enfermedades que causan inflamación de los vasos sanguíneos.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M30-M31",
                    "codingSystem": "ICD-10"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 10,
                "item": {
                  "@type": "MedicalCondition",
                  "name": "Esclerodermia",
                  "description": "Enfermedad autoinmune que causa endurecimiento de la piel y puede afectar órganos internos.",
                  "code": {
                    "@type": "MedicalCode",
                    "code": "M34",
                    "codingSystem": "ICD-10"
                  }
                }
              }
            ]
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            "name": "Servicios de Reumatología - Dr. Edgar Hernández Vargas",
            "description": "Servicios especializados de reumatología en Durango, México",
            "medicalSpecialty": "Rheumatology",
            "availableService": [
              {
                "@type": "MedicalProcedure",
                "name": "Consulta de Reumatología",
                "description": "Evaluación completa para diagnóstico y tratamiento de enfermedades reumáticas y autoinmunes",
                "procedureType": "Diagnostic"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Infiltraciones Articulares",
                "description": "Inyecciones intraarticulares de corticosteroides o ácido hialurónico para aliviar dolor e inflamación",
                "procedureType": "Therapeutic"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Terapia Biológica",
                "description": "Tratamiento con medicamentos biológicos para enfermedades autoinmunes severas",
                "procedureType": "Therapeutic"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Densitometría Ósea",
                "description": "Interpretación de estudios de densidad ósea para diagnóstico y seguimiento de osteoporosis",
                "procedureType": "Diagnostic"
              },
              {
                "@type": "MedicalProcedure",
                "name": "Ultrasonido Articular",
                "description": "Evaluación por ultrasonido de articulaciones para detectar inflamación y daño",
                "procedureType": "Diagnostic"
              }
            ],
            "provider": {
              "@type": "Physician",
              "name": "Dr. Edgar Hernández Vargas",
              "medicalSpecialty": "Rheumatology"
            }
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "Cómo agendar una cita con el Dr. Edgar Hernández Vargas",
            "description": "Pasos para agendar tu consulta de reumatología en Durango",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Elige tu ubicación preferida",
                "text": "Selecciona entre Hospital San Jorge o Medical Center Torre V1 según tu conveniencia"
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Contáctanos por WhatsApp",
                "text": "Envía un mensaje al 618 158 1199 (Hospital San Jorge) o 618 130 2859 (Torre V1)"
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Confirma tu cita",
                "text": "Recibirás confirmación con fecha, hora y documentos a llevar a tu consulta"
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Prepara tus documentos",
                "text": "Reúne estudios previos, lista de medicamentos y tu historial médico"
              }
            ],
            "totalTime": "PT5M"
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": "https://reumatologiadurango.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Sobre el Doctor",
                "item": "https://reumatologiadurango.com/#acerca"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Servicios",
                "item": "https://reumatologiadurango.com/#servicios"
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": "Testimonios",
                "item": "https://reumatologiadurango.com/#testimonios"
              },
              {
                "@type": "ListItem",
                "position": 5,
                "name": "Preguntas Frecuentes",
                "item": "https://reumatologiadurango.com/#faq"
              },
              {
                "@type": "ListItem",
                "position": 6,
                "name": "Contacto",
                "item": "https://reumatologiadurango.com/#contacto"
              }
            ]
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Reseñas de pacientes del Dr. Edgar Hernández Vargas",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "item": {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Norma C. Corral Nuñez"
                  },
                  "datePublished": "2025-01-15",
                  "reviewBody": "Es un médico que te da la confianza para externar los padecimientos que uno trae y además él da apertura al diálogo, se ve que tiene amplios conocimientos de su especialidad y agradezco mucho el diagnóstico que me dio porque me dejó mucho más tranquila.",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "itemReviewed": {
                    "@type": "Physician",
                    "name": "Dr. Edgar Hernández Vargas"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 2,
                "item": {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Verónica Avilés"
                  },
                  "datePublished": "2025-02-20",
                  "reviewBody": "Agradezco al dr que está al pendiente y sobre todo se da cuenta de cualquier signo o síntoma que no, nos hemos dado cuenta o olvidamos. Muy humano.",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "itemReviewed": {
                    "@type": "Physician",
                    "name": "Dr. Edgar Hernández Vargas"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 3,
                "item": {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Ma. Mercedes Toscano Flores"
                  },
                  "datePublished": "2025-03-10",
                  "reviewBody": "Es un doctor realmente excelente supo darme el medicamento correcto para mi artritis.",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "itemReviewed": {
                    "@type": "Physician",
                    "name": "Dr. Edgar Hernández Vargas"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 4,
                "item": {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "Sergio Meza Rodríguez"
                  },
                  "datePublished": "2025-04-05",
                  "reviewBody": "Excelente trato y dedicación, muy buena atención sobre todo.",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "itemReviewed": {
                    "@type": "Physician",
                    "name": "Dr. Edgar Hernández Vargas"
                  }
                }
              },
              {
                "@type": "ListItem",
                "position": 5,
                "item": {
                  "@type": "Review",
                  "author": {
                    "@type": "Person",
                    "name": "América Ortiz"
                  },
                  "datePublished": "2025-05-18",
                  "reviewBody": "Excelente médico, revisión excelente, trato super amable.",
                  "reviewRating": {
                    "@type": "Rating",
                    "ratingValue": "5",
                    "bestRating": "5"
                  },
                  "itemReviewed": {
                    "@type": "Physician",
                    "name": "Dr. Edgar Hernández Vargas"
                  }
                }
              }
            ]
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "contentUrl": "https://reumatologiadurango.com/hero.webp",
            "name": "Dr. Edgar Hernández Vargas - Reumatólogo en Durango",
            "description": "Fotografía profesional del Dr. Edgar Hernández Vargas, especialista en reumatología en Durango, México",
            "author": {
              "@type": "Person",
              "name": "Dr. Edgar Hernández Vargas"
            },
            "copyrightHolder": {
              "@type": "Person",
              "name": "Dr. Edgar Hernández Vargas"
            },
            "acquireLicensePage": "https://reumatologiadurango.com",
            "creditText": "Dr. Edgar Hernández Vargas - Reumatólogo"
          })
        },
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            "contentUrl": "https://reumatologiadurango.com/logo.webp",
            "name": "Logo Dr. Edgar Hernández Vargas Reumatología",
            "description": "Logotipo oficial del consultorio de reumatología del Dr. Edgar Hernández Vargas en Durango",
            "author": {
              "@type": "Organization",
              "name": "Consultorio Reumatología Dr. Edgar Hernández Vargas"
            }
          })
        }
      ]
    }
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@nuxt/eslint'
  ],

  googleFonts: {
    families: {
      Oswald: [300, 400, 500, 600, 700],
      'Open+Sans': [300, 400, 500, 600, 700]
    },
    display: 'swap',
    prefetch: true,
    preconnect: true
  },

  tailwindcss: {
    configPath: 'tailwind.config.ts'
  },

  image: {
    quality: 80,
    format: ['webp', 'avif', 'jpeg'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536
    }
  },

  robots: {
    rules: {
      UserAgent: '*',
      Allow: '/',
      Sitemap: 'https://reumatologiadurango.com/sitemap.xml'
    }
  },

  sitemap: {
    hostname: 'https://reumatologiadurango.com',
    gzip: true
  },

  eslint: {
    config: {
      stylistic: true
    }
  },

  css: ['~/assets/css/main.css'],

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/']
    },
    compressPublicAssets: {
      gzip: true,
      brotli: true
    },
    minify: true
  },

  experimental: {
    payloadExtraction: true,
    renderJsonPayloads: true
  },

  // Performance optimizations
  vite: {
    build: {
      cssMinify: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      }
    },
    css: {
      devSourcemap: false
    }
  },

  // Route rules for caching
  routeRules: {
    '/': { prerender: true },
    '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/hero.webp': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/logo.webp': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/*.webp': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/*.jpg': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/*.png': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } }
  }
})
