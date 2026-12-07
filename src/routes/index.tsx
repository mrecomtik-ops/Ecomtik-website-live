import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { Journey } from "@/components/site/Journey";
import { HomeTeasers } from "@/components/site/HomeTeasers";
import { WhyEcomtik } from "@/components/site/WhyEcomtik";
import { FinalCTA } from "@/components/site/FinalCTA";

const SITE_ORIGIN = "https://ecomtik.com";
const TITLE = "Amazon Growth Agency & Ecommerce Services | Ecomtik";
const DESCRIPTION =
  "Ecomtik is a global Amazon growth and brand-building agency headquartered in Dubai — account management, PPC, listing optimization, product sourcing and marketplace expansion.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/` },
      { property: "og:image", content: `${SITE_ORIGIN}/images/hero-amazon-growth.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/` }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Services />
      <Journey />
      <HomeTeasers />
      <WhyEcomtik />
      <section className="bg-softgray py-16 lg:py-24"><div className="mx-auto max-w-[1280px] px-6 lg:px-10"><h2 className="font-display text-3xl font-semibold text-ink">Plan your next ecommerce move</h2><p className="mt-3 max-w-2xl text-graphite">Use practical seller calculators, prepare a project brief or request an account review.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[{title:"Free seller tools",href:"/resources/tools",text:"Calculate margin, advertising, inventory and shipping."},{title:"Request a free audit",href:"/resources/free-audit",text:"Share one product or account challenge for an initial review."},{title:"Product hunting",href:"/services/amazon-product-hunting",text:"Prepare a demand, competition and sourcing comparison."},{title:"3PL & fulfilment",href:"/services/3pl-warehousing-uae",text:"Discuss storage, preparation and order requirements."}].map(item=><a key={item.href} href={item.href} className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:border-brand"><h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-graphite">{item.text}</p><span className="mt-4 block font-semibold text-brand">Explore →</span></a>)}</div><div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-ink"><a href="/resources/arabic" lang="ar">العربية</a><a href="/resources/urdu" lang="ur">اردو</a><a href="/resources/hindi" lang="hi">हिन्दी</a><a href="/resources/chinese" lang="zh">中文</a><a href="/resources/portfolio">Creative briefs</a><a href="/resources/faq">FAQs</a></div></div></section>
      <FinalCTA />
    </>
  );
}
