import Image from "next/image";

export default function ServiceDecorSection() {
  return (
    <section className="relative w-full min-h-[520px] lg:min-h-[640px] border-b overflow-hidden">

      {/* Background Image */}
      <Image
        src="/images/servicer-2.png" 
        alt="Wedding & Event Decor"
        fill
        className="object-cover"
        priority
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6">
        <div className="text-center max-w-3xl text-white">

            <span className="block text-xs tracking-widest uppercase opacity-80 mb-3">
            SERVICE
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6">
            Wedding & Event Decor
            </h2>

            <p className="text-sm sm:text-base leading-relaxed opacity-90 mb-10">
            Let our team of expert florists and designers create stunning,
            on-trend floral décor for your special day. Trust us to bring your
            vision to life.
            </p>

            <button className="border border-white px-10 py-3 text-sm tracking-wide hover:bg-white hover:text-black transition">
            INQUIRE NOW
            </button>

        </div>
        </div>

    </section>
  );
}
