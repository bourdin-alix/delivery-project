import { motion } from 'framer-motion';
import { Button } from '../../design-system';
import { typography } from '../../design-system/tokens';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-car-lights.jpg"
          alt="Car headlights"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay with animation */}
        <motion.div
          className="absolute inset-0 bg-black"
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
        ></motion.div>
      </div>

      {/* Blue light effect */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#54EAFD]/20 rounded-full blur-3xl z-0"></div>

      {/* Text  */}
      <div className="absolute bottom-20 right-10 md:right-20 z-10 max-w-2xl">
        <motion.div
          initial={{
            opacity: 0,
            filter: "blur(30px) brightness(0.1)",
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            filter: "blur(0px) brightness(1)",
            scale: 1
          }}
          transition={{
            duration: 1.6,
            ease: "easeOut"
          }}
          style={{
            textShadow: '0 0 40px rgba(255, 255, 255, 0.3)',
          }}
        >
          {/* Halo lumineux autour du texte */}
          <div
            className="absolute inset-0 blur-2xl -z-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 70%)'
            }}
          ></div>

          <h1 className={`${typography.heading.h1} text-white mb-4`}>
            Livraison rapide <br />
            <span
              className="text-[#54EAFD]"
              style={{ textShadow: '0 0 30px rgba(84, 234, 253, 0.8), 0 0 60px rgba(84, 234, 253, 0.4)' }}
            >
              partout en France
            </span>
          </h1>
          <p className={`${typography.body.large} text-gray-100 mb-6 drop-shadow-lg`}>
            Des solutions de livraison adaptées à vos besoins, avec un service de qualité et une traçabilité en temps réel.
          </p>
          <div className="flex gap-4">
            <Button href="#contact" variant="primary">
              Demander un devis
            </Button>
            <Button href="#services" variant="secondary">
              Nos services
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
