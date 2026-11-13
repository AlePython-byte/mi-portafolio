"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePreferences } from "@/components/PreferencesProvider";
import ProjectActionButton from "@/components/ProjectActionButton";
import ProjectDemoButton from "@/components/ProjectDemoButton";
import ProjectImage from "@/components/ProjectImage";
import { projectsSection } from "@/data/projects";
import { fillTemplate } from "@/lib/format";
import ProjectDetail from "./ProjectDetail";
import { AccentLine, Corner, DecorLayer, GhostNumber, Ring } from "@/components/Decor";

type Props = {
  // Ruta final de cada imagen (la real o el placeholder), resuelta en el servidor.
  images: Record<string, string>;
};

export default function ProjectsView({ images }: Props) {
  const { language } = usePreferences();
  const shouldReduceMotion = useReducedMotion();
  const { projects } = projectsSection;
  const count = `${String(projects.length).padStart(2, "0")} ${
    projects.length === 1
      ? projectsSection.countSingular[language]
      : projectsSection.countPlural[language]
  }`;

  return (
    <section
      id="proyectos"
      className="relative isolate mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      <DecorLayer>
        <GhostNumber value="03" className="-left-1 top-6 md:-left-4 md:top-10" />
        <Ring className="hidden md:block md:-left-72 md:top-[38%] md:size-[36rem]" />
      </DecorLayer>
      <p className="mb-3 flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-accent">
        <AccentLine />
        {projectsSection.label[language]}
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-4xl sm:text-5xl lg:text-7xl">
          {projectsSection.headline[language]}
        </h2>
        <p className="font-display text-xl font-bold tracking-tight text-accent">
          {count}
        </p>
      </div>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-80">
        {projectsSection.subtitle[language]}
      </p>

      <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const image = images[project.id];
          return (
            // Solo desplaza en y (sin opacidad): la tarjeta siempre queda visible.
            <motion.li
              key={project.id}
              initial={shouldReduceMotion ? false : { y: 24 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.48,
                delay: shouldReduceMotion ? 0 : index * 0.07,
              }}
            >
              <article className="relative flex h-full flex-col rounded-card bg-background p-4 shadow-neu sm:p-5">
                <ProjectImage
                  src={image}
                  alt={project.imageAlt[language]}
                  fit={project.imageFit}
                  position={project.imagePosition}
                  sizes="(min-width: 1024px) 22rem, (min-width: 768px) 45vw, 90vw"
                  className="rounded-2xl shadow-neu-inset"
                />
                <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="mt-2 opacity-80">{project.description[language]}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-pill px-3 py-1 text-xs font-medium shadow-neu-inset"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    <ProjectActionButton
                      label={
                        project.githubLabel?.[language] ??
                        projectsSection.githubLabel[language]
                      }
                      href={project.githubUrl}
                      disabledText={projectsSection.comingSoon[language]}
                      disabledAria={fillTemplate(
                        projectsSection.githubDisabledAria[language],
                        { title: project.title },
                      )}
                    />
                    <ProjectDemoButton project={project} />
                    <ProjectDetail project={project} image={image} />
                  </div>
                </div>
                {/* Esquina en "L" junto a la imagen, como en la tarjeta del Hero. */}
                <Corner
                  position="top-right"
                  className="right-1.5 top-1.5 sm:right-2 sm:top-2"
                />
              </article>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
