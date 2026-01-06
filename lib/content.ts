import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export type EventItem = {
  slug: string;
  title: string;
  date: string;
  city: string;
  type: string;
  summary: string;
  agenda: string[];
};

export type ProgramItem = {
  id: string;
  title: string;
  tag: string;
  description: string;
  cta: string;
};

export type InsightItem = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  readingTime: string;
};

const contentRoot = path.join(process.cwd(), 'content');

export async function getEvents(): Promise<EventItem[]> {
  const filePath = path.join(contentRoot, 'events.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw) as EventItem[];
}

export async function getEventBySlug(slug: string): Promise<EventItem | undefined> {
  const events = await getEvents();
  return events.find((event) => event.slug === slug);
}

export async function getPrograms(): Promise<ProgramItem[]> {
  const filePath = path.join(contentRoot, 'programs.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw) as ProgramItem[];
}

function estimateReadingTime(content: string) {
  const words = content.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export async function getInsights(): Promise<InsightItem[]> {
  const dir = path.join(contentRoot, 'insights');
  const files = await fs.readdir(dir);
  const items = await Promise.all(
    files.filter((file) => file.endsWith('.mdx')).map(async (file) => {
      const slug = file.replace(/\.mdx$/, '');
      const raw = await fs.readFile(path.join(dir, file), 'utf-8');
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        tags: (data.tags as string[]) ?? [],
        summary: data.summary as string,
        readingTime: estimateReadingTime(content)
      };
    })
  );

  return items.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getInsightBySlug(slug: string) {
  const filePath = path.join(contentRoot, 'insights', `${slug}.mdx`);
  const raw = await fs.readFile(filePath, 'utf-8');
  const { data, content } = matter(raw);
  return {
    frontmatter: {
      title: data.title as string,
      date: data.date as string,
      tags: (data.tags as string[]) ?? [],
      summary: data.summary as string
    },
    content
  };
}

export function buildToc(content: string) {
  const lines = content.split('\n');
  const toc = lines
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const title = line.replace('## ', '').trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { title, id };
    });
  return toc;
}
