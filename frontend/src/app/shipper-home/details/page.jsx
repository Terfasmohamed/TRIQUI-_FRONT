"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { postsAPI } from "@/lib/api";

export default function ShipperDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get("id");

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        setError("");
        setLoading(true);

        if (!id) {
          setError("Missing offer id in URL. Example: /shipper-home/details?id=1");
          return;
        }

        const post = await postsAPI.getShipperPostById(id);
        setOffer(post);
      } catch (e) {
        setError(e?.message || "Failed to load offer details.");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [id]);

  const images = useMemo(() => {
    if (!offer) return [];
    if (Array.isArray(offer.images)) return offer.images.filter(Boolean);
    if (offer.image) return [offer.image];
    return [];
  }, [offer]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const from = offer?.origin_wilaya || "";
  const to = offer?.destination || "";
  const vehicleType = offer?.type || "—";
  const phone = offer?.phone || "—";
  const availableWeight = offer?.weight ?? "—";
  const availableVolume = offer?.volume ?? "—";
  const passages = offer?.wilaya_passage || [];
  const createdAtText = offer?.created_at ? new Date(offer.created_at).toLocaleDateString() : "—";
  const deliveryDateText = (offer?.availability_date || offer?.delivery_date)
    ? new Date(offer.availability_date || offer.delivery_date).toLocaleString("fr-FR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "—";

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6]">
      <section className="bg-white px-4 pt-4 pb-4 border-b-2 border-[#3B82F6]">
        <div className="flex items-center justify-between">
          <button onClick={() => router.back()} className="text-[#1F2937] text-[24px] leading-none">
            ←
          </button>
          <h1 className="text-[#1F2937] text-[18px] font-extrabold leading-none">Offer Details</h1>
          <div className="w-[24px]" />
        </div>
      </section>

      <section className="px-4 pt-6 pb-8">
        {loading && (
          <div className="bg-white rounded-[20px] p-6 shadow-sm">
            <p className="text-[14px] text-[#6B7280]">Loading...</p>
          </div>
        )}

        {!loading && error && (
          <div className="bg-white rounded-[20px] p-6 shadow-sm">
            <p className="text-[14px] text-red-600">{error}</p>
            <div className="mt-4">
              <button
                onClick={() => router.back()}
                className="w-full h-12 rounded-[12px] border-2 border-[#E5E7EB] text-[#6B7280] text-[14px] font-semibold hover:bg-[#F9FAFB] transition"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {!loading && !error && offer && (
          <div className="bg-white rounded-[20px] p-6 shadow-sm">
            <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
              <h2 className="text-[16px] font-extrabold text-[#1F2937] mb-2">
                {from}, Algérie → {to}, Algérie
              </h2>
              <p className="text-[14px] text-[#6B7280]">{vehicleType}</p>
            </div>

            {images.length > 0 && (
              <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
                <div className="relative w-full rounded-[14px] overflow-hidden bg-[#F3F4F6] mb-3">
                  <img
                    src={images[currentImageIndex]}
                    alt={`vehicle ${currentImageIndex + 1}`}
                    className="w-full h-80 object-cover"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-[#1F2937] hover:bg-white transition"
                      >
                        ‹
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-[#1F2937] hover:bg-white transition"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>

                {images.length > 1 && (
                  <div className="flex items-center justify-center gap-2">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition ${
                          index === currentImageIndex ? "bg-[#FF3B30]" : "bg-[#D1D5DB]"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">📅</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">Date de Publication</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">{createdAtText}</span>
              </div>

              <div className="flex items-center gap-4 bg-red-50 p-2 rounded-lg border border-red-100">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">🚚</div>
                <span className="text-[14px] text-red-600 font-bold min-w-32">Date de Livraison</span>
                <span className="text-[14px] font-extrabold text-red-700 flex-1">{deliveryDateText}</span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">🚚</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">Vehicle Type</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">{vehicleType}</span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">⚖️</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">Available Weight</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {availableWeight}Kg
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">📦</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">Available Volume</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {availableVolume} m³
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">📍</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">From</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">{from}</span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">🎯</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">To</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">{to}</span>
              </div>

              {Array.isArray(passages) && passages.length > 0 && (
                <div className="flex items-start gap-4 pb-4 border-b border-[#E5E7EB]">
                  <div className="w-6 h-6 flex items-center justify-center text-[18px] mt-1">🛣️</div>
                  <div className="flex-1">
                    <span className="text-[14px] text-[#6B7280] block">Passing Through</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {passages.map((passage, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-[#F0F0F0] text-[12px] font-semibold text-[#2B3445] rounded-full"
                        >
                          {passage}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">📱</div>
                <span className="text-[14px] text-[#6B7280] min-w-32">Phone</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">{phone}</span>
              </div>
            </div>

            {offer.description && (
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <h3 className="text-[13px] font-bold text-[#6B7280] uppercase tracking-wide mb-3">
                  Description
                </h3>
                <p className="text-[13px] text-[#6B7280] leading-6">{offer.description}</p>
              </div>
            )}

            <div className="mt-8">
              <button
                onClick={() => router.back()}
                className="w-full h-12 rounded-[12px] border-2 border-[#E5E7EB] text-[#6B7280] text-[14px] font-semibold hover:bg-[#F9FAFB] transition"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}