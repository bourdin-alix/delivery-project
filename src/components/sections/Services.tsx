import { motion } from 'framer-motion';
import { Section, Container, Card } from '../../design-system';
import { typography } from '../../design-system/tokens';
import { SERVICES } from '../../constants/services';

export default function Services() {
  return (
    <Section id="services" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${typography.heading.h2} text-gray-900 mb-4`}>
            Nos Services
          </h2>
          <p className={`${typography.body.large} text-gray-600 max-w-2xl mx-auto`}>
            Des solutions de livraison flexibles pour répondre à tous vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card hover>
                <service.icon className="text-5xl text-[#54EAFD] mb-4" />
                <h3 className={`${typography.heading.h4} text-gray-900 mb-3`}>
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
