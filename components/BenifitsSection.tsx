export default function BenefitsSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-4 border-b border-l">

      {/* LEFT TITLE */}
      <div className="lg:col-span-2 border-r p-8 sm:p-12 lg:p-16">
        <h2 className="text-4xl lg:text-5xl font-semibold">
          Why choose us ?
        </h2>
      </div>

      {/* RIGHT FEATURES */}
      <div className="lg:col-span-2 divide-y border-r">

        {/* Feature 1 */}
        <div className="p-8 sm:p-12 lg:p-16">
          <h3 className="text-2xl font-medium mb-4">
            Stylish bouquets by florists
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            At our floral studio, our professional florists craft the most elegant
            and stylish bouquets using only the freshest and highest quality materials
            available. We stay up-to-date with the latest floral design trends and offer
            unique arrangements that are sure to impress. Let us brighten up your day
            with our stunning bouquets and same-day delivery service.
          </p>
        </div>

        {/* Feature 2 */}
        <div className="p-8 sm:p-12 lg:p-16">
          <h3 className="text-2xl font-medium mb-4">
            On-time delivery
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Never miss a moment with our on-time flower delivery service. Our couriers
            will deliver your bouquet personally, without boxes, to ensure it arrives
            in perfect condition. Trust us to deliver your thoughtful gift reliably.
          </p>
        </div>

        {/* Feature 3 */}
        <div className="p-8 sm:p-12 lg:p-16">
          <h3 className="text-2xl font-medium mb-4">
            Safe payment
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            You can feel secure when placing an order with us, as we use industry-standard
            security measures to protect your payment information. Your transaction will
            be safe and hassle-free, so you can shop with confidence.
          </p>
        </div>

        {/* Feature 4 */}
        <div className="p-8 sm:p-12 lg:p-16">
          <h3 className="text-2xl font-medium mb-4">
            Subscription by your needs
          </h3>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            With our subscription service tailored to your specific needs, you can enjoy
            the convenience of having beautiful bouquets delivered straight to your door
            at regular intervals. Our flexible service is perfect for busy individuals
            or those who want to ensure they always have fresh flowers on hand. You’ll
            save time and money with this hassle-free solution to your floral needs.
          </p>
        </div>

      </div>
    </section>
  );
}
