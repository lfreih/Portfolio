// src/content.config.ts
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES } from "./data/categories";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z
    .object({
      // Identification
      title: z.string(),
      status: z.enum(["terminé", "en cours"]),
      date: z.coerce.date(),
      type: z.enum(["Universitaire", "Associatif", "Personnel"]),
      categories: z.array(z.enum(CATEGORIES)).min(1), // filtres de /projects
      featured: z.boolean().default(false),

      // Contexte et rôle
      role: z.string(),
      context: z.string().optional(),

      // Comprendre en 10 secondes
      summary: z.string().max(140),
      goal: z.string().optional(),
      outcome: z.string().optional(),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .default([]),

      // Technique
      stack: z.array(z.string()),
      skills: z.array(z.string()).default([]),

      // Démarche
      steps: z
        .array(z.object({ title: z.string(), body: z.string() }))
        .default([]),
      choices: z
        .array(
          z.object({
            title: z.string(),
            why: z.string(),
            alternative: z.string().optional(),
          }),
        )
        .default([]),
      learned: z.string().optional(),
      improve: z.string().optional(),

      // Médias et liens
      // Passer à schema: ({ image }) => ... et image() quand les visuels
      // seront dans src/assets (chemins relatifs, optimisation, build qui échoue si absent).
      cover: z.string().optional(),
      images: z
        .array(
          z.object({
            src: z.string(),
            alt: z.string(),
            caption: z.string().optional(),
          }),
        )
        .default([]),
      links: z
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
    })
    .refine((d) => !d.featured || d.cover, {
      message: "cover requise si featured",
    }),
});

export const collections = { projects };
