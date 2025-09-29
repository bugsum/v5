// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";

// Inline mock posts
const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    date: "2025-01-01",
    content:
      "This is the first mock blog post. It shows how slugs work in Next.js App Router.",
  },
  {
    slug: "nextjs-static-blog",
    title: "Building a Static Blog with Next.js",
    date: "2025-02-01",
    content:
      "Learn how to build and deploy a static blog using Next.js App Router and GitHub Pages.",
  },
];

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);

  if (!post) return notFound();

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-2 text-4xl font-bold text-shadow-md">{post.title}</h1>
      <p className="mb-6 text-gray-500">{post.date}</p>
      <article className="prose lg:prose-xl">
        <p>{post.content}</p>
      </article>
    </main>
  );
}
