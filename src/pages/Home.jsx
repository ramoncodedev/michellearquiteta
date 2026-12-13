import Hero from '../sections/Hero.jsx'
import Shows from '../sections/Shows.jsx'
import FeaturedProjects from '../sections/FeaturedProjects.jsx'
import About from '../sections/About.jsx'
import Services from '../sections/Services.jsx'
import Process from '../sections/Process.jsx'
import Faq from '../sections/Faq.jsx'
import Contact from '../sections/Contact.jsx'
import useSeo from '../lib/useSeo.js'

export default function Home() {
  useSeo('/')
  return (
    <>
      <Hero />
      <Shows />
      <FeaturedProjects />
      <About />
      <Services />
      <Process />
      <Faq />
      <Contact />
    </>
  )
}
