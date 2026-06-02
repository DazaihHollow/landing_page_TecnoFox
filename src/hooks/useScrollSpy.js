import { useState, useEffect } from 'react'

const SECTIONS = ['inicio', 'marcas', 'catalogo', 'nosotros', 'contacto']

export function useScrollSpy(offset = 100) {
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const handleScroll = () => {
      let current = ''

      SECTIONS.forEach((section) => {
        const element = document.getElementById(section)
        if (element) {
          const sectionTop = element.offsetTop
          if (window.pageYOffset >= sectionTop - offset) {
            current = section
          }
        }
      })

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [offset])

  return activeSection
}
