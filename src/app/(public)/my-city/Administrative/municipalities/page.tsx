import LocalAreaMapClient from "@/features/maps/components/LocalAreaMapClient";

export default function MunicipalitiesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-6">
      <h1 className="text-3xl font-bold text-gray-900">Municipalities</h1>
      <p className="mt-2 max-w-3xl text-sm text-gray-600">Explore Udupi city on the map. Municipal boundary data can be added when an authoritative dataset is available.</p>
      <section aria-label="Map of Udupi city" className="mt-6 h-[420px] overflow-hidden rounded-2xl border border-gray-200 md:h-[560px]">
        <LocalAreaMapClient />
      </section>
    </main>
  );
}
