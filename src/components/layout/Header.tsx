import { transitions } from '../../design-system/tokens';

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#avantages', label: 'Avantages' },
  { href: '#partenaires', label: 'Partenaires' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-black/20 backdrop-blur-sm z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="block group">
          <img
            src="/images/logo.png"
            alt="Stanislas logo"
            className="h-20 w-auto drop-shadow-2xl brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-[filter] duration-300"
          />
        </a>

        <ul className="hidden md:flex gap-8 text-md font-medium text-white">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`hover:text-[#54EAFD] drop-shadow-md ${transitions.base}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="md:hidden text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
