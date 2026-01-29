import happen1 from "../assets/Images/happen1.jpg";
import happen2 from "../assets/Images/happen2.jpg";
import happen3 from "../assets/Images/happen3.jpg";
import happen4 from "../assets/Images/happen4.jpg";
import happen5 from "../assets/Images/happen5.jpg";

export default function Happenings() {
  const happenings = [
    { src: happen1 },
    { src: happen2 },
    { src: happen3 },
    { src: happen4 },
    { src: happen5 },
  ];

  return (
    <section className="px-2 py-10 sm:px-4 sm:py-16 lg:px-10">
      <div className="mb-8 flex flex-col items-center gap-3 text-center sm:gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full gap-2">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl md:text-4xl w-full text-center">
            What’s happening
          </h2>
          <span className="text-xs font-medium text-white/60 hover:text-white/80 sm:text-sm sm:ml-4 sm:text-right sm:self-center sm:mb-0 whitespace-nowrap">
            See all
          </span>
        </div>
        <p className="max-w-2xl text-xs text-white/70 sm:text-sm md:text-base">
          DMAC continues to make a difference in the community.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 xs:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {happenings.map((item, idx) => (
          <article
            key={item.title || idx}
            className="group relative overflow-hidden rounded-xl bg-white/5 shadow-lg ring-1 ring-white/10 flex flex-row"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={item.src}
                alt={item.title || `Happening ${idx+1}`}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 sm:p-4">
              <h3 className="text-xs font-semibold text-white sm:text-sm md:text-base">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
