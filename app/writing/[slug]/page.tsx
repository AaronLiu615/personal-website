import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return {
      title: `${post.title} — Aaron Liu`,
      description: post.description,
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  if (!post.published) notFound();

  const { content } = await compileMDX({
    source: post.content,
    options: {
      parseFrontmatter: false,
      mdxOptions: { remarkPlugins: [remarkGfm] },
    },
  });

  const date = new Date(post.date + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="pt-8">
      <header className="mb-10">
        <h1 className="text-xl font-semibold mb-2" style={{ color: "var(--fg)" }}>
          {post.title}
        </h1>
        <time className="text-sm" style={{ color: "var(--fg-muted)" }} dateTime={post.date}>
          {date}
        </time>
        {post.description && (
          <p className="mt-2 text-sm" style={{ color: "var(--fg-muted)" }}>
            {post.description}
          </p>
        )}
      </header>
      <div className="prose text-sm">{content}</div>
    </article>
  );
}
