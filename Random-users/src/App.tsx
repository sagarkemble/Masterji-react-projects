import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";
import type { UsersApiResponse } from "./types/ApiResponse";

function App() {
  const [pageNo, setPageNo] = useState(1);
  const limit = 10;

  const [apiResponse, setApiResponse] = useState<UsersApiResponse | null>(null);

  useEffect(() => {
    async function apiCall() {
      const response = await fetch(
        `https://api.freeapi.app/api/v1/public/randomusers/?page=${pageNo}&limit=${limit}`,
      );

      const data = await response.json();

      setApiResponse(data);
    }

    apiCall();
  }, [pageNo]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#0f0f10]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(123,97,255,0.18),transparent_35%),radial-gradient(circle_at_right,rgba(83,214,255,0.12),transparent_30%),radial-gradient(circle_at_bottom,rgba(255,95,210,0.10),transparent_35%)]" />

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
        <nav className="sticky top-6 z-50 mb-24 flex items-center justify-between rounded-full border border-white/40 bg-white/70 px-6 py-4 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          <h1 className="text-lg font-semibold tracking-tight text-[#111111]">
            Random Users
          </h1>

          <div className="flex items-center gap-3">
            <button className="rounded-full border border-[#ececf1] bg-white/80 px-5 py-3 text-sm font-semibold text-[#111111] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
              Directory
            </button>

            <button className="rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5">
              Explore
            </button>
          </div>
        </nav>

        <div className="relative mb-32 max-w-5xl">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#7b61ff]/20 blur-3xl" />

          <div className="absolute right-0 top-10 h-72 w-72 rounded-full bg-[#53d6ff]/20 blur-3xl" />

          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#8d8d93]">
            Curated Profiles
          </p>

          <h2 className="max-w-5xl text-5xl font-bold leading-[0.95] tracking-[-3px] text-[#0f0f10] sm:text-7xl">
            Explore unique personalities, discover random identities{" "}
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#5f6368]">
            Explore unique personalities, discover random identities, and browse
            detailed user profiles from around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {apiResponse?.data.data.map((userData) => (
            <UserCard key={userData.login.uuid} userData={userData} />
          ))}
        </div>

        <footer className="mt-28 flex items-center justify-center gap-5">
          <button
            className="rounded-full border border-[#ececf1] bg-white/70 px-6 py-3 text-sm font-semibold text-[#111111] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
            onClick={() => setPageNo((prev) => Math.max(prev - 1, 1))}
          >
            Previous
          </button>

          <div className="rounded-full border border-white/50 bg-white/60 px-6 py-3 text-sm font-medium text-[#5f6368] backdrop-blur-xl">
            Page {pageNo}
          </div>

          <button
            className="rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
            onClick={() => setPageNo((prev) => prev + 1)}
          >
            Next
          </button>
        </footer>
      </section>
    </main>
  );
}

export default App;
