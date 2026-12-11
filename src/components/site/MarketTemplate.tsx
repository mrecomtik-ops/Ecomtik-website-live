import type { PublishedRecord } from "@/content/types";
import { getPublishedRecords } from "@/content/registry";
import { PageHero } from "./PageHero";
import { MarkdownBody } from "./MarkdownBody";
import { FinalCTA } from "./FinalCTA";
import { Reveal } from "./Reveal";
import { JsonLd, buildBreadcrumbJsonLd } from "./JsonLd";

export function MarketTemplate({ record }: { record: PublishedRecord }) {
  const { h1, description, path } = record.metadata;
  const related = getPublishedRecords("market").filter(x=>x.metadata.path!==path && x.metadata.path.split("/").pop()?.split("-")[0]===path.split("/").pop()?.split("-")[0]).slice(0,4);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Marketplaces", path: "/marketplaces" },
          { name: h1, path },
        ])}
      />
      <PageHero
        eyebrow="Marketplace"
        title={h1}
        intro={description}
        crumbs={[{ label: "Marketplaces", to: "/marketplaces" }, { label: h1 }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[860px] px-6 lg:px-10">
          <Reveal>
            <MarkdownBody markdown={record.bodyMarkdown} />
          </Reveal>
        </div>
      </section>

      <section className="bg-softgray py-12"><div className="mx-auto max-w-[860px] px-6 lg:px-10"><h2 className="font-display text-xl font-semibold">Plan your marketplace launch</h2><ul className="mt-5 space-y-3">{related.map(x=><li key={x.metadata.id}><a className="font-semibold text-brand hover:underline" href={x.metadata.path}>{x.metadata.h1}</a></li>)}<li><a className="font-semibold text-brand hover:underline" href="/resources/seller-readiness">Seller readiness checklist</a></li><li><a className="font-semibold text-brand hover:underline" href="/resources/launch-budget">Launch budget planner</a></li></ul></div></section>
      <FinalCTA secondaryLabel="Explore all marketplaces" secondaryTo="/marketplaces" />
    </>
  );
}
