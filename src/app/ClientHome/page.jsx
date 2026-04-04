"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const WILAYAS = [
  "Alger",
  "Adrar",
  "Aïn Defla",
  "Aïn Témouchent",
  "Alger",
  "Annaba",
  "Batna",
  "Béchar",
  "Beni Abbès",
  "Béni Bounès",
  "Blida",
  "Bordj Bou Arreridj",
  "Bouira",
  "Boumerdès",
  "Chlef",
  "Constantine",
  "Dély Ibrahim",
  "Djelfa",
  "El Bayadh",
  "El Oued",
  "El Tarf",
  "Ghardaia",
  "Guelma",
  "Hydra",
  "Illizi",
  "Jijel",
  "Khenchela",
  "Kouba",
  "Laghouat",
  "Larbaa",
  "Mascara",
  "Médéa",
  "Mila",
  "Mostaganem",
  "M'Sila",
  "Naâma",
  "Oran",
  "Ouargla",
  "Oum El Bouaghi",
  "Saïda",
  "Sidi Bel Abbès",
  "Sidi Aïch",
  "Skikda",
  "Souk Ahras",
  "Tamanrasset",
  "Tébessa",
  "Tiaret",
  "Tindouf",
  "Tipasa",
  "Tissemsilt",
  "Tizi Ouzou",
  "Touat",
  "Trézel",
  "Tunis",
];

export default function ClientHome() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filters, setFilters] = useState({
    wilayaFrom: "",
    wilayaTo: "",
    minWeight: 0,
    maxWeight: 1000,
    size: "",
  });

  const requests = [
    {
      id: 1,
      name: "Sami Mansour",
      badge: "VERIFIED",
      badgeColor: "bg-[#DDF8E4] text-[#34A853]",
      price: "2,500 DA",
      cargo: "Furniture • 150 kg",
      cargoType: "Furniture",
      weight: 150,
      size: "large",
      from: "Dely Ibrahim, Alger",
      fromWilaya: "Alger",
      to: "Bab Ezzouar, Alger",
      toWilaya: "Alger",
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
      cargoType: "Electronics",
      weight: 12,
      size: "small",
      from: "Kouba, Alger",
      fromWilaya: "Alger",
      to: "Hydra, Alger",
      toWilaya: "Alger",
      note: "",
      time: "Tomorrow • 10:00",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    },
  ];

  // Filtrer les résultats
  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.cargoType.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesWilayaFrom =
      !filters.wilayaFrom || request.fromWilaya === filters.wilayaFrom;
    const matchesWilayaTo =
      !filters.wilayaTo || request.toWilaya === filters.wilayaTo;
    const matchesWeight =
      request.weight >= filters.minWeight &&
      request.weight <= filters.maxWeight;
    const matchesSize = !filters.size || request.size === filters.size;

    return (
      matchesSearch &&
      matchesWilayaFrom &&
      matchesWilayaTo &&
      matchesWeight &&
      matchesSize
    );
  });

  const handleNavigateToShipper = () => {
    router.push("/ShipperHome");
  };

  const handleSendPackage = () => {
    setShowCreateModal(false);
    router.push("/CreateOfferClient");
  };

  const handleOfferTrip = () => {
    setShowCreateModal(false);
    router.push("/CreateOfferShipper");
  };

  const resetFilters = () => {
    setFilters({
      wilayaFrom: "",
      wilayaTo: "",
      minWeight: 0,
      maxWeight: 1000,
      size: "",
    });
    setSearchQuery("");
  };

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

        {/* Search Bar with Filter Button */}
        <div className="mt-6 bg-white rounded-[18px] h-14 px-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 text-[#9CA3AF] min-w-0 flex-1">
            <span className="text-[18px]">🔍</span>
            <input
              type="text"
              placeholder="Where to? / Find a request"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-[15px] placeholder-[#9CA3AF] text-[#2B3445]"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="text-[#FF3B30] text-[18px] hover:scale-110 transition"
          >
            ⇅
          </button>
        </div>
      </section>

      {/* Filter Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-extrabold text-[#1F2937]">
                Filters
              </h2>
              <button
                onClick={() => setShowFilters(false)}
                className="text-[24px] text-[#9CA3AF]"
              >
                ✕
              </button>
            </div>

            {/* Wilaya From */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Wilaya (Departure)
              </label>
              <select
                value={filters.wilayaFrom}
                onChange={(e) =>
                  setFilters({ ...filters, wilayaFrom: e.target.value })
                }
                className="w-full px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px] text-[#2B3445]"
              >
                <option value="">All Wilayas</option>
                {WILAYAS.map((wilaya) => (
                  <option key={wilaya} value={wilaya}>
                    {wilaya}
                  </option>
                ))}
              </select>
            </div>

            {/* Wilaya To */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Wilaya (Destination)
              </label>
              <select
                value={filters.wilayaTo}
                onChange={(e) =>
                  setFilters({ ...filters, wilayaTo: e.target.value })
                }
                className="w-full px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px] text-[#2B3445]"
              >
                <option value="">All Wilayas</option>
                {WILAYAS.map((wilaya) => (
                  <option key={wilaya} value={wilaya}>
                    {wilaya}
                  </option>
                ))}
              </select>
            </div>

            {/* Weight Range */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Weight (kg): {filters.minWeight}kg - {filters.maxWeight}kg
              </label>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minWeight}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minWeight: parseInt(e.target.value) || 0,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxWeight}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxWeight: parseInt(e.target.value) || 1000,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-3 uppercase tracking-wide">
                Size
              </label>
              <div className="flex gap-3">
                {["small", "medium", "large"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFilters({ ...filters, size })}
                    className={`flex-1 px-4 py-3 rounded-[12px] text-[14px] font-semibold capitalize transition ${
                      filters.size === size
                        ? "bg-[#FF3B30] text-white"
                        : "bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-6 border-t border-[#E5E7EB]">
              <button
                onClick={resetFilters}
                className="flex-1 h-12 rounded-[14px] bg-[#E5E7EB] text-[#6B7280] text-[14px] font-bold"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilters(false)}
                className="flex-1 h-12 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      <section className="px-4 pt-4">
        <div className="bg-[#E9EAEC] rounded-[16px] p-1 flex items-center">
          <button className="flex-1 h-11 rounded-[12px] bg-[#F5F5F5] text-[#FF3B30] font-semibold text-[14px] shadow-sm">
            Client Requests
          </button>
          <button
            onClick={handleNavigateToShipper}
            className="flex-1 h-11 rounded-[12px] text-[#6B7280] font-medium text-[14px] hover:bg-[#F5F5F5] transition"
          >
            Active Shippers
          </button>
        </div>

        <h2 className="mt-5 text-[17px] font-extrabold text-[#1F2937]">
          New Requests {filteredRequests.length > 0 && `(${filteredRequests.length})`}
        </h2>

        <div className="mt-4 space-y-4">
          {filteredRequests.length > 0 ? (
            filteredRequests.map((request) => (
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

                  <button 
                   onClick={ () => router.push("/ClientHome/Details")}
                  className="h-11 px-6 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold shadow-sm hover:bg-[#E63A2F] transition">
                    Details
                  </button>

                </div>
              </article>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-[#9CA3AF] text-[16px]">
                No requests match your filters
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Create New Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-6 max-w-md mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[24px] font-extrabold text-[#1F2937]">
                Create New
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-[24px] text-[#9CA3AF] hover:text-[#6B7280]"
              >
                ✕
              </button>
            </div>

            <p className="text-[14px] text-[#9CA3AF] mb-6">
              What would you like to do today?
            </p>

            {/* Send a Package */}
            <button
              onClick={handleSendPackage}
              className="w-full flex items-center gap-4 px-4 py-4 mb-3 bg-white border border-[#E5E7EB] rounded-[16px] hover:bg-[#F9FAFB] transition group"
            >
              <div className="w-12 h-12 rounded-[10px] bg-[#FF3B30] flex items-center justify-center text-white text-[20px] flex-shrink-0 group-hover:scale-110 transition">
                📦
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-[16px] font-extrabold text-[#1F2937]">
                  Send a Package
                </h3>
                <p className="text-[13px] text-[#6B7280]">
                  Ship items locally or abroad
                </p>
              </div>
              <span className="text-[20px] text-[#9CA3AF]">›</span>
            </button>

            {/* Offer a Trip */}
            <button
              onClick={handleOfferTrip}
              className="w-full flex items-center gap-4 px-4 py-4 bg-white border border-[#E5E7EB] rounded-[16px] hover:bg-[#F9FAFB] transition group"
            >
              <div className="w-12 h-12 rounded-[10px] bg-[#FF3B30] flex items-center justify-center text-white text-[20px] flex-shrink-0 group-hover:scale-110 transition">
                🚚
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-[16px] font-extrabold text-[#1F2937]">
                  Offer a Trip
                </h3>
                <p className="text-[13px] text-[#6B7280]">
                  Earn money by delivering items
                </p>
              </div>
              <span className="text-[20px] text-[#9CA3AF]">›</span>
            </button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-[#E5E7EB] h-20 px-5 flex items-center justify-between z-10">
        <button className="flex flex-col items-center gap-1 text-[#FF3B30] min-w-[56px]">
          <span className="text-[18px]">⌂</span>
          <span className="text-[10px] font-bold tracking-wide">HOME</span>
        </button>

        {/* Plus Button - Center */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="w-16 h-16 rounded-full bg-[#FF3B30] text-white text-[36px] shadow-[0_12px_24px_rgba(255,59,48,0.35)] flex items-center justify-center hover:scale-110 transition"
        >
          +
        </button>

        {/* My Offers Button */}
        <button
          onClick={() => router.push("/MyOffers/Client")}
          className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px] hover:text-[#6B7280] transition"
        >
          <span className="text-[18px]">📋</span>
          <span className="text-[10px] font-medium tracking-wide">MY OFFERS</span>
        </button>
      </nav>
    </main>
  );
}