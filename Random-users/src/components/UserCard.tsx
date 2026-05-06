import type { UsersData } from "../types/UserData";

function UserCard({ userData }: { userData: UsersData }) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/40 bg-white/70 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_100px_rgba(0,0,0,0.12)]">
      <div className="relative overflow-hidden">
        <img
          src={userData.picture.large}
          alt={`${userData.name.first} ${userData.name.last}`}
          className="h-[320px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute bottom-0 left-0 p-6">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
            {userData.nat} • {userData.gender}
          </p>

          <h2 className="text-3xl font-bold leading-none tracking-[-1px] text-white">
            {userData.name.first} {userData.name.last}
          </h2>
        </div>
      </div>

      <div className="space-y-6 p-7">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[#8d8d93]">
            Contact
          </p>

          <a
            href={`mailto:${userData.email}`}
            className="block text-base text-[#635bff] hover:underline"
          >
            {userData.email}
          </a>

          <p className="mt-2 text-sm text-[#5f6368]">
            @{userData.login.username}
          </p>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[#8d8d93]">
            Location
          </p>

          <p className="text-sm leading-7 text-[#5f6368]">
            {userData.location.city}, {userData.location.country}
          </p>

          <p className="text-sm text-[#8d8d93]">
            {userData.location.timezone.description}
          </p>
        </div>

        <div className="flex items-center justify-between rounded-2xl bg-[#f7f7f9] p-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#8d8d93]">
              Age
            </p>

            <h3 className="mt-1 text-2xl font-bold tracking-[-1px] text-[#111111]">
              {userData.dob.age}
            </h3>
          </div>

          <div className="text-right">
            <p className="text-xs uppercase tracking-[0.25em] text-[#8d8d93]">
              Joined
            </p>

            <p className="mt-1 text-sm text-[#5f6368]">
              {formatDate(userData.registered.date)}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default UserCard;
