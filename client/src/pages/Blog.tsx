import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogCard } from "@/components/BlogCard";
import type { BlogPreview } from "@shared/schema";

export default function Blog() {
  const { data: blogs, isLoading } = useQuery<BlogPreview[]>({
    queryKey: ["/api/blogs", { published: "true" }],
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="mb-12 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Blog</h1>
                <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                  Insights, tutorials, and updates about PDF comparison and document
                  management.
                </p>
              </div>
              <Link href="/blog/admin">
                <Button variant="outline" className="gap-2" data-testid="button-blog-admin">
                  <PenSquare className="h-4 w-4" />
                  Write Post
                </Button>
              </Link>
            </div>

            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-video w-full" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                ))}
              </div>
            ) : blogs && blogs.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog) => (
                  <BlogCard
                    key={blog.slug}
                    title={blog.title}
                    slug={blog.slug}
                    excerpt={blog.excerpt}
                    coverImage={blog.coverImage}
                    tags={blog.tags}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16">
                <p className="text-muted-foreground">No blog posts yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check back soon for new content
                </p>
                <Link href="/blog/admin" className="mt-4">
                  <Button data-testid="button-create-first-post">Create First Post</Button>
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
