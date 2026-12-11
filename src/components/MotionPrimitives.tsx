import React from 'react';
import { motion } from 'motion/react';

export const EASE_SETTLE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 'some' as const,
  margin: '80px 0px 80px 0px',
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const RevealSection: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 14,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0.92, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.4, delay, ease: EASE_SETTLE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
  staggerDelay = 0.055,
  immediate = false,
}) => {
  return (
    <motion.div
      initial={immediate ? 'hiddenImmediate' : 'hidden'}
      {...(immediate
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: VIEWPORT_CONFIG })}
      variants={{
        hidden: {},
        hiddenImmediate: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const staggerItemVariants = {
  hidden: { opacity: 0.92, y: 14 },
  hiddenImmediate: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EASE_SETTLE },
  },
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div variants={staggerItemVariants} className={className}>
      {children}
    </motion.div>
  );
};
