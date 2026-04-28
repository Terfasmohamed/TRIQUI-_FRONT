"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { postsAPI } from "@/lib/api";

export default function ClientDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const run = async () => {
      try {
        setError("");
        setLoading(true);

        if (!id) {
          setError("Missing post id in URL. Example: /client-home/details?id=1");
          return;
        }

        const data = await postsAPI.getClientPostById(id);
        setPost(data);
      } catch (e) {
        setError(e?.message || "Failed to load client post details.");
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [id]);

  const image = useMemo(() => {
    return (
      post?.image ||
      "https://images.unsplash.com/photo-1520975958225-0b7bdfb5a5b1?q=80&w=600&auto=format&fit=crop"
    );
  }, [post]);

  const from = post?.origin_wilaya || "—";
  const to = post?.destination || "—";
  const weight = post?.weight ?? "—";
  const volume = post?.volume ?? "—";
  const phone = post?.phone ?? "—";
  const desc = post?.description ?? "";

  const createdAt = post?.created_at
    ? new Date(post.created_at).toLocaleDateString()
    : "—";

  const deliveryDate = (post?.delivery_date || post?.availability_date)
    ? new Date(post.delivery_date || post.availability_date).toLocaleString("fr-FR", {
        dateStyle: "short",
        timeStyle: "short",
      })
    : "—";

  // Optional: user display name if the backend returns joined users:user(...)
  const authorName = post?.users
    ? post.users.account_type === "enterprise"
      ? post.users.company_name || `${post.users.first_name || ""} ${post.users.last_name || ""}`.trim()
      : `${post.users.first_name || ""} ${post.users.last_name || ""}`.trim()
    : "Client";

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

        {!loading && !error && post && (
          <div className="bg-white rounded-[20px] p-6 shadow-sm">
            {/* Top info */}
            <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
              <h2 className="text-[16px] font-extrabold text-[#1F2937] mb-2">
                {from}, Algérie → {to}, Algérie
              </h2>
              <p className="text-[14px] text-[#6B7280]">Client: {authorName}</p>
            </div>

            {/* Image */}
            <div className="mb-6 pb-6 border-b border-[#E5E7EB]">
              <div className="w-full rounded-[14px] overflow-hidden bg-[#F3F4F6]">
                <img
                  src={image}
                  alt="request"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  🕒
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">
                  Date de Publication
                </span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {createdAt}
                </span>
              </div>

              <div className="flex items-center gap-4 bg-red-50 p-2 rounded-lg border border-red-100">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  🚚
                </div>
                <span className="text-[14px] text-red-600 font-bold min-w-32">
                  Date de Livraison
                </span>
                <span className="text-[14px] font-extrabold text-red-700 flex-1">
                  {deliveryDate}
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  ⚖️
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">
                  Weight
                </span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {weight} Kg
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  📦
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">
                  Volume
                </span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {volume} m³
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  📍
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">
                  From
                </span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {from}
                </span>
              </div>

              <div className="flex items-center gap-4 pb-4 border-b border-[#E5E7EB]">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  🎯
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">To</span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {to}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-[18px]">
                  📱
                </div>
                <span className="text-[14px] text-[#6B7280] min-w-32">
                  Phone
                </span>
                <span className="text-[14px] font-semibold text-[#2B3445] flex-1">
                  {phone}
                </span>
              </div>
            </div>

            {/* Description */}
            {desc && (
              <div className="mt-6 pt-6 border-t border-[#E5E7EB]">
                <h3 className="text-[13px] font-bold text-[#6B7280] uppercase tracking-wide mb-3">
                  Description
                </h3>
                <p className="text-[13px] text-[#6B7280] leading-6">{desc}</p>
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