import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-l border">
      <nav className="grid grid-cols-7 h-16">

        {/* Shop */}
        <div className="border-r  flex items-center justify-center">
          <Link href="#" className="text-sm">
            Shop
          </Link>
        </div>

        {/* Contact */}
        <div className="border-r  flex items-center justify-center">
          <Link href="#" className="text-sm">
            Contact
          </Link>
        </div>

        {/* Empty center (spans 2 cols visually) */}
        <div className="col-span-4 border-r " />

        {/* Right actions */}
        <div className="flex">
          <div className="border-r  flex-1 flex items-center col-span-2 justify-center">
            <Link href="#" className="text-sm">
              Sign in
            </Link>
          </div>
          <div className="  flex-1 flex items-center col-span-2 justify-center">
            <Link href="#" className="text-sm">
              Cart
            </Link>
          </div>
        </div>

      </nav>
    </header>
  );
}
