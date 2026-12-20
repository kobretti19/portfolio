import { FC } from 'react';
import Header from './header';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

interface FeaturedCardProps {
  title: string;
  tag: string;
  images: string[];
  description?: string;
  tech?: string[];
  link?: string;
}

const FeaturedCard: FC<FeaturedCardProps> = ({ title, tag, images, description, tech, link }) => {
  const validImages = images?.filter(Boolean) || [
    '/assets/images/placeholder.jpg',
  ];

  return (
    <div className='w-full h-full bg-secondary-background border border-border shadow-lg rounded-3xl flex flex-col overflow-hidden group'>
      <Header title={title} tag={tag} />

      <div className='relative w-full h-[220px] sm:h-[280px] lg:h-[260px] overflow-hidden'>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500 }}
          className='w-full h-full'
        >
          {validImages.map((src, idx) => (
            <SwiperSlide key={idx}>
              <Image
                src={src}
                alt={`${title}-${idx}`}
                fill
                className='object-cover transition-transform duration-500 group-hover:scale-105'
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className='absolute inset-0 bg-gradient-to-t from-secondary-background/60 via-transparent to-transparent pointer-events-none z-10' />
      </div>

      {(description || tech || link) && (
        <div className='p-4 flex flex-col gap-3 flex-1'>
          {description && (
            <p className='text-sm text-secondary-foreground leading-relaxed line-clamp-3'>
              {description}
            </p>
          )}
          {tech && tech.length > 0 && (
            <div className='flex flex-wrap gap-1.5'>
              {tech.map((t) => (
                <span
                  key={t}
                  className='text-xs px-2 py-0.5 rounded-full border border-blue-joust/25 text-blue-joust/80 bg-blue-joust/5'
                >
                  {t}
                </span>
              ))}
            </div>
          )}
          {link && (
            <a
              href={link}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => e.stopPropagation()}
              className='mt-auto text-xs font-semibold px-3 py-1.5 rounded-full border border-blue-joust/40 text-blue-joust hover:bg-blue-joust/10 transition-colors w-fit'
            >
              View live →
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default FeaturedCard;
