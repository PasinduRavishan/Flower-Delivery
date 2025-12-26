export default function AboutSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-4 border-b border-l">

      {/* LEFT — About us */}
      <div className="lg:col-span-2 border-r p-8 sm:p-12 lg:p-16">
        <h2 className="text-4xl lg:text-5xl font-semibold">
          About us
        </h2>
      </div>

      {/* RIGHT — Story */}
      <div className="lg:col-span-2 p-8 sm:p-12 lg:p-16 border-r">
        <span className="text-xs tracking-widest text-gray-500 uppercase">
          Our story
        </span>

        <h3 className="text-3xl font-semibold mt-4 mb-6">
          Kyiv LuxeBouquets
        </h3>

        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-10 max-w-xl">
          We are a modern local floral studio, which specializes in the design
          and delivery of unique bouquets. We have the best florists who carefully
          select each look, our studio cooperates directly with farms for growing
          different flowers, so we always have fresh flowers, which are collected
          by our florists in exquisite bouquets.
          <br /><br />
          We have a collection of fresh bouquets, collections of dried bouquets,
          house plants, as well as fragrant candles from luxury brands to create
          the perfect atmosphere. Make someone’s day amazing by sending flowers,
          plants and gifts the same or next day. Ordering flowers online has never
          been easier.
        </p>

        <button className="border border-gray-400 px-8 py-3 text-sm tracking-wide hover:bg-gray-50 transition">
          LEARN MORE
        </button>
      </div>

    </section>
  );
}
