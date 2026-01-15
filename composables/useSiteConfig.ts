// Site configuration composable
export const useDoctorConfig = () => {
  const siteConfig = {
    name: 'Dr. Edgar Hernández Vargas',
    title: 'Reumatólogo en Durango',
    description: 'Especialista en enfermedades reumáticas, autoinmunes, artritis, lupus, fibromialgia y osteoporosis.',
    url: 'https://reumatologiadurango.com',
    
    contact: {
      hospitalSanJorge: '6181581199',
      torreV1: '6181302859',
      whatsappHospital: '526181581199',
      whatsappTorreV1: '526181302859'
    },
    
    social: {
      facebook: 'https://www.facebook.com/people/Dr-Edgar-Hern%C3%A1ndez-Vargas-Reumatologo/100046933395173/',
      instagram: 'https://www.instagram.com/dredgarhdezreuma',
      doctoralia: 'https://www.doctoralia.com.mx/edgar-hernandez-vargas/reumatologo/durango'
    },
    
    locations: [
      {
        name: 'Hospital San Jorge',
        address: 'Avenida General Lázaro Cárdenas Sur 249, Durango',
        phone: '6181581199',
        whatsapp: '526181581199'
      },
      {
        name: 'Medical Center Torre V1',
        address: 'Avenida Universidad 234, Lomas del Guadiana, Durango',
        phone: '6181302859',
        whatsapp: '526181302859'
      }
    ],
    
    credentials: {
      generalMedicine: '3538690',
      rheumatology: '6745724'
    },
    
    rating: {
      score: 5,
      count: 184,
      platform: 'Doctoralia'
    }
  }

  const getWhatsAppLink = (phone: string, message: string = '') => {
    const encodedMessage = encodeURIComponent(message || 'Hola, me gustaría agendar una cita con el Dr. Edgar Hernández Vargas')
    return `https://wa.me/${phone}?text=${encodedMessage}`
  }

  const getPhoneLink = (phone: string) => {
    return `tel:+52${phone}`
  }

  return {
    siteConfig,
    getWhatsAppLink,
    getPhoneLink
  }
}
