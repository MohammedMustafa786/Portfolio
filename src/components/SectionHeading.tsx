import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionHeadingProps {
  title: string;
  subtitle: string;
}

const SectionHeading = ({ title, subtitle }: SectionHeadingProps) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">{title}</h2>
      <p className="mt-3 text-slate-500 text-base sm:text-lg">{subtitle}</p>
      <div className="mt-4 mx-auto w-16 h-1 bg-primary-500 rounded-full" />
    </motion.div>
  );
};

export default SectionHeading;
