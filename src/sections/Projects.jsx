import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import useInView from "../hooks/useInView";

export default function Projects() {
  const [ref, inView] = useInView();

  return (
    <section id="projects" className="section" aria-label="Projects">
      <p className="eyebrow mb-3">· 03 Projects</p>
      <h2 className="text-3xl font-bold tracking-tight mb-3">Projects</h2>
      <p className="text-muted mb-6">A few things I've shipped and maintained.</p>

      <div
        ref={ref}
        className={`reveal-stagger grid grid-cols-1 sm:grid-cols-2 gap-4 ${inView ? "is-visible" : ""}`}
      >
        {projects.map((p) => (
          <div key={p.title} className="h-full">
            <ProjectCard {...p} featured={p.featured} />
          </div>
        ))}
      </div>
    </section>
  );
}
