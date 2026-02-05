import { motion } from 'framer-motion';
import { Section, Container, Card } from '../../design-system';
import { typography } from '../../design-system/tokens';
import { PARTENAIRES } from '../../constants/partenaires';

export default function Partenaires() {
  return (
    <Section id="partenaires" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${typography.heading.h2} text-gray-900 mb-4`}>
            Nos Partenaires
          </h2>
          <p className={`${typography.body.large} text-gray-600 max-w-2xl mx-auto`}>
            Ils nous font confiance pour leurs livraisons
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {PARTENAIRES.map((partenaire, index) => (
            <motion.div
              key={partenaire}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card hover padding="sm">
                <span className="text-gray-700 font-semibold text-center block">
                  {partenaire}
                </span>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
