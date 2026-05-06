function ErrorScreen({
  message = "Something went wrong",
}: {
  message?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
      <div className="relative mb-8">
        <div className="w-28 h-28 rounded-full border-[10px] border-[#272727] border-t-white animate-spin" />

        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-[#ff4e45]"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L1 21h22L12 2zm0 6l5.53 10H6.47L12 8zm-1 3v4h2v-4h-2zm0 5v2h2v-2h-2z" />
          </svg>
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-3">
        Oops!
      </h2>

      <p className="text-[#aaa] text-sm sm:text-base max-w-md leading-relaxed">
        {message}
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-8 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-[#e5e5e5] transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorScreen;
