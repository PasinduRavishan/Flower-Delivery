import Image from "next/image";

export default function HeroGrid() {
  return (
    <section
        className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            auto-rows-[260px]
            border-l 
        "
    >
      {/* LEFT COLUMN — SPANS ALL ROWS */}
      <div className="
        sm:col-span-2
        lg:col-span-2
        lg:row-span-5
        border-r border-b
        p-6 sm:p-8 lg:p-10
        flex flex-col
      ">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-6 ">
          Kyiv<br />LuxeBouquets®
        </h1>

        <p className="text-sm sm:text-base text-gray-600 max-w-md mb-10 ">
          Discover uniquely crafted bouquets and gifts for any occasion.
          Spread joy with our online flower delivery service.
        </p>

        <div className="flex gap-6 items-start pb-6 pt-6 mt-6 border-t border-b">
          <div className="relative w-40 h-40 shrink-0">
            <Image
              src="/images/hero-image-1.png"
              alt="Bouquet"
              fill
              className="object-cover grayscale"
            />
          </div>

          <p className="text-sm text-gray-600 leading-relaxed ">
            Experience the joy of giving with our modern floral studio.
            Order online and send fresh flowers, plants and gifts today.
          </p>
        </div>
      </div>

      {/* ROW 1 — Fresh Flowers */}
      <div className="border-r border-b p-8 flex flex-col justify-between">
        <h3 className="text-xl">Fresh Flowers</h3>
        <span className="text-sm">Shop now →</span>
      </div>

      <div className="border-r border-b relative overflow-hidden">
        <Image src="/images/fresh.png" alt="Fresh" fill className="object-cover" />
      </div>

      {/* ROW 2 — Dried Flowers */}
      <div className="border-r border-b relative overflow-hidden bg-[#f5eadc]">
        <Image src="/images/dried.png" alt="Dried" fill className="object-cover" />
      </div>

      <div className="border-r border-b p-8 flex flex-col justify-end text-right">
        <h3 className="text-xl">Dried Flowers</h3>
        <span className="text-sm mt-2">← Shop now</span>
      </div>

      {/* ROW 3 — Live Plants */}
      <div className=" border-b p-8 flex flex-col justify-between">
        <h3 className="text-xl">Live Plants</h3>
        <span className="text-sm">Shop now →</span>
      </div>

      <div className="border-r border-b relative overflow-hidden">
        <Image src="/images/plants.png" alt="Plants" fill className="object-cover" />
      </div>

      {/* ROW 4 — Aroma Candles */}
      <div className="border-r border-b relative overflow-hidden">
        <Image src="/images/candles.png" alt="Candles" fill className="object-cover" />
      </div>

      <div className="border-r border-b p-8 flex flex-col justify-end text-right">
        <h3 className="text-xl">Aroma Candles</h3>
        <span className="text-sm mt-2">← Shop now</span>
      </div>

      {/* ROW 5 — Fresheners */}
      <div className=" border-b p-8 flex flex-col justify-between">
        <h3 className="text-xl">Fresheners</h3>
        <span className="text-sm">Shop now →</span>
      </div>

      <div className="border-r border-b relative overflow-hidden">
        <Image src="/images/freshners.png" alt="Fresheners" fill className="object-cover" />
      </div>
    </section>
  );
}
