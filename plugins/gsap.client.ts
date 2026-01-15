import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export default defineNuxtPlugin(() => {
  if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
    
    // Optimize GSAP for performance
    gsap.config({
      nullTargetWarn: false,
      force3D: true // Use GPU acceleration
    })
    
    // Reduce motion for users who prefer it
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      gsap.globalTimeline.timeScale(0) // Disable animations
    }

    // Lazy initialize ScrollTrigger after page load
    ScrollTrigger.config({
      limitCallbacks: true, // Improves performance
      ignoreMobileResize: true
    })
  }

  return {
    provide: {
      gsap,
      ScrollTrigger
    }
  }
})
