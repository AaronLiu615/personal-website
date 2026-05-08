import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  const date = new Date(post.date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="py-4" style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <Link
          href={`/writing/${post.slug}`}
          className="text-sm font-medium hover:opacity-70 transition-opacity"
          style={{ color: "var(--fg)" }}
        >
          {post.title}
        </Link>
        <time
          className="text-xs shrink-0"
          style={{ color: "var(--fg-muted)" }}
          dateTime={post.date}
        >
          {date}
        </time>
      </div>
      {post.description && (
        <p className="mt-1 text-sm" style={{ color: "var(--fg-muted)" }}>
          {post.description}
        </p>
      )}
    </article>
  );
}
