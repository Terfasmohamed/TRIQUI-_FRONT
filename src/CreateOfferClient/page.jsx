import Link from "next/link";

export default function CreateOfferClient() {
    return (
        <main className="min-h-screen w-full bg-[#F3F4F6] pb-8">
            <header className="px-4 pt-4 pb-4 border-b border-[#E5E7EB]">
                <div className="flex items-center gap-3">
                    <Link
                        href="/client-home"
                        className="text-[#374151] text-[20px] leading-none"
                    >
                        ←
                    </Link>
                    <h1 className="text-[17px] font-extrabold text-[#1F2937]">
                        Créer une livraison
                    </h1>
                </div>
            </header>

            <section className="px-4 pt-5">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#FF3B30] text-[18px]">🗂</span>
                    <h2 className="text-[16px] font-extrabold text-[#1F2937]">
                        Détails de l&apos;expédition
                    </h2>
                </div>

                <div>
                    <label className="block text-[13px] font-bold text-[#374151] mb-2">
                        Description du produit
                    </label>
                    <textarea
                        placeholder="Décrivez ce que vous envoyez (ex: Meuble en bois, Vêtements...)"
                        className="w-full h-32 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-4 py-3 text-[14px] text-[#374151] placeholder:text-[#9CA3AF] outline-none resize-none"
                    />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                    <div>
                        <label className="block text-[13px] font-bold text-[#374151] mb-2">
                            Poids (kg)
                        </label>
                        <div className="h-12 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-3 flex items-center justify-between">
                            <span className="text-[14px] text-[#9CA3AF]">0.00</span>
                            <span className="text-[13px] text-[#9CA3AF]">kg</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[13px] font-bold text-[#374151] mb-2">
                            Dimensions (cm)
                        </label>
                        <div className="h-12 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-3 flex items-center">
                            <span className="text-[14px] text-[#9CA3AF]">Ex: 20×20×20</span>
                        </div>
                    </div>
                </div>

                <div className="mt-5">
                    <label className="block text-[13px] font-bold text-[#374151] mb-3">
                        Photos du produit
                    </label>

                    <div className="flex gap-3">
                        <button className="w-[92px] h-[92px] rounded-[16px] border-2 border-dashed border-[#C8D0DD] bg-[#F8FAFC] flex flex-col items-center justify-center text-[#98A2B3]">
                            <span className="text-[20px]">📷</span>
                            <span className="text-[11px] font-bold mt-1">AJOUTER</span>
                        </button>

                        <img
                            src="https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?q=80&w=600&auto=format&fit=crop"
                            alt="produit"
                            className="w-[92px] h-[92px] rounded-[16px] object-cover"
                        />
                    </div>
                </div>
            </section>

            <section className="px-4 pt-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#FF3B30] text-[18px]">📍</span>
                    <h2 className="text-[16px] font-extrabold text-[#1F2937]">
                        Lieu et Destination
                    </h2>
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <span className="text-[#FF3B30] text-[16px]">○</span>
                        <div className="flex-1 h-12 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-4 flex items-center">
                            <span className="text-[14px] text-[#9CA3AF]">
                                Point de départ (Ex: Paris)
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-[#FF3B30] text-[16px]">⌖</span>
                        <div className="flex-1 h-12 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-4 flex items-center">
                            <span className="text-[14px] text-[#9CA3AF]">
                                Destination (Ex: Lyon)
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-4 pt-6">
                <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#FF3B30] text-[18px]">🪪</span>
                    <h2 className="text-[16px] font-extrabold text-[#1F2937]">
                        Informations de contact
                    </h2>
                </div>

                <div>
                    <label className="block text-[13px] font-bold text-[#374151] mb-2">
                        Numéro de téléphone
                    </label>

                    <div className="h-12 rounded-[14px] border border-[#D9DEE7] bg-[#EEF1F5] px-3 flex items-center gap-3">
                        <span className="text-[14px] text-[#9CA3AF]">+33</span>
                        <span className="text-[14px] text-[#9CA3AF]">6 12 34 56 78</span>
                    </div>
                </div>
            </section>

            <div className="px-4 pt-10">
                <Link
                    href="/offer-confirmation"
                    className="w-full h-14 rounded-[16px] bg-[#FF3B30] text-white text-[15px] font-extrabold shadow-[0_8px_18px_rgba(255,59,48,0.25)] flex items-center justify-center"
                >
                    🚀 Publier la livraison
                </Link>
            </div>
        </main>
    );
}