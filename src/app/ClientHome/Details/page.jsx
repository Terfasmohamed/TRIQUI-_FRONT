"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ClientDetails() {
  const router = useRouter();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Données exemple - À remplacer par les données réelles
  const request = {
    id: 1,
    name: "Sami Mansour",
    cargo: "Furniture",
    weight: 150,
    volume: "4.2 M",
    from: "Alger",
    fromFull: "Alger, Centre Ville",
    to: "Oran",
    toFull: "Oran, El Bahia",
    date: "14:30 26 Dec 2026",
    phone: "+213 555 123 456",
    images: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=600&auto=format&fit=crop",
    ],
    description:
      "Need a large van for a sofa and two armchairs. Careful handling required. Elevator available.",
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === request.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? request.images.length - 1 : prev - 1
    );
  };

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6]">
      {/* Header */}
      <section className="bg-white px-4 pt-4 pb-4 border-b-2 border-[#3B82F6]">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="text-[#1F2937] text-[24px] leading-none"
          >
            ←
          </button>
          <h1 className="text-[#1F2937] text-[18px] font-extrabold leading-none">
            Request Details
          </h1>
          <div className="w-[24px]"></div>
        </div>
      </section>

      <section className="px-4 pt-6 pb-8">
        {/* Main Card */}
        <div className="bg-white rounded-[20px] p-6 shadow-sm">
          {/* Location Header */}
          <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
            <h2 className="text-[16px] font-extrabold text-[#1F2937] mb-2">
              {request.from}, Algérie → {request.to}, Algérie
            </h2>
            <p className="text-[14px] text-[#6B7280]">{request.cargo}</p>
          </div>

          {/* Images Carousel */}
          {request.images.length > 0 && (
            <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
              <div className="relative w-full rounded-[14px] overflow-hidden bg-[#F3F4F6] mb-3">
                <img
                  src={request.images[currentImageIndex]}
                  alt={`product ${currentImageIndex + 1}`}
                  className="w-full h-80 object-cover"
                />

                {/* Navigation Buttons */}
                {request.images.length > 1 && (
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

              {/* Image Indicators */}
              {request.images.length > 1 && (
                <div className="flex items-center justify-center gap-2">
                  {request.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition ${
                        index === currentImageIndex
                          ? "bg-[#FF3B30]"
                          : "bg-[#D1D5DB]"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Details List */}
          <div className="space-y-4">
            {/* Date */}
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                📅
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">Date</span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.date}
              </span>
            </div>

            {/* Weight */}
            <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                ⚖️
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">Weight</span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.weight}Kg
              </span>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                📦
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">
                Volume
              </span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.volume}
              </span>
            </div>

            {/* From */}
            <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                📍
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">From</span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.from}
              </span>
            </div>

            {/* To */}
            <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                🎯
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">To</span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.to}
              </span>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                📱
              </div>
              <span className="text-[14px] text-[#6B7280] min-w-24">Phone</span>
              <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                {request.phone}
              </span>
            </div>
          </div>

          {/* Description Section */}
          {request.description && (
            <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
              <h3 className="text-[13px] font-bold text-[#6B7280] uppercase tracking-wide mb-3">
                Description
              </h3>
              <p className="text-[13px] text-[#6B7280] leading-6">
                {request.description}
              </p>
            </div>
          )}

          {/* Back Button */}
          <div className="mt-8">
            <button
              onClick={() => router.back()}
              className="w-full h-12 rounded-[12px] border-2 border-[#E5E7EB] text-[#6B7280] text-[14px] font-semibold hover:bg-[#F9FAFB] transition"
            >
              Back
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}