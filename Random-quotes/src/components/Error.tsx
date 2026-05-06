function ErrorScreen() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden rounded-[28px] border border-white/[0.06] bg-[#050505] px-6 py-20">
      <div className="absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-[rgba(132,0,255,0.18)] blur-3xl" />

      <div className="absolute bottom-[-10%] right-[-10%] h-80 w-80 rounded-full bg-[rgba(0,117,255,0.12)] blur-3xl" />

      <div className="absolute top-20 left-20 hidden h-32 w-32 rotate-12 rounded-[28px] border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl lg:block" />

      <div className="absolute bottom-24 right-24 hidden h-40 w-40 -rotate-12 rounded-[32px] border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl lg:block" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#8b8f98]">
          Quote Archive Error
        </p>

        <h1 className="text-6xl font-light tracking-[-4px] text-[#fcfdff] sm:text-7xl">
          Lost Between
          <span className="block bg-gradient-to-r from-[#a855f7] to-[#60a5fa] bg-clip-text text-transparent">
            The Words
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/60">
          Something interrupted the archive while loading your quotes. The words
          are still there — just temporarily out of reach.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="">
            <button className="rounded-[12px] bg-[#fcfdff] px-6 py-3 text-sm font-medium text-black transition-all duration-300 hover:bg-[#ececec]">
              Reload Archive
            </button>
          </a>
        </div>

        <div className="mt-14 inline-flex items-center gap-3 rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-[#a855f7]" />

          <p className="text-xs uppercase tracking-[0.25em] text-[#8b8f98]">
            Connection Interrupted
          </p>
        </div>
      </div>
    </section>
  );
}

export default ErrorScreen;
