import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const status = z.enum(['draft', 'published']).default('published')

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profil',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        email: z.email(),
        phone: z.string().min(1),
        location: z.string().min(1),
        githubUrl: z.url(),
        availability: z.string().min(1),
        heroTitle: z.string().min(1),
        summary: fields.textarea().min(1),
        about: fields.textarea().min(1),
        training: fields.textarea().min(1),
      }),
    }),
    skills: defineCollection({
      label: 'Compétences',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        group: z.enum(['Web', 'Systèmes & réseaux', 'Automatisation', 'Support']),
        order: z.number().default(0),
        status,
      }),
    }),
    experience: defineCollection({
      label: 'Expériences',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        role: z.string().min(1),
        dates: z.string().min(1),
        location: z.string().min(1),
        summary: z.string().min(1),
        tasks: z.array(z.string()).default([]),
        order: z.number().default(0),
        status,
      }),
    }),
    education: defineCollection({
      label: 'Formation',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        school: z.string().min(1),
        dates: z.string().min(1),
        location: z.string().min(1),
        detail: z.string().min(1),
        order: z.number().default(0),
        status,
      }),
    }),
    projects: defineCollection({
      label: 'Projets',
      body: false,
      schema: z.object({
        title: z.string().min(1),
        category: z.string().min(1),
        description: z.string().min(1),
        stack: z.array(z.string()).default([]),
        repoUrl: z.url().optional(),
        order: z.number().default(0),
        status,
      }),
    }),
  },
})
