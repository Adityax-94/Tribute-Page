function GallerySection({
  standupImage,
  chessImage,
  audienceImage,
  eventImage,
  mediaImage,
  liveStreamImage,
  collabImage,
  tourImage,
  contentImage,
}) {
  return (
    <section id="gallery" className="py-5">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold">Gallery</h2>

        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={standupImage} alt="Samay Raina Stand-up Performance" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={chessImage} alt="Samay Raina Chess Streaming" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={audienceImage} alt="Samay Raina with Audience" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={eventImage} alt="Samay Raina at Comedy Event" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={mediaImage} alt="Samay Raina Media Appearance" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={liveStreamImage} alt="Samay Raina Live Stream" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={collabImage} alt="Samay Raina Collaboration" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={tourImage} alt="Samay Raina Tour Performance" />
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="gallery-img">
              <img src={contentImage} alt="Samay Raina Content Creation" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GallerySection
