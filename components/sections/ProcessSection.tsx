import {
  Search,
  Target,
  Code2,
  ChartNoAxesCombined,
} from "lucide-react";

import ProcessCard from "@/components/ui/ProcessCard";

const processSteps = [
  {
    step: 1,
    icon: Search,
    title: "Discover",
    description:
      "Understand your business, challenges, and goals.",
  },
  {
    step: 2,
    icon: Target,
    title: "Strategize",
    description:
      "Develop a tailored strategy aligned with your business objectives.",
  },
  {
    step: 3,
    icon: Code2,
    title: "Execute",
    description:
      "Bring your strategy to life through design, technology, and implementation.",
  },
  {
    step: 4,
    icon: ChartNoAxesCombined,
    title: "Optimize",
    description:
      "Measure performance, refine solutions, and continuously improve results.",
  },
];

export default function ProcessSection() {
  return (
    <section
      className="lv-section"
      id="process"
      aria-labelledby="process-heading"
    >
      <div className="lv-container lv-section-stack">

        {/* Section Heading */}

        <div className="lv-section-heading">
          <p className="lv-eyebrow">
            How We Work
          </p>

          <h2
            className="lv-section-title"
            id="process-heading"
          >
            <span>A clear process.</span>
            <span>Powerful results.</span>
          </h2>

          <p className="lv-body">
            From the first conversation to lasting digital impact.
          </p>
        </div>

        {/* Process Grid */}

        <div className="lv-card-grid lv-process-grid">
          {processSteps.map((item) => (
            <ProcessCard
              key={item.step}
              icon={item.icon}
              step={item.step}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

