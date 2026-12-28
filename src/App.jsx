import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import CredentialsSection from './components/CredentialsSection'
import ExperienceSection from './components/ExperienceSection'
import HeroBanner from './components/HeroBanner'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import SmoothScroll from './components/SmoothScroll'

function App() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <HeroBanner />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  )
}

export default App
