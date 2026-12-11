import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { PublishedRecord } from "@/content/types";
import { getRelatedArticles, getPublishedRecords, slugFromPath } from "@/content/registry";
import { PageHero } from "./PageHero";
import { MarkdownBody } from "./MarkdownBody";
import { FinalCTA } from "./FinalCTA";
import { Reveal } from "./Reveal";
import { JsonLd, buildBreadcrumbJsonLd } from "./JsonLd";

export function ServiceTemplate({ record }: { record: PublishedRecord }) {
  const { h1, description, family, id, path } = record.metadata;
  const relatedArticles = getRelatedArticles(record);
  const relatedServices = getPublishedRecords("service").filter(x=>x.metadata.id!==id && (record.metadata.relatedServiceIds?.includes(x.metadata.id)||x.metadata.family===family)).slice(0,5);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Services", path: "/services" },
          { name: h1, path },
        ])}
      />
      <JsonLd data={{"@context":"https://schema.org","@type":"Service",name:h1,description,url:"https://ecomtik.com"+path,provider:{"@id":"https://ecomtik.com/#organization"}}}/>
      <PageHero
        eyebrow={family ?? "Service"}
        title={h1}
        intro={description}
        crumbs={[{ label: "Services", to: "/services" }, { label: h1 }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-10">
          <Reveal>
            <MarkdownBody markdown={record.bodyMarkdown} />
          </Reveal>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="bg-softgray py-16 lg:py-20">
          <div className="mx-auto max-w-[860px] px-6 lg:px-10">
            <h2 className="font-display text-xl font-semibold text-ink">Related guides</h2>
            <ul className="mt-6 space-y-3">
              {relatedArticles.map((article) => (
                <li key={article.metadata.id}>
                  <Link
                    to="/blog/$slug"
                    params={{ slug: slugFromPath(article.metadata.path) }}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-amber"
                  >
                    {article.metadata.h1}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {relatedServices.length>0 && <section className="bg-white py-12"><div className="mx-auto max-w-[860px] px-6 lg:px-10"><h2 className="font-display text-xl font-semibold">Related services</h2><ul className="mt-5 space-y-3">{relatedServices.map(s=><li key={s.metadata.id}><a className="font-semibold text-brand hover:underline" href={s.metadata.path}>{s.metadata.h1}</a></li>)}</ul><a className="mt-6 inline-block font-semibold underline" href="/resources/tools">Explore free seller planning tools</a></div></section>}
      <FinalCTA
        primaryServiceId={id}
        secondaryLabel="Explore all services"
        secondaryTo="/services"
      />
    </>
  );
}
