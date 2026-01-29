import reward1 from "../assets/Images/reward1.jpg";
import reward2 from "../assets/Images/reward2.jpg";
import reward3 from "../assets/Images/reward3.jpg";

export default function Rewards() {
  return (
    <section className="px-4 pb-24 sm:px-6 lg:px-10">
      <div className="grid gap-6 rounded-2xl bg-light p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 lg:grid-cols-[1.1fr_1.4fr]">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50">
              Rewards
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-black sm:text-3xl">
              Rewards
              <br />
              and Recognition
            </h3>
            <p className="mt-3 text-sm text-black/70 sm:text-base">
              Celebrating achievements and milestones together.
            </p>
          </div>

          <button className="w-fit rounded-full bg-black px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:bg-black/90 hover:shadow-lg">
            Explore
          </button>

          <div className="flex gap-3">
            {[reward2, reward3, reward1].map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Reward ${index + 1}`}
                className="h-16 w-16 rounded-xl object-cover shadow-sm transition duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-md"
                loading="lazy"
              />
            ))}
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-2xl bg-black/10">
          <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-transparent to-transparent" />
          <img
            src={reward1}
            alt="Rewards highlight"
            className="h-[260px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[320px]"
            loading="lazy"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/90 p-4 backdrop-blur">
            <p className="text-sm font-semibold text-black">
              Employee of the Month
            </p>
            <p className="text-xs text-black/70">
              Darc: Long Service Award
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
