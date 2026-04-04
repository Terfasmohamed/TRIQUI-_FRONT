"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MyOffersShipper() {
  const router = useRouter();

  const [myShipperOffers, setMyShipperOffers] = useState([
    {
      id: 1,
      truckType: "Large Van",
      typeId: "large",
      badge: "VERIFIED",
      badgeColor: "bg-[#DDF8E4] text-[#34A853]",
      capacity: "4.2 m³",
      capacityKg: 800,
      fromFull: "Alger, Centre Ville",
      toFull: "Oran, El Bahia",
      passages: ["Béchar", "Tiaret"],
      note:
        "Going to Oran Tuesday. I have blankets and straps for fragile items. Can pick up along the highway.",
      publishTime: "Today • 16:30",
    },
    {
      id: 2,
      truckType: "Motorcycle",
      typeId: "small",
      badge: "QUICK",
      badgeColor: "bg-[#FFE8E0] text-[#FF6B35]",
      capacity: "0.5 m³",
      capacityKg: 50,
      fromFull: "Cheraga, Alger",
      toFull: "Boumerdès",
      passages: [],
      note: "Only small envelopes or boxes. I can weave through traffic for urgent documents.",
      publishTime: "Today • 14:15",
    },
  ]);

  const handleDelete = (id) => {
    setMyShipperOffers((prev) => prev.filter((o) => o.id !== id));
  };

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6] pb-24">
      {/* Header */}
      <section className="bg-white px-4 pt-4 pb-4 border-b-2 border-[#FF3B30]">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push("/ShipperHome")}
            className="text-[#1F2937] text-[24px] leading-none"
          >
            ←
          </button>
          <h1 className="text-[#1F2937] text-[18px] font-extrabold leading-none">
            My Offers
          </h1>
          <div className="w-[24px]" />
        </div>

        {/* Tabs */}
        <div className="mt-4 bg-[#E9EAEC] rounded-[16px] p-1 flex items-center">
          <button
            onClick={() => router.push("/MyOffers/Client")}
            className="flex-1 h-11 rounded-[12px] text-[#6B7280] font-medium text-[14px] hover:bg-[#F5F5F5] transition"
          >
            Client
          </button>
          <button className="flex-1 h-11 rounded-[12px] bg-[#F5F5F5] text-[#FF3B30] font-semibold text-[14px] shadow-sm">
            Shipper
          </button>
        </div>
      </section>

      <section className="px-4 pt-5">
        <h2 className="text-[17px] font-extrabold text-[#1F2937]">
          Posted Trips ({myShipperOffers.length})
        </h2>

        <div className="mt-4 space-y-4">
          {myShipperOffers.length > 0 ? (
            myShipperOffers.map((offer) => (
              <article
                key={offer.id}
                className="bg-white rounded-[22px] p-5 shadow-sm"
              >
                {/* Title row */}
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

                    <p className="text-[12px] text-[#9CA3AF] mt-1">
                      Capacity: {offer.capacity} • {offer.capacityKg}kg
                    </p>
                  </div>
                </div>

                {/* Route */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                    <span className="w-2 h-2 rounded-full bg-[#FF3B30] shrink-0" />
                    <span className="truncate">{offer.fromFull}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[14px] font-semibold text-[#4B5563]">
                    <span className="w-2 h-2 rounded-full border-2 border-[#FF3B30] shrink-0" />
                    <span className="truncate">{offer.toFull}</span>
                  </div>

                  {offer.passages?.length > 0 && (
                    <div className="flex items-start gap-3 text-[13px] text-[#6B7280]">
                      <span className="mt-0.5">📍</span>
                      <span className="leading-5">
                        Passing through: {offer.passages.join(", ")}
                      </span>
                    </div>
                  )}
                </div>

                {/* Note */}
                {offer.note ? (
                  <div className="mt-4 rounded-[14px] bg-[#F7F8FB] px-4 py-3">
                    <p className="text-[10px] font-bold text-[#B0B7C3] uppercase tracking-wide">
                      NOTE
                    </p>
                    <p className="text-[12px] italic text-[#6B7280] mt-2 leading-5">
                      {offer.note}
                    </p>
                  </div>
                ) : null}

                {/* Footer row like sample */}
                <div className="mt-5 pt-4 border-t border-[#EEF0F4] flex items-center justify-between">
                  <button
                    onClick={() => router.push("/ShipperHome/Details")}
                    className="text-[#FF3B30] text-[16px] font-extrabold hover:opacity-80 transition"
                  >
                    View Details
                  </button>

                  <button
                    onClick={() => handleDelete(offer.id)}
                    className="h-11 px-6 rounded-[14px] border border-[#FF3B30] text-[#FF3B30] text-[14px] font-bold hover:bg-[#FFF1F0] transition"
                    aria-label={`Delete offer ${offer.id}`}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-[#9CA3AF] text-[16px]">
                You don’t have any shipper offers.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-[#E5E7EB] h-20 px-5 flex items-center justify-between z-10">
        <button
          onClick={() => router.push("/ShipperHome")}
          className="flex flex-col items-center gap-1 text-[#94A3B8] min-w-[56px] hover:text-[#6B7280] transition"
        >
          <span className="text-[18px]">⌂</span>
          <span className="text-[10px] font-medium tracking-wide">HOME</span>
        </button>

        <button
          onClick={() => router.push("/CreateOfferShipper")}
          className="w-16 h-16 rounded-full bg-[#FF3B30] text-white text-[32px] shadow-[0_12px_24px_rgba(255,59,48,0.35)] flex items-center justify-center hover:scale-110 transition"
        >
          +
        </button>

        <button className="flex flex-col items-center gap-1 text-[#FF3B30] min-w-[56px]">
          <span className="text-[18px]">📋</span>
          <span className="text-[10px] font-bold tracking-wide">MY OFFERS</span>
        </button>
      </nav>
    </main>
  );
}