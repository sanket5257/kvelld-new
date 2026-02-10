import Image from "next/image";

const projects = [
  {
    name: "GAM",
    number: "01",
    description:
      "GAM is a consortium of physicians creating novel metrics of healthcare quality.",
    image: "/img/project1.avif",
    liveSite: "GAMEASURES.COM",
    industry: "Healthcare",
    published: "©2024",
    deliverables: ["WEB DESIGN", "BRAND IDENTITY", "PRODUCT DESIGN", "BRAND STRATEGY"],
  },
  {
    name: "THESYSTEMSBOSS",
    number: "02",
    description:
      "A SaaS platform empowering entrepreneurs with AI-driven business automation tools.",
    image: "/img/project2.avif",
    liveSite: "THESYSTEMSBOSS.COM",
    industry: "Technology",
    published: "©2024",
    deliverables: ["UI/UX DESIGN", "WEB DEVELOPMENT", "BRAND STRATEGY"],
  },
  {
    name: "PHARSALUS",
    number: "03",
    description:
      "Pharsalus is a strategic consultancy helping startups scale through data-driven insights.",
    image: "/img/project3.avif",
    liveSite: "PHARSALUS.IO",
    industry: "Consulting",
    published: "©2025",
    deliverables: ["WEB DESIGN", "PRODUCT DESIGN", "DASHBOARD UI"],
  },
];

const projectNav = ["GAM", "THESYSTEMSBOSS", "PHARSALUS", "EXPERT INSIGHTS"];

export default function SelectedWorks() {
  return (
    <section className="relative z-50 mt-32 md:mt-84 px-4 md:px-10 text-black">
      {/* Selected Works Heading */}
      <div className="px-6 pt-20 md:px-10 text-center">
        <h2
          className="font-sans font-extrabold leading-[0.85] tracking-[-0.04em] md:whitespace-nowrap text-black"
          style={{ fontSize: "clamp(40px, 11.5vw, 230px)" }}
        >
          Selected Works
        </h2>
      </div>

      {/* Project Navigation */}
      <div className="hidden md:flex items-center justify-between px-6 pt-8 pb-10 md:px-10">
        {projectNav.map((name) => (
          <a
            key={name}
            href={`#${name.toLowerCase()}`}
            className="font-sans text-[11px] font-medium tracking-[0.15em] uppercase text-black/50 transition-opacity hover:opacity-70"
          >
            {name}
          </a>
        ))}
      </div>

      {/* Project Cards */}
      {projects.map((project) => (
        <div
          key={project.number}
          id={project.name.toLowerCase()}
          className="grid grid-cols-1 lg:grid-cols-2 bg-white gap-0 border-t border-black/10 mt-8 md:mt-16"
        >
          {/* Left - Mockup Image */}
          <div className="relative bg-neutral-100 overflow-hidden rounded-xl">
            <div className="relative w-full" style={{ aspectRatio: "4/3" }}>
              <Image
                src={project.image}
                alt={project.name}
                fill
                className="object-cover object-center"
              />
            </div>
            {/* Arrow Navigation */}
            <button className="absolute bottom-6 left-6 w-10 h-10 rounded-full border border-black/20 flex items-center justify-center hover:bg-black/5 transition-colors bg-white/80">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Right - Project Info */}
          <div className="flex flex-col justify-between px-6 py-8 lg:px-10 lg:py-6">
            {/* Top - Name & Description */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 rounded-full bg-neutral-200 flex items-center justify-center">
                  <span className="text-[9px] font-bold text-black/60">✦</span>
                </div>
                <h3 className="font-sans text-2xl font-bold tracking-tight text-black">
                  {project.name}
                </h3>
                <span className="ml-auto font-sans text-[12px] font-medium tracking-[0.05em] text-black/40">
                  ({project.number})
                </span>
              </div>
              <p className="font-sans text-[14px] text-black/50 max-w-sm leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Bottom - Details */}
            <div className="mt-auto pt-10">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 items-start">
                {/* Live Site */}
                <div>
                  <span className="font-sans text-[11px] font-normal tracking-[0.02em] text-black/40 block mb-1">
                    Live Site
                  </span>
                  <span className="font-sans text-[13px] font-semibold tracking-[0.02em] uppercase text-black">
                    {project.liveSite}
                  </span>
                </div>
                {/* Industry */}
                <div>
                  <span className="font-sans text-[11px] font-normal tracking-[0.02em] text-black/40 block mb-1">
                    Industry
                  </span>
                  <span className="font-sans text-[13px] font-semibold tracking-[0.02em] text-black">
                    {project.industry}
                  </span>
                </div>
                {/* Deliverables */}
                <div className="text-right">
                  <span className="font-sans text-[11px] font-normal tracking-[0.02em] text-black/40 block mb-1">
                    Deliverables
                  </span>
                  {project.deliverables.map((d) => (
                    <span
                      key={d}
                      className="font-sans text-[12px] font-semibold tracking-[0.02em] uppercase text-black block leading-relaxed"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Project + Published row */}
              <div className="flex items-center justify-between mt-6">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 font-sans text-[12px] font-semibold tracking-widest uppercase text-black hover:opacity-70 transition-opacity"
                >
                  VIEW PROJECT
                </a>
                <div>
                  <span className="font-sans text-[11px] font-normal tracking-[0.02em] text-black/40 block mb-1">
                    Published
                  </span>
                  <span className="font-sans text-[13px] font-semibold tracking-[0.02em] text-black">
                    {project.published}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
