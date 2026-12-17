import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span aria-hidden="true">✳</span>
          Himalayas adventure travel &amp; trek company
        </p>
        <h1>
          Find your own kind of <em>Himalaya.</em>
        </h1>
        <p className="hero-description">
          From high mountain trails to quiet moments in old cities, discover
          Nepal with people who call it home.
        </p>
        <a className="button button-dark" href="#contact">
          Explore our journeys <span aria-hidden="true">↗</span>
        </a>
        <p className="hero-note">Thoughtful Himalayan journeys since 1993.</p>
      </div>

      <figure className="hero-image">
        <img
          src="https://www.traveltrek.asia/images/banners/mt.jpg"
          alt="Travelers making their way through the snowy Himalayas"
        />
        <figcaption>
          <span>NEPAL · BHUTAN · TIBET</span>
          The mountains are calling
        </figcaption>
      </figure>
    </section>
  )
}

export default Hero
