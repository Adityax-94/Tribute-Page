import heroImage from './assets/main.webp'
import portraitImage from './assets/potrait.webp'
import standupImage from './assets/standup.webp'
import chessImage from './assets/chess.webp'
import audienceImage from './assets/audience.jpg'
import eventImage from './assets/event.png'
import mediaImage from './assets/media.jpg'
import liveStreamImage from './assets/live stream.avif'
import collabImage from './assets/collab.jpg'
import tourImage from './assets/tour.avif'
import contentImage from './assets/content.png'
import AboutSection from './components/AboutSection'
import AchievementsSection from './components/AchievementsSection'
import CareerTimeline from './components/CareerTimeline'
import GallerySection from './components/GallerySection'
import HeroSection from './components/HeroSection'
import LegacySection from './components/LegacySection'
import Navbar from './components/Navbar'
import PageFooter from './components/PageFooter'
import QuoteSection from './components/QuoteSection'
import './App.css'
import LiveShow from './components/LiveShow'

function App() {
  return (
    <div>
      <Navbar />
      <HeroSection samay={heroImage} />
      <AboutSection portraitImage={portraitImage} />
      <CareerTimeline />
      <AchievementsSection />
      <QuoteSection />
      <GallerySection
        standupImage={standupImage}
        chessImage={chessImage}
        audienceImage={audienceImage}
        eventImage={eventImage}
        mediaImage={mediaImage}
        liveStreamImage={liveStreamImage}
        collabImage={collabImage}
        tourImage={tourImage}
        contentImage={contentImage}
      />
      <LegacySection />
      <LiveShow/>
      <PageFooter />
    </div>
  )
}

export default App
