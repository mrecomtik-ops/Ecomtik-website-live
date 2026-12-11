import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getPublishedRecords, slugFromPath } from "@/content/registry";
import type { PublishedRecord } from "@/content/types";
import { Reveal } from "./Reveal";

export function ArticleDirectory({ extra = [] }: { extra?: PublishedRecord[] }) {
  const articles = [...extra, ...getPublishedRecords("blog")];
  const categories = Array.from(new Set(articles.map(a=>a.metadata.category??"Other guides")));

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <nav aria-label="Guide topics" className="mb-8 flex flex-wrap gap-2">{categories.map((c,i)=><a key={c} href={"#topic-"+i} className="rounded-full border border-ink/10 px-4 py-2 text-sm font-medium hover:border-brand">{c}</a>)}</nav>
        {categories.map((category,idx)=><section key={category} id={"topic-"+idx} className="scroll-mt-36 mb-10"><h2 className="mb-5 font-display text-xl font-semibold text-ink">{category}</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.filter(a=>(a.metadata.category??"Other guides")===category).map((article, i) => (
            <Reveal key={article.metadata.id} delay={Math.min(i,5) * 60}>
              <Link
                to="/blog/$slug"
                params={{ slug: slugFromPath(article.metadata.path) }}
                className="group flex h-full flex-col rounded-[20px] border border-ink/8 bg-softgray p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
              >
                {article.metadata.category && (
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-brand uppercase">
                    {article.metadata.category}
                  </span>
                )}
                <h3 className="mt-3 text-base font-semibold text-ink">{article.metadata.h1}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite/70">
                  {article.metadata.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-semibold text-brand group-hover:text-brand-amber">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div></section>)}
      </div>
    </section>
  );
}
