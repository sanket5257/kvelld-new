const processSteps = [
  {
    boldWord: "Strategy",
    text: " comes first. We start with a brand discovery survey and workshop to define your mission, brand keywords, and market positioning. We analyse competitors, target audiences, and business goals, mapping out the site structure and product user flow to create a solid foundation.",
  },
  {
    boldWord: "design",
    prefix: "Next I ",
    text: " your visual identity, including your logo, typography, color palette and graphics. Then I roll out that identity across your website, product and marketing materials to ensure a seamless, cohesive brand presence.",
  },
  {
    boldWord: "launch",
    prefix: "Finally, we ",
    text: ". I build your website in Framer or Webflow, or work with a developer for a seamless rollout. Every detail is refined to ensure your brand, website and product are ready to make an impact.",
  },
];

const outcomes = [
  { label: "Total seed funding raised", value: "$73M+" },
  { label: "Increased revenue by", value: "10x" },
  { label: "Increased website traffic by", value: "784%" },
];

export default function ProcessOutcomes() {
  return (
    <section className="relative z-10 bg-black text-white">
      {/* SVG Grid Lines */}
      <div className="absolute inset-0 z-0 opacity-[0.07] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* ── PROCESS ── */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-white/10">
          {/* Label */}
          <div className="py-8 md:py-16 pl-6 md:pl-10 flex items-start">
            <span className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-white/60">
              Process
            </span>
          </div>

          {/* 3 Step Columns */}
          <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-3">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="border-t md:border-t-0 md:border-l border-white/10 py-8 md:py-16 px-6 md:px-8 flex flex-col gap-6"
              >
                {/* Decorative card placeholder */}
                <div className="" />

                {/* Step text */}
                <p className="font-sans text-[13px] md:text-[14px] text-white/70 leading-relaxed">
                  {step.prefix && <span>{step.prefix}</span>}
                  <span className="font-bold text-white">{step.boldWord}</span>
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── CLIENT OUTCOMES ── */}
        <div className="grid grid-cols-1 md:grid-cols-4 border-b border-white/10">
          {/* Label */}
          <div className="py-8 md:py-16 pl-6 md:pl-10 flex items-start">
            <span className="font-sans text-[11px] font-semibold tracking-[0.15em] uppercase text-white/60">
              Client Outcomes
            </span>
          </div>

          {/* 3 Stat Columns */}
          <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-3">
            {outcomes.map((item, i) => (
              <div
                key={i}
                className="border-t md:border-t-0 md:border-l border-white/10 py-8 md:py-16 px-6 md:px-8"
              >
                <span className="font-sans text-[13px] md:text-[14px] text-white/50 block mb-3">
                  {item.label}
                </span>
                <span
                  className="font-sans font-extrabold tracking-[-0.03em] text-white"
                  style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom spacing */}
        <div className="h-20 md:h-32" />
      </div>
    </section>
  );
}
