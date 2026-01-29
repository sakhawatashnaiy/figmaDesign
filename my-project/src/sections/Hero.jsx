import ImageCard from "../components/ui/ImageCard";
import backvideo from "../assets/Images/backimage.mp4";
import firstImage from "../assets/Images/firstimage.png";
import secondImage from "../assets/Images/secondimage.png";
import thirdImage from "../assets/Images/thirdimage.png";
import fourthImage from "../assets/Images/fourthimage.png";
export default function Hero() {
  const cards = [
    { src: firstImage, title: "We Enable\nAspirations" },
    { src: secondImage, title: "We offer career\ngrowth" },
    { src: thirdImage, title: "We care" },
    { src: fourthImage, title: "We are\nglobal" },
  ];

  return (
    <section className="relative overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={backvideo}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-dark/70" />
      <div className="relative">
        <div className="text-center py-16">
          <p className="text-sm text-white/80">Hello Muhammad khalid</p>
          <h1 className="text-4xl text-white md:text-5xl font-extrabold mt-3 font-montserrat">
            <span className="font-montserrat font-extrabold tracking-wide">PEOPLE</span>{' '}
            <span className="text-accent italic font-playfair-display">FIRST</span>
          </h1>
          <p className="text-white/80 mt-4 max-w-xl mx-auto">
            Our culture is the foundation upon which our organization thrives.
          </p>
        </div>

        <div className="px-2 pb-10 sm:px-4 sm:pb-16 lg:px-10">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {cards.map((card) => (
              <div key={card.title} className="relative flex flex-col items-center w-full min-h-[220px] sm:min-h-[260px] md:min-h-[280px]">
                <div className="w-full relative">
                  <ImageCard src={card.src} title="" />
                  <div className="flex items-center justify-between w-full absolute left-0 bottom-0 px-2 sm:px-4 pb-2 sm:pb-4 bg-gradient-to-t from-black/70 to-transparent">
                    <span className="whitespace-pre-line text-white font-semibold text-xs sm:text-base text-left">
                      {card.title}
                    </span>
                    <svg className="w-5 h-5 text-accent flex-shrink-0 pr-2 sm:pr-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
