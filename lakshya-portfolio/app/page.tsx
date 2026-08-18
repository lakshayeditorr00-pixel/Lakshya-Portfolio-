"use client";

import { motion } from "framer-motion";
import {
    ArrowDown,
              ArrowUpRight,
                                Mail,
                                                            Play,
                                                                                                    "
  {
    number: "01",
    title: "Cinematic Stories",
    category: "Cinematic Editing",
    description:
      "Atmospheric edits with cinematic pacing, sound design and color.",
  },
  {
    number: "02",
    title: "Fashion & Lifestyle",
    category: "Brand Content",
    description:
      "Premium social content designed to make brands visually memorable.",
  },
  {
    number: "03",
    title: "Motion in Type",
    category: "Motion Graphics",
    description:
      "Typography, transitions and motion graphics built around the story.",
  },
];

const tools = [
  "Premiere Pro",
  "After Effects",
  "Photoshop",
  "Illustrator",
  "Blender",
  "DaVinci Resolve",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">
      {/* NAVBAR */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#080808]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#" className="text-xl font-bold tracking-tight">
            LAKSHYA<span className="text-white/40">.</span>
          </a>

          <div className="hidden gap-8 text-sm text-white/60 md:flex">
            <a href="#about" className="transition hover:text-white">
              About
            </a>
            <a href="#work" className="transition hover:text-white">
              Work
            </a>
            <a href="#services" className="transition hover:text-white">
              Services
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-white/20 px-5 py-2 text-sm transition hover:bg-white hover:text-black"
          >
            Let's Talk
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center px-6 pt-28 lg:px-10">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px]" />
        </div>

        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl"
          >
            <div className="mb-8 flex items-center gap-3 text-sm text-white/50">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Available for freelance work
            </div>

            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-white/40">
              Video Editor / Motion Designer
            </p>

            <h1 className="text-[16vw] font-black leading-[0.8] tracking-[-0.08em] sm:text-[13vw] lg:text-[11rem]">
              LAKSHYA
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-end">
              <p className="max-w-xl text-lg leading-relaxed text-white/55 md:text-xl">
                I turn raw footage into visual stories through editing,
                motion, sound and cinematic design.
              </p>

              <a
                href="#work"
                className="group flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-black transition hover:scale-105"
              >
                Explore my work
                <ArrowDown
                  size={18}
                  className="transition group-hover:translate-y-1"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-white/10 py-6">
        <div className="flex whitespace-nowrap">
          <div className="animate-[marquee_20s_linear_infinite] text-3xl font-bold uppercase tracking-tight text-white/10 md:text-5xl">
            Video Editing ✦ Motion Graphics ✦ Visual Storytelling ✦ Color
            Grading ✦ Video Editing ✦ Motion Graphics ✦
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/40">
              01 — About
            </p>

            <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-7xl">
              Editing is more than cutting clips.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-xl leading-relaxed text-white/55">
              I&apos;m Lakshya, a video editor focused on cinematic edits,
              short-form content, motion graphics and visual storytelling.
              My goal is simple — make every frame feel intentional.
            </p>

            <div className="mt-10 flex items-center gap-3 text-white/40">
              <Sparkles size={18} />
              <span>Story first. Style second. Impact always.</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="mx-auto max-w-7xl px-6 pb-32 lg:px-10">
        <div className="mb-14 flex items-end justify-between">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/40">
              02 — Selected Work
            </p>

            <h2 className="text-5xl font-bold tracking-tight md:text-7xl">
              My Work<span className="text-white/30">.</span>
            </h2>
          </div>

          <span className="hidden text-sm text-white/30 md:block">
            2026 — PRESENT
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111] ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`relative flex items-end ${
                  index === 0 ? "aspect-[2/1]" : "aspect-[4/3]"
                } overflow-hidden bg-gradient-to-br from-white/[0.12] via-white/[0.03] to-transparent`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-7">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/40">
                        {project.number} / {project.category}
                      </p>

                      <h3 className="text-3xl font-bold md:text-5xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 max-w-xl text-sm text-white/50">
                        {project.description}
                      </p>
                    </div>

                    <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 md:flex">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TOOLKIT */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/40">
            03 — Creative Toolkit
          </p>

          <h2 className="mb-14 text-5xl font-bold tracking-tight md:text-7xl">
            Tools I use<span className="text-white/30">.</span>
          </h2>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                className="bg-[#080808] p-8 transition md:p-12"
              >
                <span className="mb-8 block text-xs text-white/25">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-semibold md:text-2xl">{tool}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/40">
          04 — Services
        </p>

        <h2 className="mb-14 max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
          What I can create for you.
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {[
            "Video Editing",
            "Reels & Short-form Content",
            "Cinematic Editing",
            "Motion Graphics",
            "Color Grading",
            "Sound Design",
          ].map((service, index) => (
            <div
              key={service}
              className="group flex items-center justify-between py-7 transition hover:px-3"
            >
              <div className="flex items-center gap-6">
                <span className="text-sm text-white/25">0{index + 1}</span>
                <h3 className="text-2xl font-medium md:text-4xl">
                  {service}
                </h3>
              </div>

              <ArrowUpRight
                size={24}
                className="text-white/30 transition group-hover:text-white"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 pb-10 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-24 text-center md:px-12">
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-white/40">
            05 — Contact
          </p>

          <h2 className="mx-auto max-w-4xl text-5xl font-bold tracking-tight md:text-8xl">
            Have a story to tell?
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-lg text-white/50">
            Let&apos;s turn your footage into something people remember.
          </p>

          <a
            href="mailto:your@email.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-medium text-black transition hover:scale-105"
          >
            Start a project
            <ArrowUpRight size={18} />
          </a>
        </div>

        <footer className="mx-auto flex max-w-7xl flex-col justify-between gap-5 py-10 text-sm text-white/40 md:flex-row md:items-center">
          <p>© 2026 Lakshya. All rights reserved.</p>

          <div className="flex gap-5">
            <a
              href="#"
              className="transition hover:text-white"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>

            <a
              href="mailto:your@email.com"
              className="transition hover:text-white"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}