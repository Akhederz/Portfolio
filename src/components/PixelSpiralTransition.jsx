import { motion, useScroll, useTransform } from 'framer-motion';

export function PixelSpiralTransition({ simpleView }) {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.1, 0.25], [0, simpleView ? 0.2 : 1]);
  const scale = useTransform(scrollYProgress, [0.1, 0.4], [1.2, 0.8]);

  const pixels = Array.from({ length: 60 }, (_, i) => i);

  return (
    <section className={`pixel-transition ${simpleView ? 'reduced' : ''}`}>
      <motion.div className="pixel-cloud" style={{ opacity, scale }}>
        {pixels.map((pixel) => (
          <span
            key={pixel}
            className="spiral-pixel"
            style={{
              '--i': pixel,
              '--radius': `${70 + (pixel % 12) * 10}px`,
              '--delay': `${pixel * -0.06}s`,
            }}
          />
        ))}
      </motion.div>
    </section>
  );
}
