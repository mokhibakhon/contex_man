import type { Metadata } from 'next';
import Link from 'next/link';
import { compileMDX } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { buildToc, getInsightBySlug, getInsights } from '@/lib/content';

export async function generateStaticParams() {
  const insights = await getInsights();
  return insights.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const insight = await getInsightBySlug(params.slug);
  return { title: insight.frontmatter.title, description: insight.frontmatter.summary };
}

export default async function InsightDetailPage({ params }: { params: { slug: string } }) {
  const { content, frontmatter } = await getInsightBySlug(params.slug);
  const toc = buildToc(content);
  const { content: mdxContent } = await compileMDX({
    source: content,
    options: { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }
  });

  const insights = await getInsights();
  const related = insights.filter((item) => item.slug !== params.slug).slice(0, 3);

  return (
    <div className="bg-surface py-16">
      <div className="container-base">
        <Link href="/insights" className="text-sm font-semibold text-accent">
          ← Back to insights
        </Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_0.3fr]">
          <article className="prose prose-slate max-w-none rounded-2xl bg-white p-8 shadow-soft">
            <h1 className="text-3xl font-semibold text-ink">{frontmatter.title}</h1>
            <p className="mt-2 text-sm text-slate-500">{frontmatter.date}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">{frontmatter.summary}</p>
            <div className="mt-8 space-y-4 text-sm text-slate-700">{mdxContent}</div>
          </article>
          <aside className="hidden lg:block">
            <div className="card sticky top-28">
              <h3 className="text-sm font-semibold text-ink">Table of contents</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-accent">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-12">
          <h2 className="section-title">Related insights</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug} className="card">
                <h3 className="text-lg font-semibold text-ink">
                  <Link href={`/insights/${item.slug}`} className="hover:text-accent">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
