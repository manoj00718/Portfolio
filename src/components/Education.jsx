import { education } from '../data/portfolioData';

const Education = () => {
  return (
    <section id="education" className="bg-white pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto relative z-20">
        <div data-aos="fade-up" className="mb-16 md:mb-20 text-center">
          <div className="inline-block border border-gray-300 rounded-full px-5 py-1.5 text-sm text-gray-600 font-bold mb-6 shadow-sm bg-white">
            Education
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4 uppercase">
            Academic Background
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A strong foundation in computer science and artificial intelligence through rigorous coursework and consistent academic performance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <div data-aos="fade-up" className="bg-[#111111] rounded-3xl p-8 text-white border border-white/10 hover:scale-[1.02] hover:border-[#ff2a2a]/40 hover:shadow-[0_20px_50px_rgba(255,42,42,0.15)] transition-all duration-500">
            <span className="text-xs font-black tracking-[0.2em] uppercase text-red-400">Current Degree</span>
            <h3 className="text-2xl md:text-3xl font-black mt-3 mb-2 tracking-tight">{education.degree}</h3>
            <p className="text-white/70 text-base font-semibold">{education.institution}</p>
            <p className="text-white/40 text-sm font-semibold mb-4">{education.location}</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 rounded-full bg-white/10 text-sm font-bold">CGPA: {education.cgpa}</span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-sm font-bold">{education.duration}</span>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="100" className="bg-[#f6f6f6] rounded-3xl p-8 border border-gray-200 hover:scale-[1.02] hover:border-[#ff2a2a]/30 hover:shadow-[0_20px_45px_rgba(255,42,42,0.08)] transition-all duration-500">
            <span className="text-xs font-black tracking-[0.2em] uppercase text-[#ff2a2a]">Schooling</span>
            <h3 className="text-2xl md:text-3xl font-black text-gray-900 mt-3 mb-2 tracking-tight">{education.school.qualification}</h3>
            <p className="text-gray-600 text-base font-semibold">{education.school.institution}</p>
            <p className="text-gray-400 text-sm font-semibold mb-4">{education.school.location}</p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 rounded-full bg-gray-900/5 border border-gray-200 text-gray-800 text-sm font-bold">Percentage: {education.school.score}</span>
              <span className="px-3 py-1 rounded-full bg-gray-900/5 border border-gray-200 text-gray-800 text-sm font-bold">{education.school.duration}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
