// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Đảm bảo dùng techStack và year để khớp với code React
    techStack: z.array(z.string()).optional(), 
    link: z.string().url().optional(),
    year: z.string().optional(),
    // Nếu bạn muốn giữ lại tags và publishDate cho tương thích cũ thì có thể để.optional()
    publishDate: z.date().optional(), 
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { projects };