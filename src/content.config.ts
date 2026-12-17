import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artists = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/artists" }),
  schema: z.object({
    name: z.string(),
    dateJoined: z.string().optional(),
    status: z.enum(['Resident', 'Guest']).optional(), // Allows 'Resident' or 'Guest'
    spotlight: z.boolean().optional(),                // Turns spotlight on/off
    spotlightEnd: z.string().optional(),              // Auto-turns off spotlight after this date
    styles: z.array(z.string()),
    instagram: z.string(),
    image: z.string().optional(),
    order: z.number().default(0),
  })
});

export const collections = { artists };