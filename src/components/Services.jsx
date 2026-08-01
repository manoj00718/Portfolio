import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { skillsContent } from '../data/portfolioData';

// One step in the process. Lights up in red as the scroll-driven progress line
// reaches it — same idea as before, but on a readable, aligned timeline instead
// of scattered rotated cards.
const StepCard = ({ card, index, progress, total }) => {
  const [isActive, setIsActive] = useState(false);

  useMotionValueEvent(progress, 'change', (latest) => {
    const threshold = (index + 0.35) / total;
    setIsActive(latest >= threshold);
  });

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={String(index * 120)}
      className="relative flex-1 min-w-0 flex flex-row lg:flex-col items-start gap-5 lg:gap-0 text-left"
    >
      {/* Node on the connector rail — 56px wide, so its centre lines up with
          the mobile rail at left-7 (28px) and the desktop rail at top-7. */}
      <div
        className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg shrink-0 transition-all duration-500 ${
          isActive
            ? 'bg-[#ff2a2a] text-white shadow-[0_10px_30px_rgba(255,42,42,0.45)] scale-105'
            : 'bg-white text-gray-400 border border-gray-200 shadow-[0_6px_18px_rgba(0,0,0,0.07)]'
        }`}
      >
        {card.number}
      </div>

      <div
        className={`w-full min-w-0 lg:mt-5 rounded-2xl p-5 sm:p-6 border transition-all duration-500 ${
          isActive
            ? 'bg-white border-[#ff2a2a]/25 shadow-[0_18px_44px_rgba(255,42,42,0.14)]'
            : 'bg-white/70 border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.05)]'
        }`}
      >
        <h3
          className={`text-xl md:text-2xl font-black mb-2 tracking-tight transition-colors duration-500 ${
            isActive ? 'text-[#ff2a2a]' : 'text-gray-900'
          }`}
        >
          {card.title}
        </h3>
        <p className="text-sm md:text-[15px] leading-relaxed font-medium text-gray-500">
          {card.text}
        </p>
      </div>
    </div>
  );
};

const Services = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 22, restDelta: 0.001 });

  const total = skillsContent.cards.length;

  return (
    <section
      id="process"
      className="bg-white pt-24 pb-28 px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      <div className="max-w-6xl mx-auto relative">

        {/* Header */}
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            {skillsContent.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 leading-[1.15] mb-5 tracking-tight">
            {skillsContent.heading}
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-medium leading-relaxed">
            {skillsContent.description}
          </p>
        </div>

        {/* Timeline */}
        <div ref={containerRef} className="relative">

          {/* Connector rail — horizontal on desktop, vertical below it.
              Sits behind the step nodes and fills as the section scrolls. */}
          <div className="hidden lg:block absolute top-7 left-0 right-0 h-[3px] bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#ff2a2a] to-red-400 origin-left rounded-full"
              style={{ scaleX: progress }}
            />
          </div>
          <div className="lg:hidden absolute top-0 bottom-0 left-7 w-[3px] bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-[#ff2a2a] to-red-400 origin-top rounded-full h-full"
              style={{ scaleY: progress }}
            />
          </div>

          {/* Steps */}
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-8 relative">
            {skillsContent.cards.map((card, index) => (
              <StepCard key={card.number} card={card} index={index} progress={progress} total={total} />
            ))}
          </div>
        </div>

        {/* Hand-drawn end note */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          className="mt-14 flex justify-center lg:justify-end"
        >
          <span className="font-['Caveat',cursive] text-3xl md:text-4xl text-gray-500 -rotate-3">
            {skillsContent.endText}
          </span>
        </div>

      </div>
    </section>
  );
};

export default Services;
