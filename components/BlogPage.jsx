import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getBlogs, thumb } from "@/lib/blogs"

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })

/* Image with a blurred copy behind it, so any aspect ratio fills the frame
   and the real image is never cropped (keeps your object-contain behaviour). */
function Cover({ blog, width, height, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-brand-50 ${className}`}>
      <img
        src={thumb(blog.image, 200)}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-60 blur-2xl"
      />
      <img
        src={thumb(blog.image, width)}
        alt={blog.title}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="relative h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {/* soft light sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/4 -skew-x-[20deg] bg-white/40 opacity-0 blur-md transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100"
      />
    </div>
  )
}

/* The date lives in a notch cut into the image's bottom-left corner.
   The two box-shadow pieces create the inverted rounded corners. */
function DateTab({ date }) {
  return (
    <time
      dateTime={new Date(date).toISOString()}
      className="absolute bottom-0 left-0 z-10 rounded-tr-[18px] bg-white pl-1 pr-4 pt-2 text-[0.78rem] font-semibold text-brand-800
        before:absolute before:-top-[18px] before:left-0 before:h-[18px] before:w-[18px] before:rounded-bl-[18px] before:shadow-[-7px_7px_0_7px_#fff] before:content-['']
        after:absolute after:-right-[18px] after:bottom-0 after:h-[18px] after:w-[18px] after:rounded-bl-[18px] after:shadow-[-7px_7px_0_7px_#fff] after:content-['']"
    >
      {fmt(date)}
    </time>
  )
}

function ArrowButton() {
  return (
    <span
      className="h-10 w-10 inline-flex shrink-0 items-center justify-center rounded-full border border-gold/50 bg-gold-soft text-gold-deep transition-all duration-300 group-hover:rotate-12 group-hover:border-gold group-hover:bg-gold group-hover:text-gold-ink"
    >
      <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
    </span>
  )
}

const cardBase =
  "group relative flex overflow-hidden bg-white p-2.5 shadow-[0_1px_0_rgba(15,40,90,0.04),0_14px_34px_-14px_rgba(15,40,90,0.22)] ring-1 ring-brand-100/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-16px_rgba(15,40,90,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"

/* Standard card: framed image with notched date tab, serif title, round arrow */
function BlogCard({ blog }) {
  return (
    <Link
      href={`/blogs/${blog.permalink}`}
      className={`${cardBase} flex-col rounded-[28px]`}
    >
      <div className="relative">
        <Cover blog={blog} width={700} height={437} className="aspect-[16/10] rounded-[20px]" />
        <DateTab date={blog.date} />
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <h3 className="line-clamp-2 font-serif text-[1.25rem] font-semibold leading-[1.3] text-brand-900 transition-colors group-hover:text-brand-600">
          {blog.title}
        </h3>

        {blog.metaDescription && (
          <p className="mt-2.5 line-clamp-3 text-[0.92rem] leading-[1.65] text-slate-500">{blog.metaDescription}</p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="text-sm font-bold text-brand-900">Read article</span>
          <ArrowButton />
        </div>
      </div>

      {/* accent line that draws in along the bottom edge on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-300 via-brand-500 to-brand-800 transition-transform duration-500 ease-out group-hover:scale-x-100"
      />
    </Link>
  )
}

export default async function BlogPage() {
  let blogs = []
  let failed = false
  try {
    blogs = await getBlogs()
  } catch (e) {
    failed = true
    console.error("Failed to load blogs:", e.message) // e.g. DB unreachable
  }

  return (
    <section className="bg-gradient-to-b from-white to-[#f4f7fc] py-16 max-[720px]:py-10">
      <div className="container-x">
        {blogs.length === 0 && (
          <div className="mx-auto max-w-md rounded-3xl bg-white px-8 py-14 text-center shadow-glass">
            <p className="text-lg font-bold text-brand-900">{failed ? "Blogs are unavailable right now" : "No blogs yet"}</p>
            <p className="mt-2 text-sm text-slate-500">
              {failed ? "Please refresh in a minute." : "Please check back soon."}
            </p>
          </div>
        )}

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((b) => (
            <BlogCard key={b._id} blog={b} />
          ))}
        </div>
      </div>
    </section>
  )
}