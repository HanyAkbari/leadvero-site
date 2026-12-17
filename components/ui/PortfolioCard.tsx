import Image from "next/image";
import Button from "@/components/ui/Button";

type PortfolioCardProps = {
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
  href: string;
  className?: string;
};

export default function PortfolioCard({
  image,
  imageAlt,
  category,
  title,
  description,
  href,
  className = "",
}: PortfolioCardProps) {
  return (
    <article className={`lv-portfolio-card ${className}`}>

      <div className="lv-portfolio-card-image">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="lv-portfolio-card-content">

        <div className="lv-portfolio-card-text">

          <p className="lv-portfolio-category">
            {category}
          </p>

          <h3 className="lv-card-title">
            {title}
          </h3>

          <p className="lv-card-description">
            {description}
          </p>

        </div>

        <div className="lv-portfolio-card-action">
          <Button variant="text" href={href}>
            View Project
            <span className="sr-only">: {title}</span>
          </Button>
        </div>

      </div>

    </article>
  );
}
