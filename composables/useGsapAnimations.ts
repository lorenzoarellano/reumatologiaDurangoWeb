import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const useGsapAnimations = () => {
  const { $gsap, $ScrollTrigger } = useNuxtApp()
  
  const initScrollAnimations = () => {
    if (typeof window === 'undefined') return

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger)

    // Fade in animations
    gsap.utils.toArray<HTMLElement>('[data-aos="fade-in"]').forEach((element) => {
      gsap.fromTo(element, 
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Fade up animations
    gsap.utils.toArray<HTMLElement>('[data-aos="fade-up"]').forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Fade right animations
    gsap.utils.toArray<HTMLElement>('[data-aos="fade-right"]').forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Fade left animations
    gsap.utils.toArray<HTMLElement>('[data-aos="fade-left"]').forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Scale in animations
    gsap.utils.toArray<HTMLElement>('[data-aos="scale-in"]').forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }

  const animateElement = (element: HTMLElement | string, animation: gsap.TweenVars) => {
    return gsap.to(element, animation)
  }

  const animateFrom = (element: HTMLElement | string, from: gsap.TweenVars, to: gsap.TweenVars) => {
    return gsap.fromTo(element, from, to)
  }

  return {
    gsap,
    ScrollTrigger,
    initScrollAnimations,
    animateElement,
    animateFrom
  }
}
