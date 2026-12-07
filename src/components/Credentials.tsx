import { Award, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { education, certifications } from "@/content/credentials";

export const Credentials = () => (
  <>
    <section id="education" aria-labelledby="education-title" className="py-20 md:py-28">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container max-w-4xl mx-auto px-4">
        <h2 id="education-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3">Education</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">My academic journey from school to university</p>
        <ol className="space-y-5 border-l border-blue-500/25 ml-2 pl-5">
          {education.map(({ title, school, period, result, icon: Icon }) => (
            <li key={title} className="relative p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <span aria-hidden="true" className="absolute -left-[1.55rem] top-6 h-2 w-2 rounded-full bg-blue-500" />
              <div className="flex flex-wrap gap-2 justify-between items-start">
                <h3 className="flex items-center gap-2 text-base font-bold text-zinc-950 dark:text-white">
                  <Icon size={18} className="shrink-0 text-blue-500" />
                  {title}
                </h3>
                <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-sm text-blue-700 dark:text-blue-300">{period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-blue-700 dark:text-blue-300">{school}</p>
              {result && <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{result}</p>}
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
    <section id="certifications" aria-labelledby="certifications-title" className="py-20 md:py-28">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="container max-w-4xl mx-auto px-4">
        <h2 id="certifications-title" className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white mb-3">Certifications</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8">Select a certification to view its details.</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {certifications.map(({ title, issuer, url }) => (
            <li key={title}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950/60 p-5 hover:border-blue-500/50 transition-colors">
                <Award size={24} className="text-blue-500 shrink-0" />
                <div className="flex-1">
                  <h3 className="text-base font-bold text-zinc-950 dark:text-white">{title}</h3>
                  {issuer && <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">{issuer}</p>}
                </div>
                <ExternalLink size={15} aria-hidden="true" className="shrink-0 text-zinc-500" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  </>
);
