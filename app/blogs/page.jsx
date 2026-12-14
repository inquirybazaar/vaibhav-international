import BlogPage from "@/components/BlogPage"
import PageHero from "@/components/ui/PageHero"
import CTA from "@/components/CTA"
import LocationMap from "@/components/LocationMap"

export const dynamic = "force-dynamic"

export const metadata = {
  title: "Blogs",
  description:
    "Articles, guides and updates on titanium dioxide, resins, stearates, road marking materials and industrial chemicals from Vaibhav International.",
}

export default function Blogs() {
  return (
    <div>
      <PageHero
        eyebrow="Insights & Updates"
        title="Our"
        highlight="Blogs"
        description="Guides, product knowledge and industry updates from our chemical supply team in New Delhi."
        bannerImage="/about_banner.webp"
      />
      <BlogPage />
      <LocationMap/>
      <CTA />
    </div>
  )
}
