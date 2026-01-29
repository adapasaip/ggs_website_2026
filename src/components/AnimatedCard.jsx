import React from 'react';
import { motion } from 'framer-motion';

/**
 * Enhanced animated card with multiple hover effects
 */
export const AnimatedCard = ({
  children,
  variant = 'default', // 'default', 'lift', 'scale', 'glow', 'tilt'
  delay = 0,
  className = '',
  ...props
}) => {
  const variants = {
    default: {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      whileHover: { y: -10, boxShadow: '0 25px 50px -12px rgba(107, 114, 128, 0.3)' },
    },
    lift: {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      whileHover: { y: -15, boxShadow: '0 35px 60px -15px rgba(107, 114, 128, 0.4)' },
    },
    scale: {
      initial: { opacity: 0, scale: 0.9 },
      whileInView: { opacity: 1, scale: 1 },
      whileHover: { scale: 1.08, boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.2)' },
    },
    glow: {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      whileHover: { boxShadow: '0 0 40px rgba(107, 114, 128, 0.5)' },
    },
    tilt: {
      initial: { opacity: 0, rotateY: -20 },
      whileInView: { opacity: 1, rotateY: 0 },
      whileHover: { rotateX: 5, rotateY: -5, boxShadow: '0 25px 50px -12px rgba(107, 114, 128, 0.3)' },
    },
  };

  const selectedVariant = variants[variant] || variants.default;

  return (
    <motion.div
      initial={selectedVariant.initial}
      whileInView={selectedVariant.whileInView}
      whileHover={selectedVariant.whileHover}
      whileTap={{ scale: 0.98 }}
      transition={{
        duration: 0.5,
        delay,
        type: 'spring',
        stiffness: 100,
        damping: 10,
      }}
      viewport={{ once: true, amount: 0.2 }}
      className={`transition-all duration-500 cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated service card with icon animation
 */
export const AnimatedServiceCard = ({
  icon: Icon,
  title,
  description,
  delay = 0,
  className = '',
}) => {
  return (
    <AnimatedCard variant="lift" delay={delay} className={`p-8 rounded-3xl glass-card ${className}`}>
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        whileHover={{ scale: 1.2, rotate: 10 }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        viewport={{ once: true }}
        className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center mb-6 mx-auto"
      >
        {Icon && <Icon size={32} className="text-primary-600" />}
      </motion.div>
      <h3 className="text-xl font-heading font-semibold text-center mb-4">{title}</h3>
      <p className="text-center text-black/70">{description}</p>
    </AnimatedCard>
  );
};

/**
 * Animated feature card with image
 */
export const AnimatedFeatureCard = ({
  image,
  title,
  subtitle,
  description,
  delay = 0,
  className = '',
}) => {
  return (
    <AnimatedCard variant="scale" delay={delay} className={`rounded-3xl overflow-hidden glass-card ${className}`}>
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <div className="p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.3 }}
          viewport={{ once: true }}
        >
          {subtitle && (
            <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-2">
              {subtitle}
            </p>
          )}
          <h3 className="text-2xl font-heading font-bold text-black mb-3">{title}</h3>
          <p className="text-black/70 leading-relaxed">{description}</p>
        </motion.div>
      </div>
    </AnimatedCard>
  );
};

/**
 * Animated testimonial card
 */
export const AnimatedTestimonialCard = ({
  quote,
  author,
  role,
  image,
  rating = 5,
  delay = 0,
  className = '',
}) => {
  return (
    <AnimatedCard variant="glow" delay={delay} className={`p-8 rounded-3xl glass-card ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: delay + 0.2 }}
        viewport={{ once: true }}
        className="flex gap-1 mb-4"
      >
        {[...Array(rating)].map((_, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: delay + 0.2 + i * 0.1 }}
            viewport={{ once: true }}
            className="text-cyan-600 text-lg"
          >
            ★
          </motion.span>
        ))}
      </motion.div>

      <motion.blockquote
        className="text-lg font-medium text-black mb-6 italic leading-relaxed"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
        viewport={{ once: true }}
      >
        "{quote}"
      </motion.blockquote>

      <motion.div
        className="flex items-center gap-4"
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: delay + 0.4 }}
        viewport={{ once: true }}
      >
        {image && (
          <motion.img
            src={image}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        )}
        <div>
          <p className="font-semibold text-black">{author}</p>
          <p className="text-sm text-black/60">{role}</p>
        </div>
      </motion.div>
    </AnimatedCard>
  );
};

/**
 * Animated pricing card
 */
export const AnimatedPricingCard = ({
  name,
  price,
  currency = '$',
  period = '/month',
  description,
  features,
  isPopular = false,
  delay = 0,
  className = '',
  ctaText = 'Get in Touch with Us',
}) => {
  return (
    <AnimatedCard
      variant={isPopular ? 'scale' : 'lift'}
      delay={delay}
      className={`p-8 rounded-3xl ${isPopular ? 'ring-2 ring-primary-600 scale-105' : 'glass-card'} ${className}`}
    >
      {isPopular && (
        <motion.div
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 text-white text-center py-2 px-4 rounded-full text-sm font-semibold mb-6 inline-block mx-auto block"
        >
          Most Popular
        </motion.div>
      )}

      <h3 className="text-2xl font-heading font-bold text-center mb-2">{name}</h3>
      <motion.div
        className="text-4xl font-heading font-bold text-center text-primary-600 mb-2"
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: delay + 0.2 }}
        viewport={{ once: true }}
      >
        {currency}{price}
        <span className="text-lg text-black/60">{period}</span>
      </motion.div>

      <p className="text-center text-black/70 mb-8">{description}</p>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: '0 25px 50px -12px rgba(107, 114, 128, 0.3)' }}
        whileTap={{ scale: 0.95 }}
        className={`w-full py-3 px-6 rounded-2xl font-semibold uppercase tracking-wider mb-8 transition-all duration-500 ${
          isPopular
            ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800'
            : 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50'
        }`}
      >
        {ctaText}
      </motion.button>

      <div className="space-y-3">
        {features?.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + 0.3 + index * 0.05 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <motion.div
              whileHover={{ scale: 1.2 }}
              className="w-5 h-5 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0"
            >
              <span className="text-white text-xs font-bold">✓</span>
            </motion.div>
            <span className="text-black/80">{feature}</span>
          </motion.div>
        ))}
      </div>
    </AnimatedCard>
  );
};

