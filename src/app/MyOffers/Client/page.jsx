export default function MyOffers() {
  const offers = [
    {
      id: 1,
      from: "Alger, Algérie",
      to: "Oran, Algérie",
      category: "Clothes and Documents",
      date: "26 Dec 2026 - 14:30",
      weight: "2.5 Kg",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      from: "Oran, Algérie",
      to: "Bejai, Algérie",
      category: "iron and silk",
      date: "05 Mai 2026 - 10:30",
      weight: "20 Kg",
      image:
        "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 3,
      from: "Jelfa, Algérie",
      to: "Setif, Algérie",
      category: "Tabac and Parfums",
      date: "13 Feb 2026 - 14:30",
      weight: "8 Kg",
      image:
        "https://images.unsplash.com/photo-1588405748880-12d1d2a59db9?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      from: "Alger, Algérie",
      to: "Tlemcen, Algérie",
      category: "electronics",
      date: "03 Jun 2026 - 14:30",
      weight: "10 Kg",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen bg-[#f3f3f3] max-w-sm mx-auto relative pb-24">
      <header className="sticky top-0 z-10 bg-[#f3f3f3] px-4 pt-4 pb-3">
        <div className="flex items-center justify-between mb-4">
          <button className="text-red-500 text-xl font-semibold">←</button>

          <h1 className="text-[24px] font-extrabold text-[#1f2937]">
            My Offers
          </h1>

          <button className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-black">
            ◐
          </button>
        </div>

        <div className="flex justify-end">
          <button className="text-gray-500 text-lg">☰</button>
        </div>
      </header>

      <section className="px-3 space-y-5">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-[22px] shadow-sm px-4 py-4"
          >
            <div className="flex gap-3">
              <div className="flex-1 min-w-0">
                <h2 className="font-extrabold text-[18px] leading-6 text-[#111827]">
                  {offer.from}{" "}
                  <span className="text-red-500 font-bold">→</span>{" "}
                  {offer.to}
                </h2>

                <p className="text-center text-[16px] text-[#333] mt-3">
                  {offer.category}
                </p>

                {/* ✅ FIXED SECTION */}
                <div className="flex items-center gap-5 mt-5 text-[15px] text-[#222]">
                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <span>📅</span>
                    <span className="font-medium whitespace-nowrap">
                      {offer.date}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 whitespace-nowrap">
                    <span>🧳</span>
                    <span className="font-medium whitespace-nowrap">
                      {offer.weight}
                    </span>
                  </div>
                </div>
              </div>

              <img
                src={offer.image}
                alt={offer.category}
                className="w-24 h-24 rounded object-cover shrink-0"
              />
            </div>

            <div className="flex items-center justify-between mt-6">
              <button className="text-red-500 font-bold text-[16px]">
                View Details
              </button>

              <div className="flex gap-2">
                <button className="px-4 py-1.5 rounded-lg border border-gray-300 text-gray-500 text-sm">
                  Edit
                </button>
                <button className="px-4 py-1.5 rounded-lg border border-red-300 text-red-500 text-sm">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <button className="fixed bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 w-16 h-16 rounded-full bg-red-500 text-white text-4xl shadow-lg flex items-center justify-center">
        +
      </button>
    </main>
  );
}