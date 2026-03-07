import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="bg-[#f97316] fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 text-white font-bold text-lg">
          <div className="bg-white text-orange-600 w-8 h-8 flex items-center justify-center rounded-lg font-bold">
            G
          </div>
          Grocerly
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-4">
          <button className="bg-white/20 text-white px-4 py-1 rounded-full text-sm">
            Get the App
          </button>

          <button className="bg-white text-black px-4 py-1 rounded-full text-sm font-semibold">
            Sign in
          </button>
        </div>

      </div>
    </header>
  );
}