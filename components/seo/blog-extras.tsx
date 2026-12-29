import { getContent } from "@/app/[locale]/blog/goa-packing-list-for-women/content";
import { RelatedTours } from "@/components/tours/tour-extras";
import { JsonLd } from "@/components/seo/json-ld";
import { BLOG_RELATED_TOURS } from "@/lib/data/blog-related-tours";
import { getRelatedTours, getTourText } from "@/lib/data/tour-extras";
import { getTranslations } from "@/lib/i18n/getTranslations";
import { blogPostingSchema } from "@/lib/seo/schema";

type BlogSlug = keyof typeof BLOG_RELATED_TOURS;

/** The post's own title and description, as in its metadata. */
function getPostText(slug: BlogSlug, locale: string) {
  const t = getTranslations(locale) as any;
  switch (slug) {
    case "andaman":
      return { title: t.blog.andamanTitle, ...pick(t.blogAndaman) };
    case "kerala":
      return { title: t.blog.keralaTitle, ...pick(t.blogKerala) };
    case "colonial-heritage-of-goa-and-india":
      return { title: t.blog.goaTitle, ...pick(t.blogGoa) };
    case "goa-packing-list-for-women":
      return getContent(locale).ui;
    default:
      return {
        title: "A Day in South Goa: Experience Goa Like a Local",
        description:
          "Plan a South Goa day trip with beaches, heritage, local food, airport tips, 2 to 4 day itineraries and answers to common South Goa travel questions.",
      };
  }
}

function pick(blog: { metadata: { description: string } }) {
  return { description: blog.metadata.description };
}

/** BlogPosting data and links to the tours that match the post. */
export function BlogExtras({ slug, locale }: { slug: BlogSlug; locale: string }) {
  const { title, description } = getPostText(slug, locale);
  return (
    <>
      <JsonLd data={blogPostingSchema(slug, title, description, locale)} />
      <RelatedTours
        title={getTourText(locale).related}
        tours={getRelatedTours(BLOG_RELATED_TOURS[slug], locale)}
      />
    </>
  );
}
