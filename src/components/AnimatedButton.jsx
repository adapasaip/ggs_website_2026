import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated button with multiple variants and hover effects
 */
export const AnimatedButton = ({
  children,
  variant = 'primary', // 'primary', 'secondary', 'accent', 'outline', 'ghost'
  size = 'md', // 'sm', 'md', 'lg'
  animation = 'default', // 'default', 'pulse', 'shimmer', 'glow'
  onClick,
  disabled = false,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-8 py-4 text-sm',
    lg: 'px-12 py-6 text-base',
  };

  const variantClasses = {
    primary: 'bg-gradient-to-br from-primary-600 to-primary-700 text-white hover:from-primary-700 hover:to-primary-800 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50',
    secondary: 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50 shadow-lg hover:shadow-2xl',
    accent: 'bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-cyan-700 shadow-lg hover:shadow-2xl hover:shadow-blue-400/50',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 shadow-lg hover:shadow-2xl',
    ghost: 'text-primary-600 hover:bg-primary-50 shadow-lg hover:shadow-2xl',
  };

  const animationVariants = {
    default: {
      whileHover: { scale: 1.05, y: -2 },
      whileTap: { scale: 0.95 },
    },
    pulse: {
      whileHover: { scale: 1.05, y: -2 },
      whileTap: { scale: 0.95 },
      animate: { boxShadow: ['0 0 20px rgba(26, 150, 255, 0)', '0 0 20px rgba(26, 150, 255, 0.5)', '0 0 20px rgba(26, 150, 255, 0)'] },
    },
    shimmer: {
      whileHover: { scale: 1.05, y: -2 },
      whileTap: { scale: 0.95 },
    },
    glow: {
      whileHover: { scale: 1.05, y: -2, boxShadow: '0 0 40px rgba(26, 150, 255, 0.6)' },
      whileTap: { scale: 0.95 },
    },
  };

  const selectedAnimation = animationVariants[animation] || animationVariants.default;

  return (
    <motion.button
      {...selectedAnimation}
      transition={{ duration: 0.3 }}
      disabled={disabled}
      onClick={onClick}
      className={`
        font-semibold rounded-2xl transition-all duration-500
        uppercase tracking-wider font-heading border-none
        relative overflow-hidden
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {/* Shimmer effect overlay */}
      {animation === 'shimmer' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ left: '-100%' }}
          whileHover={{ left: '100%' }}
          transition={{ duration: 0.5 }}
        />
      )}

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

/**
 * Icon button with animation
 */
export const AnimatedIconButton = ({
  icon: Icon,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const sizeIconClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const variantClasses = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg hover:shadow-2xl',
    secondary: 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50',
    accent: 'bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg hover:shadow-2xl',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
    ghost: 'text-primary-600 hover:bg-primary-50',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={`
        rounded-full flex items-center justify-center transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    >
      <Icon className={sizeIconClasses[size]} />
    </motion.button>
  );
};

/**
 * CTA button with arrow animation
 */
export const AnimatedCTAButton = ({
  children,
  arrow = true,
  variant = 'primary',
  onClick,
  className = '',
  ...props
}) => {
  const ArrowIcon = () => (
    <motion.span
      className="inline-block ml-2"
      initial={{ x: 0 }}
      whileHover={{ x: 5 }}
      transition={{ duration: 0.3 }}
    >
      →
    </motion.span>
  );

  return (
    <AnimatedButton
      variant={variant}
      animation="glow"
      onClick={onClick}
      className={className}
      {...props}
    >
      {children}
      {arrow && <ArrowIcon />}
    </AnimatedButton>
  );
};

/**
 * Loading button with spinner animation
 */
export const AnimatedLoadingButton = ({
  children,
  isLoading = false,
  _variant = 'primary',
  onClick,
  className = '',
  ...props
}) => {
  return (
    <motion.button
      whileHover={!isLoading ? { scale: 1.05, y: -2 } : {}}
      whileTap={!isLoading ? { scale: 0.95 } : {}}
      disabled={isLoading}
      onClick={onClick}
      className={`
        font-semibold rounded-2xl transition-all duration-500
        uppercase tracking-wider font-heading border-none
        px-8 py-4 text-sm
        ${isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <motion.span
          className="inline-flex items-center gap-2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.span
            className="inline-block"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, linear: true }}
          >
            ⚙
          </motion.span>
          Loading...
        </motion.span>
      ) : (
        children
      )}
    </motion.button>
  );
};

