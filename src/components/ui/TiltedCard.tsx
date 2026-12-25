'use client';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const spring = { damping: 30, stiffness: 120, mass: 1.5 };

interface TiltedCardProps {
  children: React.ReactNode;
  className?: string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
}

export default function TiltedCard({
  children,
  className = '',
  rotateAmplitude = 10,
  scaleOnHover = 1.03,
}: TiltedCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);
  const scale   = useSpring(1, spring);

  // Mouse only: on touch screens a tap would leave the card stuck at an angle
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!ref.current || e.pointerType !== 'mouse') return;
    const rect = ref.current.getBoundingClientRect();
    const ox = e.clientX - rect.left - rect.width / 2;
    const oy = e.clientY - rect.top - rect.height / 2;
    rotateX.set((oy / (rect.height / 2)) * -rotateAmplitude);
    rotateY.set((ox / (rect.width  / 2)) *  rotateAmplitude);
  }

  function onPointerEnter(e: React.PointerEvent) { if (e.pointerType === 'mouse') scale.set(scaleOnHover); }
  function onPointerLeave() { scale.set(1); rotateX.set(0); rotateY.set(0); }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, scale, transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
