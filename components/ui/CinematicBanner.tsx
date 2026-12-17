import Image from "next/image";

interface CinematicBannerProps {
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
  eager?: boolean;
}

export default function CinematicBanner({
  imageSrc = "/images/banner/cinematic-banner.webp",
  imageAlt = "LeadVero cinematic brand artwork",
  className = "",
  eager = false,
}: CinematicBannerProps) {
  return (
    <div
      className={`lv-cinematic-banner ${className}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        loading={eager ? "eager" : "lazy"}
        className="lv-cinematic-banner-media"
      />
    </div>
  );
}

