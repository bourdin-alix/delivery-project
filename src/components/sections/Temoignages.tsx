import { FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Section, Container } from '../../design-system';
import { typography } from '../../design-system/tokens';
import { TEMOIGNAGES } from '../../constants/temoignages';

export default function Temoignages() {
  return (
    <Section id="temoignages" background="gray">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${typography.heading.h2} text-gray-900 mb-4`}>
            Témoignages Clients
          </h2>
          <p className={`${typography.body.large} text-gray-600 max-w-2xl mx-auto`}>
            Ce que nos clients disent de nous
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEMOIGNAGES.map((temoignage, index) => (
            <motion.div
              key={temoignage.nom}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-md"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(temoignage.note)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">
                "{temoignage.texte}"
              </p>
              <div>
                <p className={`${typography.weight.semibold} text-gray-900`}>
                  {temoignage.nom}
                </p>
                <p className={`${typography.body.small} text-gray-500`}>
                  {temoignage.entreprise}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
