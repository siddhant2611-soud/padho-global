'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'motion/react';

const stats = [
  { value: 1000, suffix: '+', label: 'Students Guided' },
  { value: 100, suffix: '+', label: 'Medical Institutions' },
  { value: 4, suffix: '', label: 'Countries' },
  { value: 95, suffix: '%', label: 'Student Satisfaction' },
];

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;
      const duration = 2000; // 2 seconds

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);
        
        // Easing function (easeOutExpo)
        const ease = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
        
        setCount(Math.floor(end * ease));

        if (progress < duration) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [end, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="py-8 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-primary rounded-[24px] p-8 lg:p-12 text-white relative overflow-hidden shadow-lg shadow-blue-200">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x divide-white/20 relative z-10">
            {stats.map((stat, idx) => (
              <div key={idx} className={`text-center ${idx % 2 === 0 ? 'border-none' : 'border-none'} lg:px-4 flex flex-col justify-center`}>
                <div className="text-4xl md:text-5xl font-bold font-poppins mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[10px] sm:text-xs font-medium text-blue-100 uppercase tracking-widest opacity-90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
