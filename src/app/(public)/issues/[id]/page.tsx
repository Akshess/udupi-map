export default async function IssueDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <section className="mx-auto max-w-4xl px-5 py-12">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Community issue</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">Issue details</h1>
      <p className="mt-3 text-slate-600">Issue {id} hasn’t been connected to issue data yet.</p>
    </section>
  );
}
