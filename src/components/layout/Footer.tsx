import { Container, Logo } from '../../design-system';
import { transitions, typography } from '../../design-system/tokens';
import { FOOTER_LINKS, FOOTER_CONTACT, COMPANY_INFO } from '../../constants/footer';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* À propos */}
          <div className="h-full">
            <div className="flex items-center gap-3 mb-4">
              <Logo
                size="sm"
                color="white"
                hoverEffect="colorChange"
                href="#"
              />
              <h3 className={`${typography.heading.h4} text-white`}>
                {COMPANY_INFO.name}
              </h3>
            </div>
            <p className={typography.body.small}>{COMPANY_INFO.description}</p>
          </div>

          {/* Liens rapides */}
          <div className="h-full ml-10">
            <h4 className={`${typography.weight.semibold} text-white mb-3`}>
              Liens rapides
            </h4>
            <ul className={`space-y-2 ${typography.body.small}`}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`hover:text-white ${transitions.base}`}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="h-full">
            <h4 className={`${typography.weight.semibold} text-white mb-3`}>
              Contact
            </h4>
            <p className={typography.body.small}>Email: {FOOTER_CONTACT.email}</p>
            <p className={typography.body.small}>Tél: {FOOTER_CONTACT.phone}</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm">
          <p>
            &copy; {COMPANY_INFO.year} {COMPANY_INFO.name}. Tous droits réservés.
          </p>
        </div>
      </Container>
    </footer>
  );
}
