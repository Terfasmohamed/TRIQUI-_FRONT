import Link from "next/link";

export default function ClientHome() {
  const requests = [
    {
      id: 1,
      name: "Sami Mansour",
      badge: "VERIFIED",
      badgeColor: "bg-[#DDF8E4] text-[#34A853]",
      price: "2,500 DA",
      cargo: "Furniture • 150 kg",
      from: "Dely Ibrahim, Alger",
      to: "Bab Ezzouar, Alger",
      note: `"Need a large van for a sofa and two armchairs. Careful handling required. Elevator available."`,
      time: "ASAP • Today",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Meriem Belkaid",
      badge: "REGULAR",
      badgeColor: "bg-[#E8F0FF] text-[#5B86FF]",
      price: "1,200 DA",
      cargo: "Electronics • 12 kg",
      from: "Kouba, Alger",
      to: "Hydra, Alger",
      note: "",
      time: "Tomorrow • 10:00",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6] pb-24">
      <section className="bg-[#FF3B30] rounded-b-[36px] px-4 pt-3 pb-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/85 text-[13px] mb-1">Welcome back,</p>
            <h1 className="text-white text-[34px] font-extrabold leading-none">
              Ahmed Benali
            </h1>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <button className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-white text-[18px]">
              ☾
            </button>
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop"
              alt="profile"
              className="w-11 h-11 rounded-full object-cover border-2 border-white/30"
            />
          </div>
        </div>

        <div className="mt-6 bg-white rounded-[18px] h-14 px-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 text-[#9CA3AF] min-w-0">
            <span className="text-[18px]">🔍</span>
            <span className="text-[15px] truncate">
              Where to? / Find a request
            </span>
          </div>
          <button className="text-[#FF3B30] text-[18px]">⇅</button>
        </div>
      </section>

      <section className="px-4 pt-4">
        <div className="bg-[#E9EAEC] rounded-[16px] p-1 flex items-center">
          <button className="flex-1 h-11 rounded-[12px] bg-[#F5F5F5] text-[#FF3B30] font-semibold text-[14px] shadow-sm">
            Client Requests
          </button>
          <button className="flex-1 h-11 rounded-[12px] text-[#6B7280] font-medium text-[14px]">
            Active Shippers
          </button>
        </div>

        <h2 className="mt-5 text-[17px] font-extrabold text-[#1F2937]">
          New Requests
        </h2>

        <div className="mt-4 space-y-4">
          {requests.map((request) => (
            <article
              key={request.id}
              className="bg-white rounded-[22px] px-4 py-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <img
                    src={request.image}
                    alt={request.name}
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-[17px] font-extrabold text-[#2B3445] leading-none">
                        {request.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${request.badgeColor}`}
                      >
                        {request.badge}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#9CA3AF] mt-1">
                      Cargo: {request.cargo}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-[#FF3B30] text-[15px] font-extrabold">
                    {request.price}
                  </p>
                  <p className="text-[9px] text-[#A3A3A3] font-semibold mt-0.5">
                    BUDGET
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                  <span className="w-2 h-2 rounded-full bg-[#FF3B30] shrink-0"></span>
                  <span>{request.from}</span>
                </div>

                <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                  <span className="w-2 h-2 rounded-full border-2 border-[#FF3B30] shrink-0"></span>
                  <span>{request.to}</span>
                </div>
              </div>

              {request.note ? (
                <div className="mt-4 rounded-[14px] bg-[#F7F8FB] px-4 py-3">
                  <p className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wide">
                    Client&apos;S Note
                  </p>
                  <p className="text-[12px] italic text-[#6B7280] mt-2 leading-5">
                    {request.note}
                  </p>
                </div>
              ) : null}

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="text-[11px] text-[#9CA3AF] font-medium">
                  ⏱ {request.time}
                </div>

                <button className="h-11 px-6 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold shadow-sm">
                  Send Offer
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Link
          href="/create-offer"
        className="fixed bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#FF3B30] text-white text-[36px] shadow-[0_12px_24px_rgba(255,59,48,0.35)] flex items-center justify-center z-20"
        >
            +
        </Link>

      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-[#E5E7EB] h-20 px-5 flex items-center justify-between z-10">
        <button className="flex flex-col items-center gap-1 text-[#FF3B30] min-w-[56px]">
          <span className="text-[18px]">⌂</span>
          <span className="text-[10px] font-bold tracking-wide">HOME</span>
        </button>

        <button className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px]">
          <span className="text-[18px]">🚚</span>
          <span className="text-[10px] font-medium tracking-wide">
            SHIPMENTS
          </span>
        </button>

        <div className="w-16"></div>

        <button className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px]">
          <span className="text-[18px]">💬</span>
          <span className="text-[10px] font-medium tracking-wide">
            MESSAGES
          </span>
        </button>

        <button className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px]">
          <span className="text-[18px]">◠</span>
          <span className="text-[10px] font-medium tracking-wide">PROFILE</span>
        </button>
      </nav>
    </main>
  );
}