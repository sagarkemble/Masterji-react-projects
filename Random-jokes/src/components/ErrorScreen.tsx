function ErrorScreen({
  message = "Unable to load jokes right now.",
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center px-6 text-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-white/5 blur-2xl" />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-[rgba(255,255,255,0.03)] backdrop-blur-xl">
          <svg
            className="h-10 w-10 text-[#faf9f6]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.172 9.172a4 4 0 015.656 0M8 15s1.5 2 4 2 4-2 4-2m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>

      <p className="mt-8 text-xs uppercase tracking-[0.35em] text-[#868584]">
        Humor Interrupted
      </p>

      <h2 className="mt-4 text-4xl tracking-[-2px] text-[#faf9f6] sm:text-5xl">
        No laughs available.
      </h2>

      <p className="mt-6 max-w-lg text-[15px] leading-8 text-[#afaeac]">
        {message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-10 rounded-full bg-[#353534] px-6 py-3 text-sm text-[#faf9f6] transition-opacity duration-300 hover:opacity-80"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorScreen;
