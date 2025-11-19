import { Jobportal } from '../Projects/Jobportal';
import { Gymproject } from '../Projects/Gymproject';

export default function CosmicProjects() {
  return (
    <section id="projects" className="min-h-screen relative px-4 py-20">
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-6xl mx-auto mb-20 text-center space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold text-white">
            <span className="text-[#1E90FF]">{'< '}</span>
            Projects
            <span className="text-[#4169E1]">{' />'}</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore my journey through code, creativity, and innovation.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-[#1E90FF] to-[#4169E1] mx-auto" />
        </div>

        {/* Projects Container */}
        <div className="max-w-7xl mx-auto space-y-12">
          <Jobportal />
          <Gymproject />
        </div>
      </div>
    </section>
  );
}