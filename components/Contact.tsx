import Image from "next/image";
import {
  FaInstagram,
  FaPinterestP,
  FaFacebookF,
  FaTwitter,
  FaTelegramPlane,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-4 border-b border-l">

      {/* ROW 1 — CONTACT FORM */}
      <div className="lg:col-span-2 border-r border-b p-8 sm:p-12 lg:p-16">
        <h2 className="text-4xl lg:text-5xl font-semibold mb-6">
          To Contact Us
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          We will call you back
        </p>

        <div className="flex gap-4 max-w-lg">
          <input
            type="text"
            placeholder="+380 XX XXX XX XX"
            className="border px-4 py-3 text-sm w-full focus:outline-none"
          />
          <button className="bg-black text-white px-8 py-3 text-sm tracking-wide">
            BOOK A CALL
          </button>
        </div>
      </div>

      {/* RIGHT IMAGE — SPANS 3 ROWS */}
      <div className="lg:col-span-2 lg:row-span-3 relative min-h-[600px]">
        <Image
          src="/images/contact-store.png"
          alt="Kyiv LuxeBouquets Store"
          fill
          className="object-cover"
        />
      </div>

      {/* ROW 2 — PHONE */}
      <div className="border-r border-b p-8 sm:p-12">
        <h3 className="text-2xl font-medium mb-6">Phone</h3>

        <div className="space-y-4 text-sm">
          <p className="flex items-center gap-3">
            <FaPhoneAlt />
            +380980099777
          </p>
          <p className="flex items-center gap-3">
            <FaPhoneAlt />
            +380980099111
          </p>
        </div>
      </div>

      {/* ROW 2 — ADDRESS */}
      <div className="border-r border-b p-8 sm:p-12">
        <h3 className="text-2xl font-medium mb-6">Address</h3>

        <p className="text-sm mb-4">
          OPENING HOURS: 8 TO 11 P.M.
        </p>

        <p className="flex items-center gap-3 text-sm">
          <FaMapMarkerAlt />
          15/4 Khreshchatyk Street, Kyiv
        </p>
      </div>

      {/* ROW 3 — FOLLOW US */}
      <div className="border-r p-8 sm:p-12 flex items-center">
        <h3 className="text-2xl font-medium">Follow us</h3>
      </div>

      {/* ROW 3 — SOCIAL ICONS */}
      <div className="p-8 sm:p-12 flex items-center gap-6 text-xl">
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaPinterestP /></a>
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaTelegramPlane /></a>
      </div>

    </section>
  );
}
