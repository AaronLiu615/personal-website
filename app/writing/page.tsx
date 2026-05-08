import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing — Aaron Liu",
  description: "Articles and notes",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <div className="pt-8">
      <h1 className="text-xl font-semibold mb-8" style={{ color: "var(--fg)" }}>
        Writing
      </h1>
      {posts.length === 0 ? (
        <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
          Nothing here yet.
        </p>
      ) : (
        <div>
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
