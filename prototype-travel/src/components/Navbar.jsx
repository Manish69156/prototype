import { useState } from 'react'
import './Navbar.css'

const navigationItems = [
  {
    label: 'Activities',
    cards: [
      { title: 'Mountain trekking', description: 'Find a trail that fits your pace, from gentle walks to high passes.' },
      { title: 'Culture & heritage', description: 'Meet local communities and explore Nepal’s living traditions.' },
      { title: 'Wildlife journeys', description: 'Add a slower, nature-filled escape to your time in the Himalayas.' },
    ],
  },
  {
    label: 'Destination',
    cards: [
      { title: 'Nepal', description: 'Discover mountain trails, historic cities and welcoming villages.' },
      { title: 'Bhutan', description: 'Travel through peaceful valleys and remarkable monasteries.' },
      { title: 'Tibet', description: 'Experience wide-open landscapes and a distinctive mountain culture.' },
    ],
  },
  {
    label: 'Gallery',
    cards: [
      { title: 'On the trail', description: 'A glimpse of the paths, peaks and small moments along the way.' },
      { title: 'People & places', description: 'Stories from the communities that make each journey memorable.' },
      { title: 'Take it in', description: 'Big mountain views, quiet courtyards and everything in between.' },
    ],
  },
  {
    label: 'Guest Book',
    cards: [
      { title: 'A journey remembered', description: '“The people we met made every mile feel special.”' },
      { title: 'Travel at your pace', description: '“Thoughtful planning gave us room to enjoy every moment.”' },
      { title: 'Share your story', description: 'We love hearing what made your time in the Himalayas meaningful.' },
    ],
  },
  {
    label: 'Events & News',
    cards: [
      { title: 'Seasonal journeys', description: 'Explore the best times of year for trails, festivals and landscapes.' },
      { title: 'From the field', description: 'Notes and updates from our team across the Himalayan region.' },
      { title: 'Travel ideas', description: 'Fresh inspiration for the next time you feel like getting away.' },
    ],
  },
  {
    label: 'Company',
    cards: [
      { title: 'Locally rooted', description: 'Our journeys are shaped by the people and places we know well.' },
      { title: 'Meet your guides', description: 'Travel with experienced locals who care about the details.' },
      { title: 'Travel thoughtfully', description: 'We aim to make every trip rewarding for guests and communities.' },
    ],
  },
  {
    label: 'Contact Us',
    cards: [
      { title: 'Talk with our team', description: 'Tell us what you have in mind and we’ll help shape a trip around you.' },
      { title: 'Call us', description: '+977 1-4700714', href: 'tel:+97714700714' },
      { title: 'Send an email', description: 'info@traveltrek.asia', href: 'mailto:info@traveltrek.asia' },
    ],
  },
  {
    label: 'Why Choose Us',
    cards: [
      { title: 'Local knowledge', description: 'Get practical advice from a team that calls this region home.' },
      { title: 'Made for you', description: 'Choose a considered itinerary that reflects your interests and pace.' },
      { title: 'Here when you need us', description: 'Our team supports you before, during and after your journey.' },
    ],
  },
  {
    label: 'Message from the Managing Director',
    cards: [
      { title: 'A personal welcome', description: 'The Himalayas are best experienced with curiosity, care and an open mind.' },
      { title: 'Our promise', description: 'We’re here to help you discover the region with confidence and respect.' },
    ],
  },
]

function Navbar() {
  const [openItem, setOpenItem] = useState(null)
  const selectedItem = navigationItems.find(({ label }) => label === openItem)

  function toggleItem(label) {
    setOpenItem((currentItem) => (currentItem === label ? null : label))
  }

  return (
    <header className="site-header">
      <nav className="primary-nav" aria-label="Main navigation">
        <ul className="primary-nav__list">
          <li className="primary-nav__item">
            <a
              className="primary-nav__link primary-nav__link--home"
              href="#home"
              onClick={() => setOpenItem(null)}
            >
              Home
            </a>
          </li>
          {navigationItems.map(({ label }) => (
            <li className="primary-nav__item" key={label}>
              <button
                className={`primary-nav__link${openItem === label ? ' primary-nav__link--active' : ''}`}
                type="button"
                aria-expanded={openItem === label}
                aria-controls="primary-nav-panel"
                onClick={() => toggleItem(label)}
              >
                {label}
                <span className="primary-nav__chevron" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {selectedItem && (
        <section
          className="nav-panel"
          id="primary-nav-panel"
          aria-label={`${selectedItem.label} information`}
        >
          <div className="nav-panel__heading">
            <div>
              <p className="nav-panel__eyebrow">Explore with us</p>
              <h2>{selectedItem.label}</h2>
            </div>
            <button
              className="nav-panel__close"
              type="button"
              aria-label="Close navigation panel"
              onClick={() => setOpenItem(null)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div className="nav-panel__cards">
            {selectedItem.cards.map(({ title, description, href }) => (
              <article className="nav-panel__card" key={title}>
                <h3>{title}</h3>
                {href ? <a href={href}>{description}</a> : <p>{description}</p>}
              </article>
            ))}
          </div>
        </section>
      )}
    </header>
  )
}

export default Navbar
