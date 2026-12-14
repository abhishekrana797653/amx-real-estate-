import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { PROJECT_DETAILS } from "../data/projects";
import { EnquiryModal } from "../components/EnquiryModal";

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const project = projectId ? PROJECT_DETAILS[projectId] : undefined;

  if (!project) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-[#0A0A0A] mb-4">
            Project Not Found
          </h1>
          <Link to="/projects" className="text-[#0A4F3B] underline">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const images = project.images;
  const currentImg = images[activeIndex] ?? images[0];

  return (
    <>
      <div data-testid="v13-project-detail-page">
        <div className="relative h-[70vh] min-h-[500px] bg-[#0A4F3B]">
          <img
            src={currentImg}
            alt={project.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

          {images.length > 1 && (
            <>
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === 0 ? images.length - 1 : activeIndex - 1
                    )
                  }
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
                  aria-label="Previous image"
                  data-testid="gallery-prev"
                >
                  <ChevronLeft className="text-white" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      activeIndex === images.length - 1 ? 0 : activeIndex + 1
                    )
                  }
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 transition-colors"
                  aria-label="Next image"
                  data-testid="gallery-next"
                >
                  <ChevronRight className="text-white" />
                </button>
              </div>
              <div className="absolute bottom-8 right-8 text-white font-body text-sm">
                {activeIndex + 1} / {images.length}
              </div>
            </>
          )}

          <Link
            to="/projects"
            className="absolute top-8 left-8 flex items-center gap-2 text-white font-body text-sm hover:gap-3 transition-all bg-black/30 px-4 py-2 backdrop-blur-sm"
          >
            <ChevronLeft size={16} /> Back to Projects
          </Link>
        </div>

        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-3 gap-16">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[#0A4F3B] text-white px-4 py-2 text-xs tracking-wider uppercase">
                    {project.status}
                  </span>
                  <span className="font-body text-sm text-[#4A4A4A] uppercase tracking-wider">
                    {project.type}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl text-[#0A0A0A] mb-4">
                  {project.name}
                </h1>

                <div className="flex items-center gap-2 text-[#4A4A4A] mb-8">
                  <MapPin size={18} className="text-[#C4A265]" />
                  <span className="font-body">{project.location}</span>
                </div>

                <div className="w-16 h-0.5 bg-[#C4A265] mb-8" />

                <p className="font-body text-lg text-[#4A4A4A] leading-relaxed mb-12 whitespace-pre-line">
                  {project.description}
                </p>

                <h2 className="font-display text-2xl text-[#0A0A0A] mb-6">
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-12">
                  {project.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-[#C4A265]/15 flex items-center justify-center shrink-0">
                        <Check size={14} className="text-[#C4A265]" />
                      </div>
                      <span className="font-body text-[#4A4A4A]">{feat}</span>
                    </div>
                  ))}
                </div>

                <h2 className="font-display text-2xl text-[#0A0A0A] mb-6">
                  Gallery
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {images.map((img, idx) => (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative h-24 overflow-hidden ${
                        activeIndex === idx ? "ring-2 ring-[#0A4F3B]" : ""
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${project.name} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-[#FAFAFA] border border-gray-100 p-8 sticky top-32">
                  <h3 className="font-display text-2xl text-[#0A0A0A] mb-6">
                    Project Specifications
                  </h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between border-b border-gray-200 pb-3 text-sm">
                      <span className="text-[#4A4A4A]">Price</span>
                      <span className="font-medium text-[#0A0A0A]">
                        {project.price}
                      </span>
                    </div>
                    {Object.entries(project.specs).map(([key, val]) => (
                      <div
                        key={key}
                        className="flex justify-between border-b border-gray-200 pb-3 text-sm"
                      >
                        <span className="text-[#4A4A4A]">{key}</span>
                        <span className="font-medium text-[#0A0A0A]">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="w-full bg-[#0A4F3B] hover:bg-[#0d6b4f] text-white text-xs uppercase tracking-[0.2em] py-4 transition-colors mb-3"
                  >
                    Enquire Now
                  </button>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center w-full border border-[#0A4F3B] text-[#0A4F3B] hover:bg-[#0A4F3B] hover:text-white text-xs uppercase tracking-[0.2em] py-3.5 transition-colors"
                    >
                      Visit Project Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <EnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        projectName={project.name}
      />
    </>
  );
}
