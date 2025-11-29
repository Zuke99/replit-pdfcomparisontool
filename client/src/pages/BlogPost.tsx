import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import type { Blog } from "@shared/schema";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  
  const { data: blog, isLoading, error } = useQuery<Blog>({
    queryKey: ["/api/blogs", params.slug],
  });

  if (error) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Blog post not found</h1>
            <p className="mt-2 text-muted-foreground">
              The blog post you're looking for doesn't exist.
            </p>
            <Link href="/blog" className="mt-4 inline-block">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <article className="py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-4 md:px-6">
            <Link href="/blog" className="inline-block mb-8">
              <Button variant="ghost" className="gap-2" data-testid="button-back-to-blog">
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Button>
            </Link>

            {isLoading ? (
              <div className="space-y-6">
                <Skeleton className="h-10 w-3/4" />
                <div className="flex gap-4">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-24" />
                </div>
                <Skeleton className="aspect-video w-full" />
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ) : blog ? (
              <>
                <header className="mb-8">
                  <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
                    {blog.title}
                  </h1>
                  
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    {blog.createdAt && (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={new Date(blog.createdAt).toISOString()}>
                          {new Date(blog.createdAt).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </time>
                      </div>
                    )}
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4" />
                        <div className="flex gap-1">
                          {blog.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </header>

                {blog.coverImage && (
                  <div className="mb-8 overflow-hidden rounded-lg">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full"
                    />
                  </div>
                )}

                <div
                  className="prose prose-neutral dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: blog.content }}
                />
              </>
            ) : null}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
