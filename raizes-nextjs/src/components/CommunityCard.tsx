import Image from 'next/image';
import Link from 'next/link';

interface CommunityCardProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  reverse?: boolean;
}

export default function CommunityCard({
  title,
  description,
  imageSrc,
  imageAlt,
  href,
  reverse = false,
}: CommunityCardProps) {
  return (
    <div
      className={`flex flex-col md:flex-row items-center gap-8 bg-white dark:bg-dark-card rounded-2xl shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300 p-6 max-w-4xl mx-auto
        ${reverse ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Image */}
      <div className="w-full md:w-2/5 h-60 relative rounded-xl overflow-hidden shrink-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Text */}
      <div className="flex-1 text-center md:text-left">
        <h3 className="font-serif text-2xl font-semibold text-primary dark:text-secondary mb-3">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-dark-muted text-sm leading-relaxed mb-5">
          {description}
        </p>
        <Link
          href={href}
          className="inline-block bg-primary text-white text-sm font-medium px-6 py-2.5 rounded-lg hover:bg-secondary hover:text-primary transition-all duration-200"
        >
          Saiba mais da história
        </Link>
      </div>
    </div>
  );
}
