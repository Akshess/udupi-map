import Link from "next/link";

const milestones = [
  {
    title: "A coastal region with a long cultural history",
    text: "The Udupi region is part of Tulunadu, a coastal area shaped by centuries of trade, languages, religious traditions and distinctive local customs.",
  },
  {
    title: "Udupi and the Madhva tradition",
    text: "Udupi is closely associated with the 13th-century philosopher Madhvacharya and the Sri Krishna Matha. The temple and the Ashta Mathas remain important centers of worship and learning.",
  },
  {
    title: "Udupi district is formed",
    text: "On 25 August 1997, Udupi, Kundapura and Karkala were separated from the former Dakshina Kannada district to form Udupi district.",
  },
];

export default function HistoryPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6">
      <Link href="/" className="text-sm font-medium text-teal-800 hover:underline">← Back to home</Link>
      <header className="mt-8 border-b border-gray-200 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">People · place · tradition</p>
        <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-gray-900 md:text-5xl">A brief history of Udupi</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-600">From its coastal roots to a district shaped by spiritual learning and local life, Udupi’s story continues to evolve.</p>
      </header>

      <div className="divide-y divide-gray-200">
        {milestones.map((item, index) => (
          <article key={item.title} className="grid gap-3 py-8 sm:grid-cols-[5rem_1fr] sm:gap-6">
            <span className="font-serif text-3xl text-teal-800">0{index + 1}</span>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-gray-900">{item.title}</h2>
              <p className="mt-3 leading-7 text-gray-700">{item.text}</p>
            </div>
          </article>
        ))}
      </div>

      <aside className="mt-4 rounded-2xl bg-amber-50 p-6">
        <h2 className="font-semibold text-gray-900">Read more from official sources</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li><a className="text-teal-800 underline" href="https://udupi.nic.in/en/history/" target="_blank" rel="noreferrer">History of Udupi · District Administration</a></li>
          <li><a className="text-teal-800 underline" href="https://udupi.nic.in/en/about-district/" target="_blank" rel="noreferrer">About Udupi district · District Administration</a></li>
          <li><a className="text-teal-800 underline" href="https://karnatakatourism.org/en/attractions/udupi-sri-krishna-temple/" target="_blank" rel="noreferrer">Sri Krishna Matha · Karnataka Tourism</a></li>
        </ul>
      </aside>
    </main>
  );
}
