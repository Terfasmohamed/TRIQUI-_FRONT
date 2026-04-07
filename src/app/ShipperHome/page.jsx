"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { postsAPI } from "@/lib/api";

const WILAYAS = [
  "Alger","Adrar","Aïn Defla","Aïn Témouchent","Annaba","Batna","Béchar","Blida",
  "Bordj Bou Arreridj","Bouira","Boumerdès","Chlef","Constantine","Djelfa","El Bayadh",
  "El Oued","El Tarf","Ghardaia","Guelma","Illizi","Jijel","Khenchela","Laghouat",
  "Mascara","Médéa","Mila","Mostaganem","M'Sila","Naâma","Oran","Ouargla",
  "Oum El Bouaghi","Saïda","Sidi Bel Abbès","Skikda","Souk Ahras","Tamanrasset",
  "Tébessa","Tiaret","Tindouf","Tipasa","Tissemsilt","Tizi Ouzou",
];

const TRUCK_TYPES = [
  { id: "small", label: "Small Van", icon: "🚐", capacity: "1-3 m³" },
  { id: "medium", label: "Medium Van", icon: "🚚", capacity: "4-8 m³" },
  { id: "large", label: "Large Van", icon: "🚛", capacity: "9-15 m³" },
];

const toKey = (s) => (s || "").trim().toLowerCase();
const displayWilaya = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");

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

  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      setLoadError("");
      try {
        const data = await postsAPI.listShipperPosts();
        if (!cancelled) setPosts(data || []);
      } catch (err) {
        if (!cancelled) setLoadError(err?.message || "Failed to load posts.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  const offers = useMemo(() => {
    return (posts || []).map((p) => {
      const user = p.users;
      const displayName = user
        ? user.account_type === "enterprise"
          ? user.company_name || `${user.first_name} ${user.last_name}`
          : `${user.first_name} ${user.last_name}`
        : "Shipper";

      return {
        id: p.id,
        truckType: p.type || "Van",
        typeId: toKey(p.type || ""),
        badge: "NEW",
        badgeColor: "bg-[#E8F0FF] text-[#5B86FF]",
        capacity: p.volume != null ? `${p.volume} m³` : "—",
        capacityKg: Number(p.weight || 0),
        capacityM3: p.volume != null ? Number(p.volume) : null, // null = no volume in DB
        from: displayWilaya(p.origin_wilaya),
        fromFull: displayWilaya(p.origin_wilaya),
        fromWilaya: toKey(p.origin_wilaya),
        to: displayWilaya(p.destination),
        toFull: displayWilaya(p.destination),
        toWilaya: toKey(p.destination),
        passages: p.wilaya_passage
          ? Array.isArray(p.wilaya_passage)
            ? p.wilaya_passage
            : [p.wilaya_passage]
          : [],
        shipper: displayName,
        image:
          user?.profile_picture_url ||
          "https://images.unsplash.com/photo-1520975958225-0b7bdfb5a5b1?q=80&w=300&auto=format&fit=crop",
        note: p.description || "",
        publishTime: p.created_at ? "Recently" : "—",
        shipper_note: "SHIPPER'S NOTE",
      };
    });
  }, [posts]);

  const filteredOffers = offers.filter((offer) => {
    const matchesSearch =
      offer.shipper.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.truckType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.fromFull.toLowerCase().includes(searchQuery.toLowerCase()) ||
      offer.toFull.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesWilayaFrom =
      !filters.wilayaFrom || offer.fromWilaya === toKey(filters.wilayaFrom);
    const matchesWilayaTo =
      !filters.wilayaTo || offer.toWilaya === toKey(filters.wilayaTo);
    const matchesTruckType =
      !filters.truckType || offer.typeId === filters.truckType;
    const matchesCapacityKg =
      offer.capacityKg >= filters.minCapacityKg &&
      offer.capacityKg <= filters.maxCapacityKg;

    // If volume is null in the DB, skip the m³ filter instead of failing it
    const matchesCapacityM3 =
      offer.capacityM3 === null ||
      (offer.capacityM3 >= filters.minCapacityM3 &&
        offer.capacityM3 <= filters.maxCapacityM3);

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
      <section className="bg-[#FF3B30] rounded-b-[36px] px-4 pt-3 pb-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/85 text-[13px] mb-1">Welcome back,</p>
            <h1 className="text-white text-[34px] font-extrabold leading-none">Ahmed Benali</h1>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <button className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-white text-[18px]">☾</button>
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop"
              alt="profile"
              className="w-11 h-11 rounded-full object-cover border-2 border-white/30"
            />
          </div>
        </div>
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
          <button onClick={() => setShowFilters(!showFilters)} className="text-[#FF3B30] text-[18px] hover:scale-110 transition">⇅</button>
        </div>
      </section>

      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] font-extrabold text-[#1F2937]">Advanced Filters</h2>
              <button onClick={() => setShowFilters(false)} className="text-[24px] text-[#9CA3AF]">✕</button>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">Departure Wilaya</label>
              <select value={filters.wilayaFrom} onChange={(e) => setFilters({ ...filters, wilayaFrom: e.target.value })} className="w-full px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px] text-[#2B3445]">
                <option value="">All Wilayas</option>
                {WILAYAS.map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">Destination Wilaya</label>
              <select value={filters.wilayaTo} onChange={(e) => setFilters({ ...filters, wilayaTo: e.target.value })} className="w-full px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px] text-[#2B3445]">
                <option value="">All Wilayas</option>
                {WILAYAS.map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-3 uppercase tracking-wide">Truck Type</label>
              <div className="space-y-2">
                {TRUCK_TYPES.map((truck) => (
                  <button key={truck.id} onClick={() => setFilters({ ...filters, truckType: filters.truckType === truck.id ? "" : truck.id })}
                    className={`w-full px-4 py-3 rounded-[12px] text-left transition flex items-center gap-3 ${filters.truckType === truck.id ? "bg-[#FF3B30] text-white" : "bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]"}`}>
                    <span className="text-[18px]">{truck.icon}</span>
                    <div>
                      <div className="text-[14px] font-semibold">{truck.label}</div>
                      <div className="text-[11px] opacity-80">{truck.capacity}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Capacity (kg): {filters.minCapacityKg}kg - {filters.maxCapacityKg}kg
              </label>
              <div className="flex gap-3">
                <input type="number" placeholder="Min" value={filters.minCapacityKg} onChange={(e) => setFilters({ ...filters, minCapacityKg: parseInt(e.target.value) || 0 })} className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]" />
                <input type="number" placeholder="Max" value={filters.maxCapacityKg} onChange={(e) => setFilters({ ...filters, maxCapacityKg: parseInt(e.target.value) || 5000 })} className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-2 uppercase tracking-wide">
                Capacity (m³): {filters.minCapacityM3}m³ - {filters.maxCapacityM3}m³
              </label>
              <div className="flex gap-3">
                <input type="number" placeholder="Min" step="0.5" value={filters.minCapacityM3} onChange={(e) => setFilters({ ...filters, minCapacityM3: parseFloat(e.target.value) || 0 })} className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]" />
                <input type="number" placeholder="Max" step="0.5" value={filters.maxCapacityM3} onChange={(e) => setFilters({ ...filters, maxCapacityM3: parseFloat(e.target.value) || 20 })} className="flex-1 px-4 py-3 rounded-[12px] border border-[#E5E7EB] text-[14px]" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-[13px] font-bold text-[#6B7280] mb-3 uppercase tracking-wide">Passing Through Wilayas</label>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                {WILAYAS.map((wilaya) => (
                  <button key={wilaya} onClick={() => toggleWilayaPassage(wilaya)}
                    className={`px-3 py-2 rounded-[10px] text-[12px] font-semibold transition ${filters.wilayasPassage.includes(wilaya) ? "bg-[#FF3B30] text-white" : "bg-[#E5E7EB] text-[#6B7280] hover:bg-[#D1D5DB]"}`}>
                    {wilaya}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-6 border-t border-[#E5E7EB]">
              <button onClick={resetFilters} className="flex-1 h-12 rounded-[14px] bg-[#E5E7EB] text-[#6B7280] text-[14px] font-bold">Reset</button>
              <button onClick={() => setShowFilters(false)} className="flex-1 h-12 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold">Apply</button>
            </div>
          </div>
        </div>
      )}

      <section className="px-4 pt-4">
        <div className="bg-[#E9EAEC] rounded-[16px] p-1 flex items-center">
          <button onClick={() => router.push("/ClientHome")} className="flex-1 h-11 rounded-[12px] text-[#6B7280] font-medium text-[14px] hover:bg-[#F5F5F5] transition">Client Requests</button>
          <button className="flex-1 h-11 rounded-[12px] bg-[#F5F5F5] text-[#FF3B30] font-semibold text-[14px] shadow-sm">Active Shippers</button>
        </div>

        <h2 className="mt-5 text-[17px] font-extrabold text-[#1F2937]">
          Nearby Offers {!isLoading && filteredOffers.length > 0 && `(${filteredOffers.length})`}
        </h2>

        {isLoading ? (
          <div className="py-10 text-center text-[#9CA3AF]">Loading offers...</div>
        ) : loadError ? (
          <div className="py-10 text-center"><p className="text-red-500 font-semibold">{loadError}</p></div>
        ) : (
          <div className="mt-4 space-y-4">
            {filteredOffers.length > 0 ? (
              filteredOffers.map((offer) => (
                <article key={offer.id} className="bg-white rounded-[22px] px-4 py-4 shadow-sm">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="text-[18px]">{offer.truckType === "Motorcycle" ? "🏍️" : "🚚"}</span>
                          <h3 className="text-[16px] font-extrabold text-[#2B3445]">{offer.truckType}</h3>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${offer.badgeColor}`}>{offer.badge}</span>
                      </div>
                      <p className="text-[11px] text-[#9CA3AF] mt-1">Shipper: {offer.shipper}</p>
                      <p className="text-[11px] text-[#9CA3AF] mt-0.5">Available: {offer.capacity}</p>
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

                  {offer.note ? (
                    <div className="mt-4 rounded-[14px] bg-[#F7F8FB] px-4 py-3">
                      <p className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wide">{offer.shipper_note}</p>
                      <p className="text-[12px] italic text-[#6B7280] mt-2 leading-5">{offer.note}</p>
                    </div>
                  ) : null}

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div className="text-[11px] text-[#9CA3AF] font-medium">⏱ {offer.publishTime}</div>
                    <button onClick={() => router.push(`/ShipperHome/Details?id=${offer.id}`)} className="h-11 px-6 rounded-[14px] bg-[#FF3B30] text-white text-[14px] font-bold shadow-sm hover:bg-[#E63A2F] transition">Details</button>
                  </div>
                </article>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-[#9CA3AF] text-[16px]">No offers match your filters</p>
              </div>
            )}
          </div>
        )}
      </section>

      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="w-full bg-white rounded-t-[28px] p-6 max-w-md mx-auto">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[24px] font-extrabold text-[#1F2937]">Create New</h2>
              <button onClick={() => setShowCreateModal(false)} className="text-[24px] text-[#9CA3AF] hover:text-[#6B7280]">✕</button>
            </div>
            <p className="text-[14px] text-[#9CA3AF] mb-6">What would you like to do today?</p>
            <button onClick={handleSendPackage} className="w-full flex items-center gap-4 px-4 py-4 mb-3 bg-white border border-[#E5E7EB] rounded-[16px] hover:bg-[#F9FAFB] transition group">
              <div className="w-12 h-12 rounded-[10px] bg-[#FF3B30] flex items-center justify-center text-white text-[20px] flex-shrink-0 group-hover:scale-110 transition">📦</div>
              <div className="flex-1 text-left">
                <h3 className="text-[16px] font-extrabold text-[#1F2937]">Send a Package</h3>
                <p className="text-[13px] text-[#6B7280]">Ship items locally or abroad</p>
              </div>
              <span className="text-[20px] text-[#9CA3AF]">›</span>
            </button>
            <button onClick={handleOfferTrip} className="w-full flex items-center gap-4 px-4 py-4 bg-white border border-[#E5E7EB] rounded-[16px] hover:bg-[#F9FAFB] transition group">
              <div className="w-12 h-12 rounded-[10px] bg-[#FF3B30] flex items-center justify-center text-white text-[20px] flex-shrink-0 group-hover:scale-110 transition">🚚</div>
              <div className="flex-1 text-left">
                <h3 className="text-[16px] font-extrabold text-[#1F2937]">Offer a Trip</h3>
                <p className="text-[13px] text-[#6B7280]">Earn money by delivering items</p>
              </div>
              <span className="text-[20px] text-[#9CA3AF]">›</span>
            </button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-[#E5E7EB] h-20 px-5 flex items-center justify-between z-10">
        <button className="flex flex-col items-center gap-1 text-[#FF3B30] min-w-[56px]">
          <span className="text-[18px]">⌂</span>
          <span className="text-[10px] font-bold tracking-wide">HOME</span>
        </button>
        <button onClick={() => setShowCreateModal(true)} className="w-16 h-16 rounded-full bg-[#FF3B30] text-white text-[36px] shadow-[0_12px_24px_rgba(255,59,48,0.35)] flex items-center justify-center hover:scale-110 transition">+</button>
        <button onClick={() => router.push("/MyOffers/Shipper")} className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px] hover:text-[#6B7280] transition">
          <span className="text-[18px]">📋</span>
          <span className="text-[10px] font-medium tracking-wide">MY OFFERS</span>
        </button>
      </nav>
    </main>
  );
}