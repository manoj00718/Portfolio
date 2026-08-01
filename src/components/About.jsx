import stackImage from '../assets/about/hero-image.jpg';
import javaIcon from '../assets/tech/java.png';
import pythonIcon from '../assets/tech/python.png';
import aimlIcon from '../assets/tech/aiml.png';
import awsIcon from '../assets/tech/aws.png';
import mernIcon from '../assets/tech/mern.png';
import { aboutContent } from '../data/portfolioData';

// Brand marks sit on light tiles — several of them are dark or red and would
// otherwise disappear against the red section. MERN is a wide lock-up, so it
// takes a double-width tile instead of being squeezed into a square.
const TECH = [
  { label: 'Java', src: javaIcon, wide: false },
  { label: 'Python', src: pythonIcon, wide: false },
  { label: 'AI / ML', src: aimlIcon, wide: false },
  { label: 'AWS', src: awsIcon, wide: false },
  { label: 'MERN Stack', src: mernIcon, wide: true },
];

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-32 md:pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 lg:gap-16 items-start">

        {/* Left Side: ID Badge */}
        <div className="flex flex-col items-center w-full md:w-[300px] lg:w-[350px] shrink-0 mt-12 md:mt-0">

          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>

            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[260px] lg:max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img
                  src={stackImage}
                  alt="Meda Sai Manoj — SDE Intern & Backend Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 min-w-0 text-white mt-8 md:mt-0 relative z-20">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-black mb-6 tracking-tight leading-tight">
            {aboutContent.heading}
          </h2>

          {/* Professional summary, taken from the resume */}
          <p className="text-base md:text-lg font-semibold leading-relaxed max-w-3xl text-white">
            {aboutContent.summary}
          </p>

          {/* Tech stack tiles — fixed height, grid-driven width, so the wide
              MERN lock-up can span two columns without breaking the row. */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mt-10 max-w-[360px] sm:max-w-[620px]">
            {TECH.map((tech, i) => (
              <div
                key={tech.label}
                data-aos="zoom-in"
                data-aos-delay={String(200 + i * 100)}
                className={`flex flex-col items-center gap-2.5 hover:-translate-y-1 hover:scale-105 transition-transform duration-300 ${tech.wide ? 'col-span-2' : ''}`}
              >
                <div className="relative w-full h-[84px] sm:h-[100px] rounded-2xl bg-white border border-black/5 shadow-[0_10px_26px_rgba(0,0,0,0.22)]">
                  <div className="absolute inset-[14%] flex items-center justify-center">
                    <img
                      src={tech.src}
                      alt={tech.label}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-black text-white uppercase tracking-wider text-center leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]">
                  {tech.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-6 md:right-20 text-black opacity-30 animate-pulse pointer-events-none">
        <svg className="w-12 h-12 md:w-16 md:h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-2 md:left-20 text-black opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}>
        <svg className="w-14 h-14 md:w-20 md:h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
