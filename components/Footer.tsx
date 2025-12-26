export default function Footer() {
  return (
    <footer className="border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-l border-r">

      {/* Newsletter */}
      <div className="border-r border-b p-6">
        <p className="text-sm mb-4">
          Remember to offer beautiful flowers from Kyiv LuxeBouquets
          Valentines Day, Mothers Day, Christmas...
          Reminds you 7 days before. No spam or sharing your address
        </p>

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border px-4 py-2 mb-4 text-sm"
        />

        <button className="w-full bg-black text-white py-3 text-sm">
          REMIND
        </button>
      </div>

      {/* Contact */}
      <div className="border-r border-b p-6 text-sm">
        <h4 className="mb-3 font-medium">Contact Us</h4>

        <p className="mb-2">
          <span className="block text-gray-500">Address</span>
          15/4 Khreshchatyk Street, Kyiv
        </p>

        <p className="mb-2">
          <span className="block text-gray-500">Phone</span>
          +380980099777
        </p>

        <p className="mb-4">
          <span className="block text-gray-500">General Enquiry</span>
          Kiev.Florist.Studio@gmail.com
        </p>

        <div>
          <p className="mb-2">Follow Us</p>
          <div className="flex gap-4 text-lg">
            <a href="#">◎</a>
            <a href="#">◉</a>
            <a href="#">f</a>
            <a href="#">𝕏</a>
            <a href="#">➤</a>
          </div>
        </div>
      </div>

      {/* Shop */}
      <div className="border-r border-b p-6 text-sm">
        <h4 className="mb-3 font-medium">Shop</h4>
        <ul className="space-y-2">
          <li>All Products</li>
          <li>Fresh Flowers</li>
          <li>Dried Flowers</li>
          <li>Live Plants</li>
          <li>Designer Vases</li>
          <li>Aroma Candles</li>
          <li>Freshener Diffuser</li>
        </ul>

        <h4 className="mt-6 mb-3 font-medium">Service</h4>
        <ul className="space-y-2">
          <li>Flower Subscription</li>
          <li>Wedding & Event Decor</li>
        </ul>
      </div>

      {/* About */}
      <div className="border-b p-6 text-sm">
        <h4 className="mb-3 font-medium">About Us</h4>
        <ul className="space-y-2">
          <li>Our story</li>
          <li>Blog</li>
          <li>Shipping & returns</li>
          <li>Terms & conditions</li>
          <li>Privacy policy</li>
        </ul>
      </div>

    </footer>
  );
}
