import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import FootballAgents from '../components/FootballAgents'
import FootballTryoutSteps from '../components/FootballTryoutSteps'
import CoreValues from '../components/CoreValues'
import AboutAgent from '../components/AboutAgent'
import FootballBusinessService from '../components/FootballBusinessService'
import FootballScouts from '../components/FootballScouts'
import ClubsCarousel from '../components/ClubsCarousel'
import Footer from '../components/Footer'
import '../styles/Home.css'

function Home() {
  return (
    <div className="nodejs-home">
      <Header />
      <main>
        <HeroSection />
        <FootballAgents />
        <FootballTryoutSteps />
        <CoreValues />
        <AboutAgent />
        <FootballBusinessService />
        <FootballScouts />
        <ClubsCarousel />
      </main>
      <Footer />
    </div>
  )
}

export default Home



