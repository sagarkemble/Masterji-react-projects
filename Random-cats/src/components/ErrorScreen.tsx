function ErrorScreen({
  message = "Unable to load cat details right now.",
}: {
  message?: string;
}) {
  return (
    <div className="flex min-h-[500px] flex-col items-center justify-center px-6 text-center">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-[#FF6433]/20 blur-2xl" />

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#FFF2EB] shadow-[rgba(255,100,51,0.18)_0px_10px_30px]">
          <svg
            className="h-11 w-11 text-[#FF6433]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v4m0 4h.01M10.29 3.86l-7.5 13A1 1 0 003.66 18h16.68a1 1 0 00.87-1.5l-7.5-13a1 1 0 00-1.74 0z"
            />
          </svg>
        </div>
      </div>

      <h2 className="mt-8 text-3xl font-extrabold text-[#202020]">Oops!</h2>

      <p className="mt-3 max-w-md text-[15px] leading-7 text-[#666666]">
        {message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-8 rounded-full bg-[#29ABE2] px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[rgba(41,171,226,0.25)_0px_8px_24px]"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorScreen;
