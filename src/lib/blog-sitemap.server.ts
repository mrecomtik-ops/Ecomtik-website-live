import { getStore } from "@netlify/blobs";
import { getRecordBySlug } from "@/content/registry";
import type { CustomBlogPost } from "./blog-store-server-fn";

const escapeXml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function blogSitemap(): Promise<Response> {
  try {
    const store = getStore({ name: "blog-posts", consistency: "strong" });
    const { blobs } = await store.list();
    const posts = await Promise.all(
      blobs.map((blob) => store.get(blob.key, { type: "json" }) as Promise<CustomBlogPost | null>)
    );
    const urls = posts.flatMap((post) => {
      if (!post || post.status !== "published" || !/^[a-z0-9-]{1,80}$/.test(post.slug) || getRecordBySlug("blog", post.slug)) return [];
      const loc = escapeXml("https://ecomtik.com/blog/" + post.slug);
      const modified = post.updatedAt && Number.isFinite(Date.parse(post.updatedAt))
        ? "<lastmod>" + new Date(post.updatedAt).toISOString().slice(0, 10) + "</lastmod>" : "";
      return ["<url><loc>" + loc + "</loc>" + modified + "</url>"];
    });
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join("\n") + "</urlset>", {
      headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=300" },
    });
  } catch {
    return new Response("Blog sitemap temporarily unavailable", { status: 503, headers: { "retry-after": "300", "cache-control": "no-store" } });
  }
}
