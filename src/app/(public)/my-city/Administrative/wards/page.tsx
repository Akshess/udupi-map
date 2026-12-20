import LocalAreaMapClient from "@/features/maps/components/LocalAreaMapClient";

export default function WardsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold text-gray-900">Wards</h1>
      <p className="mt-2 max-w-3xl text-sm text-gray-600">Explore the Udupi city area. Ward boundary data can be added to this map when an authoritative dataset is available.</p>
      <section aria-label="Map of Udupi city" className="mt-6 h-[420px] overflow-hidden rounded-2xl border border-gray-200 md:h-[560px]">
        <LocalAreaMapClient />
      </section>
    </main>
  );
}
