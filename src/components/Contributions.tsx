import { TryHackMeIcon } from "./TryHackMeIcon";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { contributions, practiceProfiles } from "@/content/achievements";

export const Contributions = () => {
  return (
    <section id="blogs" className="py-20 md:py-28 relative">
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-blue-500 dark:text-blue-400 font-semibold mb-2 block">
            04 / Milestones
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Achievements
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl">
            Highlights from hackathons, academic recognition, and hands-on practice.
          </p>
        </motion.div>

        {/* Contributions Grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {contributions.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="group p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-300 border border-blue-400/20 group-hover:scale-110 transition-transform">
                    <item.icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-400">
                    {item.type}
                  </span>
                </div>

                <h3 className="text-base font-bold text-zinc-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors flex items-center gap-1.5 mb-1.5">
                  <span>{item.title}</span>
                </h3>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

            </motion.article>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {practiceProfiles.map(({ name, href, headline, detail }) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-blue-400/30 hover:border-blue-500 transition-colors"
            >
              {name === "TryHackMe" ? (
                <TryHackMeIcon size={24} className="shrink-0 mt-1 text-zinc-600 dark:text-zinc-400" />
              ) : (
                <Code2 size={22} className="text-blue-600 dark:text-blue-400 shrink-0 mt-1" />
              )}
              <div>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{name}</span>
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">{headline}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{detail}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};