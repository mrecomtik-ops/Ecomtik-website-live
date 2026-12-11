import { createFileRoute, notFound } from "@tanstack/react-router";
import { ResourcePage, getResourceMeta } from "@/components/site/ResourcePage";
export const Route = createFileRoute("/resources/$slug")({
  loader: ({ params }) => { const meta = getResourceMeta(params.slug); if (!meta) throw notFound(); return {slug:params.slug, ...meta}; },
  head: ({ loaderData }) => loaderData ? { meta: [{title: loaderData.title + " | Ecomtik"},{name:"description",content:loaderData.description},{property:"og:title",content:loaderData.title + " | Ecomtik"},{property:"og:description",content:loaderData.description},{property:"og:url",content:"https://ecomtik.com/resources/"+loaderData.slug},{property:"og:type",content:"website"},{property:"og:image",content:"https://ecomtik.com/images/hero-amazon-growth.jpg"},{name:"twitter:card",content:"summary_large_image"}], links:[{rel:"canonical",href:"https://ecomtik.com/resources/"+loaderData.slug}] } : {},
  component: ResourceRouteComponent
});
function ResourceRouteComponent() { const data=Route.useLoaderData(); return <ResourcePage key={data.slug} slug={data.slug} title={data.title} description={data.description}/>; }
