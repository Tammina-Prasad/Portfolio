import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { type Project, allProjects } from "@/content/projects";

export const Projects = () => {
  const [filter, setFilter] = useState<"all" | "fullstack" | "ai">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const openPreview = (project: Project) => {
    if (project.liveUrl) {
      window.open(project.liveUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setPreviewProject(project);
  };

  const filtered = filter === "all" ? allProjects : allProjects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono uppercase tracking-widest text-blue-500 dark:text-blue-400 font-semibold mb-2 block">
              02 / Featured Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Projects & Engineering
            </h2>
          </motion.div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800/80">
            {(["all", "fullstack", "ai"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all capitalize ${
                  filter === cat
                    ? "bg-blue-600 text-white dark:bg-blue-600/30 dark:text-blue-300 dark:border dark:border-blue-500/40 shadow-sm"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200"
                }`}
              >
                {cat === "all" ? "All" : cat === "ai" ? "AI & Agents" : "Full Stack"}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid sm:grid-cols-2 gap-4">
          <AnimatePresence>
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-blue-500/50 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-400/30">
                      {project.highlight || "Engineering"}
                    </span>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                          aria-label={`Open live site: ${project.title}`}
                          title="Open live site"
                        >
                          <ExternalLink size={15} />
                        </a>
                      )}
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 rounded-md text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                        title="View GitHub Repository"
                      >
                        <Github size={15} />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors flex items-center gap-1.5 mb-1.5">
                    <span>{project.title}</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all" />
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {!project.liveUrl && (
                  <button
                    type="button"
                    aria-label={`Live Preview: ${project.title}`}
                    className="self-start mb-3 rounded-lg border border-blue-500/30 px-3 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-500/10"
                    onClick={(event) => {
                      event.stopPropagation();
                      openPreview(project);
                    }}
                  >
                    Live Preview
                  </button>
                )}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-zinc-200 dark:border-zinc-900">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 text-zinc-400 dark:text-zinc-500">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl max-h-[88vh] overflow-y-auto no-scrollbar text-zinc-900 dark:text-zinc-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[11px] font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-1">
                    {selectedProject.highlight}
                  </span>
                  <h3 className="text-xl font-bold text-zinc-950 dark:text-white">{selectedProject.title}</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{selectedProject.tagline}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              <div className="mb-5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                  Key Capabilities
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 size={14} className="text-blue-500 dark:text-blue-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => {
                    openPreview(selectedProject);
                    setSelectedProject(null);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <ExternalLink size={14} />
                  Live Preview
                </button>
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-900 dark:text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Github size={14} />
                  <span>GitHub Repository</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {previewProject && <ProjectPreview project={previewProject} onClose={() => setPreviewProject(null)} />}
    </section>
  );
};

const ProjectPreview = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(-1);
  const current = project.preview[step];

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="project-preview-title"
      className="m-auto max-h-[88vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl backdrop:bg-black/75 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 id="project-preview-title" className="text-xl font-bold">{project.title}</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Interactive walkthrough with sample data</p>
        </div>
        <form method="dialog">
          <button type="submit" aria-label="Close preview" className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X size={18} />
          </button>
        </form>
      </div>
      <div aria-live="polite" className="my-5 min-h-28 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        {current ? (
          <>
            <p className="font-semibold">{current.example}</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{current.result}</p>
          </>
        ) : (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Start the walkthrough to see a sample of the project’s workflow.</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => setStep(step === project.preview.length - 1 ? -1 : step + 1)}
        className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-zinc-950"
      >
        {project.preview[step + 1]?.label ?? "Restart preview"}
      </button>
    </dialog>
  );
};
