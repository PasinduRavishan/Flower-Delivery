import Image from "next/image";

export default function ServiceSection() {
  return (
    <section className="border-b border-l">

      {/* TITLE */}
      <div className="border-b p-12 lg:p-16 text-center border-r">
        <h2 className="text-3xl lg:text-4xl font-semibold">
          Our Service
        </h2>
      </div>

      {/* CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 border-r">

        {/* IMAGE */}
        <div className="lg:col-span-2 border-r relative min-h-[400px] lg:min-h-[520px]">
          <Image
            src="/images/service-subscription.png" 
            alt="Flower subscription"
            fill
            className="object-cover"
          />
        </div>

        {/* TEXT CONTENT */}
        <div className="lg:col-span-2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <span className="text-xs tracking-widest text-gray-500 uppercase mb-4">
            Service
          </span>

          <h3 className="text-3xl font-semibold mb-6">
            Flower Subscriptions
          </h3>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10 max-w-md">
            Experience the convenience and savings of regular flower deliveries
            with our flexible subscription service – up to 30% more profitable
            than one-time purchases.
          </p>

          <button className="border border-gray-400 px-8 py-3 text-sm tracking-wide hover:bg-gray-50 transition w-fit">
            SUBSCRIBE NOW
          </button>
        </div>

      </div>
    </section>
  );
}
