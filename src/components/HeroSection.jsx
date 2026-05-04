function HeroSection({ samay }) {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <h1>Tribute to Samay Raina</h1>
        <p className="tagline">Comedian, Chess Streamer, and Digital Entertainer</p>

        <img
          src={samay}
          alt="Samay Raina - Comedian and Chess Streamer"
          className="hero-image"
        />
      </div>
    </section>
  )
}

export default HeroSection
