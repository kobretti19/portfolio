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
    <div className='w-full h-full bg-secondary-background border border-border shadow-lg rounded-3xl flex flex-col overflow-hidden'>
      <Header title={title} tag={tag} />

      <div className='relative w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[380px]'>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          className='w-full h-full'
        >
          {validImages.map((src, idx) => (
            <SwiperSlide key={idx}>
              <Image
                src={src}
                alt={`${title}-${idx}`}
                fill
                className='object-cover rounded-2xl'
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {(description || tech || link) && (
        <div className='p-4 flex flex-col gap-3'>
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
                  className='text-xs px-2 py-0.5 rounded-full border border-border text-secondary-foreground bg-primary-background'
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
              className='text-xs font-semibold text-blue underline-offset-2 hover:underline w-fit'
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
