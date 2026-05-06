function ErrorScreen({
  message = "Unable to load cinematic meals right now.",
}: {
  message?: string;
}) {
  return (
    <div className="relative flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4f8cff]/10 blur-3xl" />

      <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7b61ff]/10 blur-3xl" />

      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-2xl">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(83,214,255,0.16),transparent_70%)]" />

        <svg
          className="relative h-12 w-12 text-[#53d6ff]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v4m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.66 18h16.68a1 1 0 00.87-1.5l-7.5-13a1 1 0 00-1.74 0z"
          />
        </svg>
      </div>

      <p className="mt-10 text-xs uppercase tracking-[0.35em] text-[#7d8596]">
        Loading Failed
      </p>

      <h2 className="mt-4 max-w-2xl text-4xl font-bold tracking-[-2px] text-[#f5f7fa] sm:text-5xl">
        The kitchen went dark.
      </h2>

      <p className="mt-6 max-w-xl text-[15px] leading-8 text-[#b4bac7]">
        {message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-10 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-all duration-500 hover:-translate-y-0.5 hover:bg-[#ebebeb]"
      >
        Reload Experience
      </button>
    </div>
  );
}

export default ErrorScreen;
