function AboutSection({ portraitImage }) {
    return (
        <section id="about" className="py-5">
            <div className="container">
                <h2 className="text-center mb-5 fw-bold">About Samay Raina</h2>

                <div className="row align-items-center">
                    <div className="col-lg-6 mb-4 mb-lg-0">
                        <img 
                            src={portraitImage}
                            alt="Samay Raina Portrait"
                            className="img-fluid rounded shadow"
                        />
                    </div>

                    <div className="col-lg-6">
                        <h3 className="mb-3">Background & Rise to Fame</h3>
                        <p>
                            Samay Raina is one of India's most talented and versatile entertainers. Born and
                            raised in India, he discovered his passion for stand-up comedy at a young age and
                            quickly became known for his witty humor and unique comedic style.
                        </p>
                        <p>
                            His breakthrough came through his participation in the comedy competition
                            <strong> Comicstaan</strong>, where his performances captivated audiences and judges
                            alike. What sets Samay apart is his ability to blend humor with intellectual banter,
                            often incorporating references to chess and current events.
                        </p>
                        <p>
                            Over the years, Samay has built a massive following on YouTube, Twitch, and Instagram.
                            He has collaborated with fellow comedians and created original content that showcases
                            both his comedic talent and his passion for chess. His streams and videos have been
                            viewed by millions, making him one of India's most influential digital entertainers.
                        </p>
                        <p>
                            Today, Samay Raina represents a new generation of Indian entertainers who have
                            successfully leveraged digital platforms to reach global audiences while staying
                            connected to their roots.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutSection
