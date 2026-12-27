// Phase 7: Blog Post Detail Page
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-bold">Post: {slug}</h1>
      <p className="mt-2 text-slate-600">To be implemented in Phase 7.</p>
    </section>
  );
}
