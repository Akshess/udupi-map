export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  return (
    <section className="mx-auto max-w-3xl px-5 py-12">
      <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">Community profile</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-900">{username}</h1>
      <p className="mt-3 text-slate-600">This public profile is ready for profile data to be connected.</p>
    </section>
  );
}
