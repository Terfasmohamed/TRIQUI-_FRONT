export default function MyOfferDetails() {
  const offer = {
    from: "Alger, Algérie",
    to: "Oran, Algérie",
    category: "Clothes and Documents",
    date: "14:30 26 Dec 2026",
    weight: "5Kg",
    volume: "1.3 M",
    fromCity: "Alger",
    toCity: "Oran",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=600&auto=format&fit=crop",
  };

  return (
    <main className="min-h-screen bg-[#f3f3f3] w-full pb-8">
      <header className="sticky top-0 z-10 bg-[#f3f3f3] px-4 pt-4 pb-3 border-b border-[#e9e9e9]">
        <div className="grid grid-cols-3 items-start">
          <button className="justify-self-start mt-2 text-red-500 text-xl font-semibold">
            ←
          </button>

          <h1 className="justify-self-center text-[22px] font-extrabold text-[#1f2937]">
            MyOffers Details
          </h1>

          <div className="justify-self-end flex flex-col items-end -mt-1">
            <button className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-black">
              ◐
            </button>
            <button className="mt-2 text-gray-500 text-lg leading-none">☰</button>
          </div>
        </div>
      </header>

      <section className="px-2.5 pt-4">
        <article className="bg-white rounded-[22px] shadow-sm px-4 py-5">
          <div className="flex gap-3 items-start">
            <img
              src={offer.image}
              alt={offer.category}
              className="w-[72px] h-[72px] rounded object-cover shrink-0"
            />

            <div className="flex-1 min-w-0">
              <h2 className="font-extrabold text-[18px] leading-6 text-[#111827]">
                {offer.from}{" "}
                <span className="text-red-500 font-bold">→</span>{" "}
                {offer.to}
              </h2>

              <p className="text-center text-[16px] text-[#333] mt-4">
                {offer.category}
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#d9d9d9] pb-2">
              <div className="flex items-center gap-3 text-[#314650]">
                <span>📅</span>
                <span className="text-[15px]">Date</span>
              </div>
              <span className="text-[15px] text-[#314650]">{offer.date}</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#d9d9d9] pb-2">
              <div className="flex items-center gap-3 text-[#314650]">
                <span>🧱</span>
                <span className="text-[15px]">Weight</span>
              </div>
              <span className="text-[15px] text-[#314650]">{offer.weight}</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#d9d9d9] pb-2">
              <div className="flex items-center gap-3 text-[#314650]">
                <span>🎁</span>
                <span className="text-[15px]">Volume</span>
              </div>
              <span className="text-[15px] text-[#314650]">{offer.volume}</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#d9d9d9] pb-2">
              <div className="flex items-center gap-3 text-[#314650]">
                <span>📍</span>
                <span className="text-[15px]">From</span>
              </div>
              <span className="text-[15px] text-[#314650]">{offer.fromCity}</span>
            </div>

            <div className="flex items-center justify-between border-b border-[#d9d9d9] pb-2">
              <div className="flex items-center gap-3 text-[#314650]">
                <span>📍</span>
                <span className="text-[15px]">To</span>
              </div>
              <span className="text-[15px] text-[#314650]">{offer.toCity}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button className="flex-1 h-10 rounded-lg border border-gray-300 text-gray-500 text-sm">
              Edit
            </button>
            <button className="flex-1 h-10 rounded-lg border border-red-300 text-red-500 text-sm">
              Delete
            </button>
          </div>
        </article>
      </section>
    </main>
  );
}