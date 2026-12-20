import { cn } from '@/lib/utils';
import { FC, ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

const Card: FC<CardProps> = ({ title, children, className }) => {
  return (
    <div
      className={cn(
        'relative bg-primary-background w-full h-fit rounded-2xl border border-border p-6 text-primary-foreground overflow-hidden',
        'transition-all duration-300 ease-out',
        'hover:border-blue-joust/25 hover:shadow-blue-glow',
        className
      )}
    >
      <div className='flex flex-col gap-y-6'>
        {title && (
          <p className='font-pixel uppercase text-lg'>{title}</p>
        )}
        {children}
      </div>
    </div>
  );
};

export default Card;
