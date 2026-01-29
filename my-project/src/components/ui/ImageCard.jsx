export default function ImageCard({ src, title }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white/5 shadow-lg ring-1 ring-white/10">
      <div className="aspect-[4/3] w-full">
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <span className="text-sm font-medium text-white sm:text-base">
          {title}
        </span>
      </div>
    </div>
  );
}
