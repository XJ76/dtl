import Image from "next/image"

interface PageHeroProps {
  title: string
  description: string
  image: string
  imageAlt: string
  badge?: string
}

export default function PageHero({ title, description, image, imageAlt, badge }: PageHeroProps) {
  return (
    <section className="relative pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/90 via-[#0f172a]/80 to-[#0f172a]/70" />
      </div>
      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {badge && (
            <span className="inline-block bg-primary text-primary-foreground text-xs font-semibold tracking-[0.2em] uppercase px-5 py-2 rounded-full mb-6">
              {badge}
            </span>
          )}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-[1.1] text-white">
            {title}
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}
