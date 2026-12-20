import Link from "next/link";
import ClientMap from "@/features/maps/components/ClientMap";

const areas = [
  { title: "Talukas", href: "/my-city/Administrative/talukas", text: "Explore Udupi district by taluk." },
  { title: "Gram Panchayats", href: "/my-city/Administrative/gram-panchayats", text: "Browse Gram Panchayats and their local data." },
  { title: "Wards", href: "/my-city/Administrative/wards", text: "Explore Udupi’s ward areas." },
  { title: "Municipalities", href: "/my-city/Administrative/municipalities", text: "Browse urban local bodies." },
];

export default function MyCityPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-bold text-gray-900">Explore My City</h1>
      <p className="mt-2 text-gray-600">Explore Udupi district and its local areas on the map.</p>
      <section aria-label="Map of Udupi district" className="mt-6 h-[420px] overflow-hidden rounded-2xl border border-gray-200 shadow-sm md:h-[560px]">
        <ClientMap />
      </section>
      <nav aria-label="Administrative areas" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {areas.map((area) => (
          <Link key={area.title} href={area.href} className="rounded-xl border border-gray-200 p-5 transition hover:border-teal-700 hover:bg-teal-50">
            <h2 className="font-semibold text-gray-900">{area.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{area.text}</p>
          </Link>
        ))}
      </nav>
    </main>
  );
}
