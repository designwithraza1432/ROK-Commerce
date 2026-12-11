import React from 'react';
import { motion } from 'motion/react';
import { Headset, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

interface TrustStripProps {
  variant?: 'card' | 'band';
}

export const TrustStrip: React.FC<TrustStripProps> = ({ variant = 'card' }) => {
  const items = [
    {
      icon: Truck,
      title: 'All parcels are COD',
    },
    {
      icon: Headset,
      title: '24/7 Customer Support',
    },
    {
      icon: RefreshCw,
      title: '7D Refund • 15D Exchange',
    },
    {
      icon: ShieldCheck,
      title: '3 months warranty',
    },
  ];

  const renderItems = () =>
    items.map((item) => {
      const Icon = item.icon;
      return (
        <StaggerItem key={item.title}>
          <motion.div
            whileHover={{ x: 3 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-3.5 group"
          >
            <Icon className="w-9 h-9 text-[#111827] group-hover:text-[#1F55FE] transition-colors stroke-[1.5] shrink-0" />
            <span className="text-[14px] font-bold text-[#111827]">{item.title}</span>
          </motion.div>
        </StaggerItem>
      );
    });

  if (variant === 'band') {
    return (
      <section className="w-full bg-[#F5F7FA] border-t border-gray-100 py-8 mt-12">
        <StaggerGrid className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {renderItems()}
        </StaggerGrid>
      </section>
    );
  }

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 my-8">
      <StaggerGrid className="bg-white rounded-xl border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] px-6 sm:px-10 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {renderItems()}
      </StaggerGrid>
    </section>
  );
};
