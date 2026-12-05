
import { Mail, Phone, MapPin } from "lucide-react";

const MaintenancePage = () => {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#FFFDF8] text-[#193B26]">

      {/* Logo */}
      <header className="flex justify-center px-5 pt-10 sm:pt-12">
        <a href="/" className="flex items-center gap-3">
          <img
            src="/gheelagbeicon.png"
            alt="GheeLagbe Logo"
            className="h-11 w-11 rounded-xl object-contain"
          />

          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight">
              Ghee<span className="text-[#D9A441]">Lagbe</span>
            </h1>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6F746B]">
              Pure food, trusted tradition
            </p>
          </div>
        </a>
      </header>

      {/* Main Message */}
      <section className="flex flex-1 flex-col items-center justify-center px-5 pb-10 pt-20 text-center sm:pt-16">

        <span className="mb-6 inline-flex items-center rounded-full border border-[#D9A441]/30 bg-[#D9A441]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A722B]">
          Website Maintenance
        </span>

        <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          We're making things
          <br />
          <span className="text-[#D9A441]">better for you.</span>
        </h2>

        <p className="mt-6 max-w-lg text-sm leading-7 text-[#6F746B] sm:text-base">
          Our website is currently undergoing scheduled maintenance.
          We're working behind the scenes to improve your shopping
          experience. We apologize for the inconvenience and
          appreciate your patience.
        </p>

        {/* Contact Buttons */}
        <div className="mt-9 flex items-center justify-center gap-4">

          <a
            href="mailto:hello@gheelagbe.com"
            aria-label="Email GheeLagbe"
            title="Email us"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#193B26] text-white transition hover:-translate-y-1 hover:bg-[#254D32]"
          >
            <Mail size={19} />
          </a>

          <a
            href="tel:+8801644945406"
            aria-label="Call GheeLagbe"
            title="Call us"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#263F35] text-white transition hover:-translate-y-1 hover:bg-[#193B26]"
          >
            <Phone size={19} />
          </a>

          <div
            aria-label="Located in Bangladesh"
            title="Bangladesh"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9A441] text-white"
          >
            <MapPin size={19} />
          </div>

        </div>

        <p className="mt-5 text-xs tracking-wide text-[#8A8D82]">
          Thank you for your patience.
        </p>
      </section>

      {/* Decorative Disconnected Plug Illustration */}
      <div className="pointer-events-none w-full overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 230"
          className="block h-auto w-full min-w-[650px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Left cable */}
          <path
            d="M0 105 H145 C175 105 175 145 205 145 H390"
            stroke="#D9A441"
            strokeWidth="17"
            strokeLinecap="round"
          />

          {/* Left plug body */}
          <rect x="390" y="96" width="135" height="98" rx="18" fill="#254D32" />
          <rect x="410" y="96" width="65" height="98" fill="#39764A" />
          <rect x="510" y="117" width="38" height="55" rx="7" fill="#193B26" />

          {/* Left plug pins */}
          <path d="M525 117 H568 Q584 117 584 133 V140 H525 Z" fill="#D9A441" />
          <path d="M525 155 H568 Q584 155 584 171 V178 H525 Z" fill="#D9A441" />

          {/* Right plug pins */}
          <path d="M675 117 H632 Q616 117 616 133 V140 H675 Z" fill="#D9A441" />
          <path d="M675 155 H632 Q616 155 616 171 V178 H675 Z" fill="#D9A441" />

          {/* Right plug body */}
          <rect x="675" y="96" width="135" height="98" rx="18" fill="#254D32" />
          <rect x="675" y="96" width="65" height="98" fill="#39764A" />
          <rect x="675" y="117" width="38" height="55" rx="7" fill="#193B26" />

          {/* Right cable */}
          <path
            d="M810 145 H995 C1025 145 1025 105 1055 105 H1200"
            stroke="#D9A441"
            strokeWidth="17"
            strokeLinecap="round"
          />

          {/* Decorative connector gap */}
          <circle cx="600" cy="145" r="5" fill="#D9A441" opacity=".6" />
        </svg>
      </div>

      {/* Copyright */}
      <footer className="px-5 pb-6 pt-3 text-center">
        <p className="text-[10px] tracking-wide text-[#999B91]">
          © {new Date().getFullYear()} GheeLagbe. All rights reserved.
        </p>
      </footer>

    </main>
  );
};

export default MaintenancePage;
