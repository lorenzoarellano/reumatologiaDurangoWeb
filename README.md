# 🏥 Dr. Edgar Hernández Vargas - Reumatólogo en Durango

<div align="center">

![Nuxt 3](https://img.shields.io/badge/Nuxt-3.13-00DC82?style=for-the-badge&logo=nuxt.js&logoColor=white)
![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

### ✨ Sitio web profesional para consultorio médico especializado en Reumatología ✨

[🌐 **Ver sitio en vivo**](https://reumatologiadurango.com) • [📅 **Agendar cita**](https://wa.me/526181581199) • [⭐ **184 reseñas en Doctoralia**](https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango)

---

![Preview](https://reumatologiadurango.com/social-share-cover.jpg)

</div>

## 🎯 Descripción

Sitio web **moderno, rápido y optimizado** para el Dr. Edgar Hernández Vargas, especialista en reumatología en Durango, México. Diseñado con las mejores prácticas de:

- 🔍 **SEO** - Posicionamiento en buscadores
- 🤖 **AEO** - Optimización para respuestas de IA
- 📍 **GEO** - Posicionamiento geográfico local
- 🏷️ **Schema.org** - Datos estructurados para Rich Snippets

---

## 🛠️ Stack Tecnológico

<table>
<tr>
<td align="center" width="150">
<img src="https://nuxt.com/assets/design-kit/icon-green.svg" width="50" height="50" alt="Nuxt"/>
<br><strong>Nuxt 3</strong>
<br><sub>Framework SSR</sub>
</td>
<td align="center" width="150">
<img src="https://vuejs.org/images/logo.png" width="50" height="50" alt="Vue"/>
<br><strong>Vue 3</strong>
<br><sub>Composition API</sub>
</td>
<td align="center" width="150">
<img src="https://www.typescriptlang.org/icons/icon-48x48.png" width="50" height="50" alt="TypeScript"/>
<br><strong>TypeScript</strong>
<br><sub>Type Safety</sub>
</td>
<td align="center" width="150">
<img src="https://tailwindcss.com/_next/static/media/tailwindcss-mark.3c5441fc7a190fb1800d4a5c7f07ba4b1345a9c8.svg" width="50" height="50" alt="Tailwind"/>
<br><strong>TailwindCSS</strong>
<br><sub>Utility-First CSS</sub>
</td>
</tr>
<tr>
<td align="center" width="150">
<img src="https://greensock.com/uploads/monthly_2020_03/tweenmax.png.cf27916e926fbb328ff214f66b4c8429.png" width="50" height="50" alt="GSAP"/>
<br><strong>GSAP</strong>
<br><sub>Animaciones</sub>
</td>
<td align="center" width="150">
<img src="https://www.gstatic.com/devrel-devsite/prod/v1e96e805eb0809e7cbeac695298cd248d65f8e94c62da94b667617a4a7ece2f4/firebase/images/touchicon-180.png" width="50" height="50" alt="Firebase"/>
<br><strong>Firebase</strong>
<br><sub>Hosting</sub>
</td>
<td align="center" width="150">
<img src="https://upload.wikimedia.org/wikipedia/commons/a/a7/Google_Analytics_logo.svg" width="50" height="50" alt="GTM"/>
<br><strong>GTM</strong>
<br><sub>Analytics</sub>
</td>
<td align="center" width="150">
<img src="https://www.svgrepo.com/show/354202/posthtml.svg" width="50" height="50" alt="PWA"/>
<br><strong>PWA</strong>
<br><sub>App Instalable</sub>
</td>
</tr>
</table>

---

## ✨ Características Principales

<table>
<tr>
<td>

### 🎨 Diseño
- Interfaz moderna y elegante
- 100% Responsive (Mobile-First)
- Paleta de colores profesional médica
- Tipografía optimizada (Oswald + Open Sans)

</td>
<td>

### ⚡ Performance
- Server-Side Rendering (SSR)
- Imágenes optimizadas (WebP)
- Lazy Loading inteligente
- Core Web Vitals optimizados

</td>
</tr>
<tr>
<td>

### 🔍 SEO & Marketing
- Meta tags dinámicos
- Open Graph & Twitter Cards
- Schema.org (LocalBusiness, Physician)
- Sitemap XML automático
- Geo tags para SEO local

</td>
<td>

### 🛡️ Legal & UX
- Banner de cookies GDPR
- Modal de preferencias de cookies
- Políticas de privacidad
- Términos y condiciones
- Botón flotante de WhatsApp

</td>
</tr>
</table>

---

## 📁 Estructura del Proyecto

```
📦 reumatologiaDurangoWeb
├── 📂 assets/
│   └── 📂 css/
│       └── main.css              # Estilos globales con Tailwind
│
├── 📂 components/
│   ├── 📂 sections/              # Secciones de landing page
│   │   ├── HeroSection.vue       # Hero con CTA principal
│   │   ├── AboutSection.vue      # Información del doctor
│   │   ├── ServicesSection.vue   # Servicios médicos
│   │   ├── TestimonialsSection   # Testimonios de pacientes
│   │   ├── FaqSection.vue        # Preguntas frecuentes
│   │   ├── ContactSection.vue    # Información de contacto
│   │   ├── CtaSection.vue        # Call to Action final
│   │   └── ParallaxDivider.vue   # Divisores con efecto parallax
│   │
│   ├── TheHeader.vue             # Navegación principal
│   ├── TheFooter.vue             # Pie de página
│   ├── WhatsAppButton.vue        # Botón flotante WhatsApp
│   ├── CookieBanner.vue          # Banner de cookies
│   ├── CookiesModal.vue          # Configuración de cookies
│   ├── PrivacyModal.vue          # Aviso de privacidad
│   └── TermsModal.vue            # Términos y condiciones
│
├── 📂 composables/
│   ├── useGsapAnimations.ts      # Animaciones reutilizables
│   └── useSiteConfig.ts          # Configuración centralizada
│
├── 📂 layouts/
│   └── default.vue               # Layout principal
│
├── 📂 pages/
│   └── index.vue                 # Página principal
│
├── 📂 plugins/
│   └── gsap.client.ts            # Registro de plugins GSAP
│
├── 📂 public/                    # Assets estáticos
│   ├── manifest.json             # PWA manifest
│   ├── sitemap.xml               # Mapa del sitio
│   ├── robots.txt                # Directivas para bots
│   └── *.webp                    # Imágenes optimizadas
│
├── nuxt.config.ts                # Configuración de Nuxt
├── tailwind.config.ts            # Configuración de Tailwind
├── firebase.json                 # Configuración de Firebase
├── tsconfig.json                 # Configuración TypeScript
└── package.json                  # Dependencias
```

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** 18+ 
- **npm**, **pnpm** o **yarn**

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/lorenzoarellano/reumatologiaDurangoWeb.git

# 2. Navegar al directorio
cd reumatologiaDurangoWeb

# 3. Instalar dependencias
npm install

# 4. Iniciar servidor de desarrollo
npm run dev
```

🎉 **¡Listo!** El sitio estará disponible en `http://localhost:3000`

### Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | 🔥 Inicia el servidor de desarrollo con HMR |
| `npm run build` | 📦 Compila para producción (SSR) |
| `npm run generate` | 🌐 Genera sitio estático (SSG) |
| `npm run preview` | 👁️ Vista previa de build de producción |
| `npm run lint` | ✨ Ejecuta ESLint y corrige errores |

---

## 🌐 Despliegue

### Firebase Hosting

```bash
# Generar sitio estático
npm run generate

# Desplegar a Firebase
npx firebase deploy
```

---

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| 🔵 Primary | `#4e5b7f` | Color principal - headers, botones |
| 🔷 Secondary | `#98a6bf` | Color secundario - fondos suaves |
| 🔴 Accent | `#e62e20` | Acentos y CTAs importantes |
| 🔹 Cream | `#0b8abf` | Destacados y enlaces |

---

## 🩺 Especialidades Médicas

<table>
<tr>
<td>💪 Artritis Reumatoide</td>
<td>🦴 Osteoporosis</td>
<td>🔬 Lupus Eritematoso</td>
</tr>
<tr>
<td>🌡️ Fibromialgia</td>
<td>⚗️ Gota</td>
<td>🔗 Espondilitis Anquilosante</td>
</tr>
<tr>
<td>🧬 Enfermedades Autoinmunes</td>
<td>🦵 Artritis Psoriásica</td>
<td>💉 Terapias Biológicas</td>
</tr>
</table>

---

## 📍 Ubicaciones del Consultorio

<table>
<tr>
<th>🏥 Hospital San Jorge</th>
<th>🏢 Medical Center Torre V1</th>
</tr>
<tr>
<td>
📍 Av. Gral. Lázaro Cárdenas Sur 249<br>
📞 <a href="tel:+526181581199">618 158 1199</a><br>
💬 <a href="https://wa.me/526181581199">WhatsApp</a>
</td>
<td>
📍 Av. Universidad 234, Lomas del Guadiana<br>
📞 <a href="tel:+526181302859">618 130 2859</a><br>
💬 <a href="https://wa.me/526181302859">WhatsApp</a>
</td>
</tr>
</table>

---

## 📊 Credenciales Médicas

| Certificación | Cédula Profesional |
|--------------|-------------------|
| Medicina General | `3538690` |
| Reumatología | `6745724` |

---

## 📄 Licencia

Este proyecto es **privado** y pertenece al Dr. Edgar Hernández Vargas.

© 2024-2026 Dr. Edgar Hernández Vargas. Todos los derechos reservados.

---

<div align="center">

### Desarrollado con ❤️ por [DoctorDigitalMx](https://doctordigital.mx)

[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/people/Dr-Edgar-Hern%C3%A1ndez-Vargas-Reumatologo/100046933395173/)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/dredgarhdezreuma)
[![Doctoralia](https://img.shields.io/badge/Doctoralia-00B8A9?style=for-the-badge)](https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango)
[![Website](https://img.shields.io/badge/Website-4e5b7f?style=for-the-badge&logo=google-chrome&logoColor=white)](https://reumatologiadurango.com)

---

⭐ **¿Te gustó este proyecto? ¡Dale una estrella!** ⭐

</div>
