import { motion } from 'framer-motion';
import { Section, Container } from '../../design-system';
import { typography } from '../../design-system/tokens';
import { AVANTAGES } from '../../constants/avantages';

export default function Avantages() {
  return (
    <Section id="avantages" background="gray">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${typography.heading.h2} text-gray-900 mb-4`}>
            Pourquoi nous choisir ?
          </h2>
          <p className={`${typography.body.large} text-gray-600 max-w-2xl mx-auto`}>
            Des avantages qui font la différence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AVANTAGES.map((avantage, index) => (
            <motion.div
              key={avantage.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#54EAFD]/10 rounded-full mb-4">
                <avantage.icon className="text-3xl text-[#54EAFD]" />
              </div>
              <h3 className={`${typography.heading.h5} text-gray-900 mb-2`}>
                {avantage.title}
              </h3>
              <p className={`${typography.body.small} text-gray-600`}>
                {avantage.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
