import './Navbar.css'

const navigationItems = [
  { label: 'Activities', href: '#home', hasDropdown: true },
  { label: 'Destination', href: '#home', hasDropdown: true },
  { label: 'Gallery', href: '#home' },
  { label: 'Guest Book', href: '#home' },
  { label: 'Events & News', href: '#home' },
  { label: 'Company', href: '#home', hasDropdown: true },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Home', href: '#home', active: true },
  { label: 'Why Choose Us', href: '#home' },
  { label: 'Message from the Managing Director', href: '#home' },
]

function Navbar() {
  return (
    <header className="site-header">
      <nav className="primary-nav" aria-label="Main navigation">
        <ul className="primary-nav__list">
          {navigationItems.map(({ label, href, hasDropdown, active }) => (
            <li className="primary-nav__item" key={label}>
              <a
                className={`primary-nav__link${active ? ' primary-nav__link--active' : ''}${hasDropdown ? ' primary-nav__link--dropdown' : ''}`}
                href={href}
                aria-current={active ? 'page' : undefined}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
