import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Section, Container, Input, Textarea, Button } from '../../design-system';
import { typography } from '../../design-system/tokens';
import { CONTACT_INFO } from '../../constants/contact';

const contactSchema = z.object({
  nom: z.string().min(2, { message: 'Le nom doit contenir au moins 2 caractères' }),
  email: z.string().email({ message: 'Email invalide' }),
  telephone: z.string().min(10, { message: 'Numéro de téléphone invalide' }),
  message: z.string().min(10, { message: 'Le message doit contenir au moins 10 caractères' }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log(data);
    alert('Message envoyé avec succès !');
    reset();
  };

  return (
    <Section id="contact" background="white">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`${typography.heading.h2} text-gray-900 mb-4`}>
            Contactez-nous
          </h2>
          <p className={`${typography.body.large} text-gray-600 max-w-2xl mx-auto`}>
            Une question ? Un projet ? Notre équipe est à votre écoute
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className={`${typography.heading.h3} text-gray-900 mb-6`}>
              Informations de contact
            </h3>

            <div className="space-y-6">
              {CONTACT_INFO.map((info) => (
                <div key={info.title} className="flex items-start gap-4">
                  <info.icon className="text-2xl text-[#54EAFD] mt-1" />
                  <div>
                    <h4 className={`${typography.weight.semibold} text-gray-900`}>
                      {info.title}
                    </h4>
                    <p className="text-gray-600 whitespace-pre-line">
                      {info.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Formulaire de contact */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <Input
              {...register('nom')}
              label="Nom complet"
              type="text"
              placeholder="Jean Dupont"
              error={errors.nom?.message}
            />

            <Input
              {...register('email')}
              label="Email"
              type="email"
              placeholder="jean.dupont@example.com"
              error={errors.email?.message}
            />

            <Input
              {...register('telephone')}
              label="Téléphone"
              type="tel"
              placeholder="06 12 34 56 78"
              error={errors.telephone?.message}
            />

            <Textarea
              {...register('message')}
              label="Message"
              placeholder="Votre message..."
              error={errors.message?.message}
            />

            <Button type="submit" variant="primary" fullWidth>
              Envoyer le message
            </Button>
          </motion.form>
        </div>
      </Container>
    </Section>
  );
}
