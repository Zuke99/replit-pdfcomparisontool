import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt?: string | null;
  coverImage?: string | null;
  tags?: string[] | null;
}

export function BlogCard({ title, slug, excerpt, coverImage, tags }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <Card className="h-full overflow-hidden transition-all hover-elevate cursor-pointer">
        {coverImage && (
          <div className="aspect-video w-full overflow-hidden">
            <img
              src={coverImage}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <CardHeader className="pb-2">
          <h3 className="text-lg font-semibold line-clamp-2">{title}</h3>
        </CardHeader>
        <CardContent className="space-y-3">
          {excerpt && (
            <p className="text-sm text-muted-foreground line-clamp-3">{excerpt}</p>
          )}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
