"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { authAPI } from "@/lib/api";

const WILAYAS = [
  "Alger",
  "Adrar",
  "Aïn Defla",
  "Aïn Témouchent",
  "Annaba",
  "Batna",
  "Béchar",
  "Blida",
  "Bordj Bou Arreridj",
  "Bouira",
  "Boumerdès",
  "Chlef",
  "Constantine",
  "Djelfa",
  "El Bayadh",
  "El Oued",
  "El Tarf",
  "Ghardaia",
  "Guelma",
  "Illizi",
  "Jijel",
  "Khenchela",
  "Laghouat",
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
  "Skikda",
  "Souk Ahras",
  "Tamanrasset",
  "Tébessa",
  "Tiaret",
  "Tindouf",
  "Tipasa",
  "Tissemsilt",
  "Tizi Ouzou",
];

const TRUCK_TYPES = [
  { id: "small", label: "Small Van", icon: "🚐", capacity: "1-3 m³" },
  { id: "medium", label: "Medium Van", icon: "🚚", capacity: "4-8 m³" },
  { id: "large", label: "Large Van", icon: "🚛", capacity: "9-15 m³" },
];

export default function ShipperHome() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [filters, setFilters] = useState({
    wilayaFrom: "",
    wilayaTo: "",
    truckType: "",
    minCapacityKg: 0,
    maxCapacityKg: 5000,
    minCapacityM3: 0,
    maxCapacityM3: 20,
    wilayasPassage: [],
    publishTime: "",
  });

  // Logged-in user (header)
  const [me, setMe] = useState(null);

  useEffect(() => {
    const token = authAPI.getToken();
    const user = authAPI.getUser();

    if (!token || !user) {
      router.replace("/login");
      return;
    }

    setMe(user);
  }, [router]);

  const myDisplayName = useMemo(() => {
    if (!me) return "";
    return me.firstName || "User";
  }, [me]);

  const myProfilePicture = useMemo(() => {
    return (
      me?.profilePictureUrl ||
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop"
    );
  }, [me]);

  const offers = [
    {
      id: 1,
      truckType: "Large Van",
      typeId: "large",
      badge: "VERIFIED",
      badgeColor: "bg-[#DDF8E4] text-[#34A853]",
      capacity: "4.2 m³",
      capacityKg: 800,
      from: "Alger",
      fromFull: "Alger, Centre Ville",
      to: "Oran",
      toFull: "Oran, El Bahia",
      passages: ["Béchar", "Tiaret"],
      shipper: "Ahmed Benali",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop",
      note: "Going to Oran Tuesday. I have blankets and straps for fragile items. Can pick up along the highway.",
      publishTime: "Today • 16:30",
      shipper_note: "SHIPPER'S NOTE",
    },
    {
      id: 2,
      truckType: "Motorcycle",
      typeId: "small",
      badge: "QUICK",
      badgeColor: "bg-[#FFE8E0] text-[#FF6B35]",
      capacity: "0.5 m³",
      capacityKg: 50,
      from: "Cheraga",
      fromFull: "Cheraga, Alger",
      to: "Boumerdès",
      toFull: "Boumerdès",
      passages: [],
      shipper: "Karim Belkaid",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      note: "Only small envelopes or boxes. I can weave through traffic for urgent documents.",
      publishTime: "Today • 14:15",
      shipper_note: "SHIPPER'S NOTE",
    },
    {
      id: 3,
      truckType: "Medium Van",
      typeId: "medium",
      badge: "REGULAR",
      badgeColor: "bg-[#E8F0FF] text-[#5B86FF]",
      capacity: "6 m³",
      capacityKg: 1200,
      from: "Constantine",
      fromFull: "Constantine, Centre",
      to: "Annaba",
      toFull: "Annaba, Port",
      passages: ["Skikda"],
      shipper: "Fatima Romdan",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop",
      note: "Traveling to Annaba next week. Have climate control. Good for electronics.",
      publishTime: "Yesterday • 09:45",
      shipper_note: "SHIPPER'S NOTE",
    },
  ];

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      offer.shipper.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.truckType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.fromFull.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.toFull.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesWilayaFrom =
      !filters.wilayaFrom || offer.from === filters.wilayaFrom;
    const matchesWilayaTo = !filters.wilayaTo || offer.to === filters.wilayaTo;
    const matchesTruckType =
      !filters.truckType || offer.typeId === filters.truckType;
    const matchesCapacityKg =
      offer.capacityKg >= filters.minCapacityKg &&
      offer.capacityKg <= filters.maxCapacityKg;
    const matchesCapacityM3 =
      parseFloat(offer.capacity) >= filters.minCapacityM3 &&
      parseFloat(offer.capacity) <= filters.maxCapacityM3;

    const matchesPassages =
      filters.wilayasPassage.length === 0 ||
      filters.wilayasPassage.some((wilaya) => offer.passages.includes(wilaya));

    return (
      matchesSearch &&
      matchesWilayaFrom &&
      matchesWilayaTo &&
      matchesTruckType &&
      matchesCapacityKg &&
      matchesCapacityM3 &&
      matchesPassages
    );
  });

  const resetFilters = () => {
    setFilters({
      wilayaFrom: "",
      wilayaTo: "",
      truckType: "",
      minCapacityKg: 0,
      maxCapacityKg: 5000,
      minCapacityM3: 0,
      maxCapacityM3: 20,
      wilayasPassage: [],
      publishTime: "",
    });
    setSearchQuery("");
  };

  const toggleWilayaPassage = (wilaya) => {
    setFilters((prev) => ({
      ...prev,
      wilayasPassage: prev.wilayasPassage.includes(wilaya)
        ? prev.wilayasPassage.filter((w) => w !== wilaya)
        : [...prev.wilayasPassage, wilaya],
    }));
  };

  const handleSendPackage = () => {
    setShowCreateModal(false);
    router.push("/CreateOfferClient");
  };

  const handleOfferTrip = () => {
    setShowCreateModal(false);
    router.push("/CreateOfferShipper");
  };

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6] pb-24">
      {/* Header */}
      <section className="bg-[#FF3B30] rounded-b-[36px] px-4 pt-3 pb-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/85 text-[13px] mb-1">Welcome back,</p>
            <h1 className="text-white text-[34px] font-extrabold leading-none">
              {myDisplayName}
            </h1>
          </div>

          <div className="flex items-center gap-2 mt-1">
            <button className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-white text-[18px]">
              ☾
            </button>

            <button
              type="button"
              onClick={() => router.push("/Profile")}
              className="rounded-full"
              aria-label="Open profile"
              title="Profile"
            >
              <img
                src={myProfilePicture}
                alt="profile"
                className="w-11 h-11 rounded-full object-cover border-2 border-white/30"
              />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-6 bg-white rounded-[18px] h-14 px-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 text-[#9CA3AF] min-w-0 flex-1">
            <span className="text-[18px]">🔍</span>
            <input
              type="text"
              placeholder="Where to? / Find a delivery"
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
          <div className="w-full bg-white rounded-t-[28px] p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-extrabold text-[#1F2937]">
                Advanced Filters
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
                Departure Wilaya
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
                Destination Wilaya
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

            {/* Truck Type */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-3 uppercase tracking-wide">
                Truck Type
              </label>
              <div className="space-y-2">
                {TRUCK_TYPES.map((truck) => (
                  <button
                    key={truck.id}
                    onClick={() =>
                      setFilters({
                        ...filters,
                        truckType: filters.truckType === truck.id ? "" : truck.id,
                      })
                    }
                    className={`w-full px-4 py-3 rounded-[12px] text-left transition flex items-center gap-3 ${
                      filters.truckType === truck.id
                        ? "bg-[#FF3B30] text-white"
                        : "bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]"
                    }`}
                  >
                    <span className="text-[18px]">{truck.icon}</span>
                    <div>
                      <div className="text-[14px] font-semibold">{truck.label}</div>
                      <div className="text-[11px] opacity-80">{truck.capacity}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Capacity KG */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Capacity (kg): {filters.minCapacityKg}kg - {filters.maxCapacityKg}kg
              </label>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minCapacityKg}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minCapacityKg: parseInt(e.target.value) || 0,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxCapacityKg}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxCapacityKg: parseInt(e.target.value) || 5000,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
              </div>
            </div>

            {/* Capacity M3 */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Capacity (m³): {filters.minCapacityM3}m³ - {filters.maxCapacityM3}m³
              </label>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  step="0.5"
                  value={filters.minCapacityM3}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      minCapacityM3: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
                <input
                  type="number"
                  placeholder="Max"
                  step="0.5"
                  value={filters.maxCapacityM3}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      maxCapacityM3: parseFloat(e.target.value) || 20,
                    })
                  }
                  className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]"
                />
              </div>
            </div>

            {/* Wilayas Passage */}
            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-3 uppercase tracking-wide">
                Passing Through Wilayas
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                {WILAYAS.map((wilaya) => (
                  <button
                    key={wilaya}
                    onClick={() => toggleWilayaPassage(wilaya)}
                    className={`px-3 py-2 rounded-[10px] text-[12px] font-semibold transition ${
                      filters.wilayasPassage.includes(wilaya)
                        ? "bg-[#FF3B30] text-white"
                        : "bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]"
                    }`}
                  >
                    {wilaya}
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

      {/* Tabs */}
      <section className="px-4 pt-4">
        <div className="bg-[#E9EAEC] rounded-[16px] p-1 flex items-center">
          <button
            onClick={() => router.push("/ClientHome")}
            className="flex-1 h-11 rounded-[12px] text-[#6B7280] font-medium text-[14px] hover:bg-[#F5F5F5] transition"
          >
            Client Requests
          </button>
          <button className="flex-1 h-11 rounded-[12px] bg-[#F5F5F5] text-[#FF3B30] font-semibold text-[14px] shadow-sm">
            Active Shippers
          </button>
        </div>

        <h2 className="mt-5 text-[17px] font-extrabold text-[#1F2937]">
          Nearby Offers {filteredOffers.length > 0 && `(${filteredOffers.length})`}
        </h2>

        {/* Offers List */}
        <div className="mt-4 space-y-4">
          {filteredOffers.length > 0 ? (
            filteredOffers.map((offer) => (
              <article
                key={offer.id}
                className="bg-white rounded-[22px] px-4 py-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="text-[18px]">
                          {offer.truckType === "Motorcycle" ? "🏍️" : "🚚"}
                        </span>
                        <h3 className="text-[16px] font-extrabold text-[#2B3445]">
                          {offer.truckType}
                        </h3>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${offer.badgeColor}`}
                      >
                        {offer.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#9CA3AF] mt-1">
                      Available: {offer.capacity}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                    <span className="w-2 h-2 rounded-full bg-[#FF3B30] shrink-0"></span>
                    <span>{offer.fromFull}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                    <span className="w-2 h-2 rounded-full border-2 border-[#FF3B30] shrink-0"></span>
                    <span>{offer.toFull}</span>
                  </div>

                  {offer.passages.length > 0 && (
                    <div className="flex items-start gap-3 text-[13px] text-[#6B7280]">
                      <span className="mt-1">📍</span>
                      <span>Passing through: {offer.passages.join(", ")}</span>
                    </div>
                  )}
                </div>

                {offer.note && (
                  <div className="mt-4 rounded-[14px] bg-[#F7F8FB] px-4 py-3">
                    <p className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wide">
                      {offer.shipper_note}
                    </p>
                    <p className="text-[12px] italic text-[#6B7280] mt-2 leading-5">
                      {offer.note}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-[#9CA3AF] font-medium">
                    ⏱ {offer.publishTime}
                  </div>

                  <button
                    onClick={() => router.push(`/ShipperHome/Details`)}
                    className="h-11 px-6 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold shadow-sm hover:bg-[#E63A2F] transition"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-[#9CA3AF] text-[16px]">
                No offers match your filters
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
              onClick={() => {
                setShowCreateModal(false);
                router.push("/CreateOfferClient");
              }}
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
              onClick={() => {
                setShowCreateModal(false);
                router.push("/CreateOfferShipper");
              }}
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
          onClick={() => router.push("/MyOffers/Shipper")}
          className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px] hover:text-[#6B7280] transition"
        >
          <span className="text-[18px]">📋</span>
          <span className="text-[10px] font-medium tracking-wide">MY OFFERS</span>
        </button>
      </nav>
    </main>
  );
}