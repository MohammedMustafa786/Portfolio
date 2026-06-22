import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { stats } from '../data/constants';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me better"
        />

        <div ref={ref} className="mt-12 lg:mt-16">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 space-y-5"
            >
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                I am a <span className="font-semibold text-slate-800">Final-year Computer Science Engineering student</span> with a{' '}
                <span className="font-semibold text-primary-600">9.3 CGPA</span>, pursuing a career in Data Science and Analytics.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-800">IBM-certified in Data Science</span> with hands-on experience in:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Python', 'SQL', 'Power BI', 'Machine Learning', 'Data Visualization', 'Explainable AI'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-primary-50 text-primary-700 text-sm font-medium rounded-lg border border-primary-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed">
                Passionate about transforming data into actionable insights and solving real-world
                problems using analytics and machine learning.
              </p>
            </motion.div>

            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-slate-50 border border-slate-100 rounded-xl p-5 text-center hover:shadow-md hover:border-primary-200 transition-all duration-300"
                >
                  <div className="text-3xl font-bold text-primary-600 mb-1">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      inView={inView}
                    />
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
