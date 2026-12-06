
import {
  ArrowUpRight,
  Clock3,
  Leaf,
  Mail,
  Phone,
  Wrench,
  Sparkles,
} from "lucide-react";

const MaintenancePage = () => {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#193B26] text-[#FFF9EE]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-10 lg:px-14">
        <a href="/" data-cursor-text="VIEW" className="flex items-center gap-3">
          <img
            src="/gheelagbeicon.png"
            alt="GheeLagbe"
            className="h-11 w-11 rounded-xl object-contain"
          />

          <div>
            <h1 className="font-heading text-2xl font-bold tracking-tight">
              Ghee<span className="text-[#D9A441]">Lagbe</span>
            </h1>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-white/45">
              Purity · Tradition · Trust
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#D9A441]" />
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/65">
            Under maintenance
          </span>
        </div>
      </header>

      {/* Main Content */}
      <section className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-6 py-14 sm:px-10 md:grid-cols-2 lg:gap-20 lg:px-14 lg:py-20">

        {/* Left Content */}
        <div className="max-w-2xl">

          <div className="mb-8 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D9A441]">
            <Sparkles size={14} />
            Something better is coming
          </div>

          <h2 className="font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl xl:text-[82px]">
            A little
            <br />
            patience,
            <br />
            <span className="text-[#D9A441]">a better</span>
            <br />
            experience.
          </h2>

          <p className="mt-8 max-w-lg text-sm leading-8 text-white/60 sm:text-base">
            We're making some improvements to bring you a better
            shopping experience. Our website is temporarily
            unavailable while we work behind the scenes.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="mailto:hello@gheelagbe.com"
              data-cursor-text="CONTACT"
              className="inline-flex items-center gap-3 rounded-full bg-[#D9A441] px-6 py-3.5 text-sm font-semibold text-[#193B26] transition hover:-translate-y-1 hover:bg-[#E8BD69]"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </a>

            <a
              href="tel:+8801644945406"
              data-cursor-text="CONTACT"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white/80 transition hover:border-[#D9A441] hover:text-[#D9A441]"
            >
              <Phone size={15} />
              Call us
            </a>

          </div>

        </div>

        {/* Right Illustration Panel */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center">

          {/* Outer Rings */}
          <div className="absolute inset-0 rounded-full border border-white/10" />
          <div className="absolute inset-[9%] rounded-full border border-white/10" />
          <div className="absolute inset-[19%] rounded-full border border-white/[0.08]" />

          {/* Main Circle */}
          <div className="relative flex h-[68%] w-[68%] flex-col items-center justify-center rounded-full bg-[#254D32] shadow-[0_30px_100px_rgba(0,0,0,0.25)]">

            <div className="absolute inset-3 rounded-full border border-[#D9A441]/20" />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-[#D9A441]/30 bg-[#193B26] sm:h-28 sm:w-28">
              <Leaf size={52} strokeWidth={1.2} className="text-[#D9A441]" />
            </div>

            <h3 className="mt-7 font-heading text-2xl font-semibold">
              Growing better
            </h3>

            <p className="mt-2 text-xs tracking-wide text-white/45">
              For your everyday table
            </p>
          </div>

          {/* Floating Maintenance Icon */}
          <div className="absolute right-[7%] top-[16%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#315C3C] shadow-xl sm:h-16 sm:w-16">
            <Wrench size={25} className="text-[#D9A441]" />
          </div>

          {/* Floating Clock */}
          <div className="absolute bottom-[14%] left-[5%] flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#315C3C] shadow-xl sm:h-16 sm:w-16">
            <Clock3 size={25} className="text-[#D9A441]" />
          </div>

          {/* Floating Sparkle */}
          <div className="absolute left-[14%] top-[12%] text-[#D9A441]/70">
            <Sparkles size={22} />
          </div>

          <div className="absolute bottom-[17%] right-[12%] h-3 w-3 rounded-full bg-[#D9A441]" />

        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:px-10 md:flex-row lg:px-14">

          <p className="text-[11px] tracking-wide text-white/40">
            © {new Date().getFullYear()} GheeLagbe. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-[11px] text-white/40">
            <Mail size={13} />
            hello@gheelagbe.com
          </div>

          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D9A441]/70">
            Made with care in Bangladesh
          </p>

        </div>
      </footer>

    </main>
  );
};

export default MaintenancePage;
