import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';

interface WordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const LitWord: React.FC<WordProps> = ({ word, range, progress }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.28em] transition-none">
      {word}
    </motion.span>
  );
};

interface ManifestoTextProps {
  text: string;
  className?: string;
}

export const ManifestoText: React.FC<ManifestoTextProps> = ({ text, className = '' }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.45'],
  });

  const words = text.split(' ');

  return (
    <p
      ref={ref}
      className={className}
      style={{ color: 'var(--lp-ink)' }}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, (i + 2.2) / words.length);
        return (
          <LitWord
            key={`${word}-${i}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
          />
        );
      })}
    </p>
  );
};
