"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";

export default function CreateOfferShipper() {
  const inputId = useId();

  const [vehicleType, setVehicleType] = useState("leger");
  const [spaceKg, setSpaceKg] = useState(50);

  const [photos, setPhotos] = useState([
    {
      id: "sample",
      url: "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?q=80&w=600&auto=format&fit=crop",
      file: null,
    },
  ]);

  const vehicleOptions = useMemo(
    () => [
      { key: "leger", label: "Léger", icon: "🚗" },
      { key: "camion", label: "Camion", icon: "🚚" },
      { key: "fourgon", label: "Fourgon", icon: "🚐" },
    ],
    []
  );

  function onAddPhotos(files) {
    if (!files || files.length === 0) return;

    const newItems = Array.from(files).map((file) => ({
      id: (crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`),
      url: URL.createObjectURL(file),
      file,
    }));

    setPhotos((prev) => [...prev, ...newItems]);
  }

  function removePhoto(id) {
    setPhotos((prev) => {
      const toRemove = prev.find((p) => p.id === id);
      if (toRemove?.file) URL.revokeObjectURL(toRemove.url);
      return prev.filter((p) => p.id !== id);
    });
  }

  return (
    <main className="min-h-screen w-full bg-white">
      {/* Header */}
      <header className="px-4 pt-4 pb-4 border-b border-[#E5E7EB] bg-white">
        <div className="flex items-center gap-3">
          <Link
            href="/client-home"
            className="text-[#111827] text-[22px] leading-none"
            aria-label="Retour"
          >
            ←
          </Link>

          <h1 className="flex-1 text-center text-[17px] font-extrabold text-[#111827] pr-6">
            Créer une offre
          </h1>
        </div>
      </header>

      <section className="px-4 py-6 space-y-5">
        {/* Point de départ */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
            Point de départ
          </label>

          <div className="h-12 rounded-[12px] border border-[#E5E7EB] bg-white flex items-center overflow-hidden">
            <input
              className="flex-1 h-full px-4 text-[14px] outline-none placeholder:text-[#9CA3AF]"
              placeholder="D’où partez-vous ?"
            />
            <div className="h-full w-12 grid place-items-center border-l border-[#E5E7EB] text-[#FF3B30]">
              <span className="text-[18px]">📍</span>
            </div>
          </div>
        </div>

        {/* Destination */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
            Destination
          </label>

          <div className="h-12 rounded-[12px] border border-[#E5E7EB] bg-white flex items-center overflow-hidden">
            <input
              className="flex-1 h-full px-4 text-[14px] outline-none placeholder:text-[#9CA3AF]"
              placeholder="Où allez-vous ?"
            />
            <div className="h-full w-12 grid place-items-center border-l border-[#E5E7EB] text-[#FF3B30]">
              <span className="text-[18px]">🚩</span>
            </div>
          </div>
        </div>

        {/* Date + Heure */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
              Date
            </label>
            <div className="h-12 rounded-[12px] border border-[#E5E7EB] bg-white flex items-center overflow-hidden">
              <div className="h-full w-12 grid place-items-center text-[#FF3B30]">
                <span className="text-[18px]">📅</span>
              </div>
              <input
                type="date"
                className="flex-1 h-full pr-4 text-[14px] outline-none placeholder:text-[#9CA3AF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
              Heure
            </label>
            <div className="h-12 rounded-[12px] border border-[#E5E7EB] bg-white flex items-center overflow-hidden">
              <div className="h-full w-12 grid place-items-center text-[#FF3B30]">
                <span className="text-[18px]">🕒</span>
              </div>
              <input
                type="time"
                className="flex-1 h-full pr-4 text-[14px] outline-none placeholder:text-[#9CA3AF]"
              />
            </div>
          </div>
        </div>

        {/* Wilayas de passage */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
            Wilayas de passage
          </label>

          <button
            type="button"
            className="w-full rounded-[14px] border-2 border-dashed border-[#D1D5DB] bg-white px-4 py-4 flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-full bg-[#FFE8E6] grid place-items-center text-[#FF3B30]">
              <span className="text-[22px] leading-none">＋</span>
            </div>

            <div className="text-left">
              <div className="text-[14px] font-extrabold text-[#111827]">
                Ajouter des points de passage
              </div>
              <div className="text-[12px] text-[#9CA3AF]">
                Optimisez votre trajet avec des arrêts
              </div>
            </div>
          </button>
        </div>

        {/* Type de véhicule (functional) */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-3">
            Type de véhicule
          </label>

          <div className="grid grid-cols-3 gap-3">
            {vehicleOptions.map((opt) => {
              const selected = vehicleType === opt.key;

              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setVehicleType(opt.key)}
                  aria-pressed={selected}
                  className={[
                    "h-[86px] rounded-[14px] border flex flex-col items-center justify-center transition",
                    selected
                      ? "border-2 border-[#FF3B30] bg-[#FFF1F0]"
                      : "border-[#E5E7EB] bg-white text-[#6B7280] hover:bg-[#F9FAFB]",
                  ].join(" ")}
                >
                  <div className={["text-[22px]", selected ? "text-[#FF3B30]" : ""].join(" ")}>
                    {opt.icon}
                  </div>
                  <div className="mt-1 text-[12px] font-extrabold text-[#111827]">
                    {opt.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Espace disponible (functional slider 0-10000) */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-[13px] font-extrabold text-[#111827]">
              Espace disponible (Kg)
            </label>
            <span className="text-[14px] font-extrabold text-[#FF3B30]">
              {Number(spaceKg).toLocaleString()} kg
            </span>
          </div>

          <input
            type="range"
            min={0}
            max={10000}
            step={10}
            value={spaceKg}
            onChange={(e) => setSpaceKg(Number(e.target.value))}
            className="w-full accent-[#FF3B30]"
            aria-label="Espace disponible en kilogrammes"
          />
        </div>

        {/* Numéro de téléphone */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
            Numéro de téléphone
          </label>

          <div className="h-12 rounded-[12px] border border-[#E5E7EB] bg-white flex items-center overflow-hidden">
            <div className="h-full px-3 flex items-center text-[13px] font-bold text-[#374151] border-r border-[#E5E7EB]">
              +213
            </div>

            <input
              className="flex-1 h-full px-3 text-[14px] outline-none placeholder:text-[#9CA3AF]"
              placeholder="05 55 55 55 55"
              inputMode="tel"
            />

            <div className="h-full w-12 grid place-items-center border-l border-[#E5E7EB] text-[#FF3B30]">
              <span className="text-[18px]">📞</span>
            </div>
          </div>
        </div>

        {/* Note / description */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-2">
            Note ou description
          </label>
          <textarea
            className="w-full h-28 rounded-[12px] border border-[#E5E7EB] bg-white px-4 py-3 text-[14px] outline-none placeholder:text-[#9CA3AF] resize-none"
            placeholder="Détails supplémentaires..."
          />
        </div>

        {/* Photos (dynamic + remove works) */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#111827] mb-3">
            Photos du véhicule / espace
          </label>

          <div className="flex items-start gap-3 flex-wrap">
            <input
              id={inputId}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => onAddPhotos(e.target.files)}
            />

            <label
              htmlFor={inputId}
              className="cursor-pointer w-[92px] h-[92px] rounded-[16px] border-2 border-dashed border-[#D1D5DB] bg-white grid place-items-center text-[#9CA3AF]"
              aria-label="Ajouter une photo"
              title="Ajouter une photo"
            >
              <span className="text-[22px]">📷</span>
            </label>

            {photos.map((p) => (
              <div key={p.id} className="relative">
                <img
                  src={p.url}
                  alt="vehicule"
                  className="w-[92px] h-[92px] rounded-[16px] object-cover"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(p.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-[#E5E7EB] text-[#FF3B30] text-[14px] grid place-items-center"
                  aria-label="Supprimer"
                  title="Supprimer"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2 pb-6">
          <Link
            href="CreateOfferShipper/Confirmation"
            className="w-full h-14 rounded-[16px] bg-[#FF0000] text-white text-[15px] font-extrabold shadow-[0_12px_24px_rgba(255,0,0,0.22)] flex items-center justify-center"
          >
            Publier l&apos;offre
          </Link>
        </div>
      </section>
    </main>
  );
}