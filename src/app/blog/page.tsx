// app/page.tsx
import Link from "next/link";

const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    date: "2025-01-01",
  },
  {
    slug: "nextjs-static-blog",
    title: "Building a Static Blog with Next.js",
    date: "2025-02-01",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-6 text-4xl font-bold text-shadow-lg">My Blog</h1>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li
            key={post.slug}
            className="rounded-2xl p-4 shadow transition hover:shadow-lg"
          >
            <Link href={`/blog/${post.slug}`}>
              <h2 className="text-2xl font-semibold text-blue-600 hover:underline">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500">{post.date}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
