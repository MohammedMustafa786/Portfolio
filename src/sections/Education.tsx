import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education } from '../data/constants';
import SectionHeading from '../components/SectionHeading';

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Education"
          subtitle="My academic journey"
        />

        <div ref={ref} className="mt-12 lg:mt-16 relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-0.5 bg-primary-100" />

          <div className="space-y-8">
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-16 sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 sm:left-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-primary-100 top-1.5 z-10" />
                
                <div className="bg-white rounded-xl border border-slate-100 p-6 hover:shadow-md hover:border-primary-200 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{item.degree}</h3>
                      <div className="flex items-center gap-1.5 text-slate-500 text-sm mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.institution}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-sm flex-shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.duration}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-50 rounded-lg">
                    <GraduationCap className="w-4 h-4 text-primary-600" />
                    <span className="text-sm font-semibold text-primary-700">
                      {item.gradeLabel}: {item.grade}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
