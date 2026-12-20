import { motion } from 'framer-motion';
import { menuSlide } from './animation';
import Curve from './curve';
import Profile from '@/components/ui/profile';
import NavLink from './nav-link';
import Link from 'next/link';
import MenuCard from './menu-card';

export default function FullScreenMenu({ close }: { close: () => void }) {
  return (
    <motion.div
      variants={menuSlide}
      initial='initial'
      animate='enter'
      exit='exit'
      className='h-screen w-full bg-black fixed top-0 right-0 text-primary-foreground z-40 font-oswald'
    >
      <div className='relative w-full pl-[5%]'>
        <div className='absolute top-8'>
          <Profile />
        </div>
      </div>

      <div className='absolute bottom-32 w-full lg:px-[5%]'>
        <div
          className='grid relative'
          style={{ gridTemplateColumns: '1fr 500px' }}
        >
          <div className='pl-4 flex flex-col justify-end'>
            {navItems.map((item, index) => (
              <NavLink
                key={index}
                data={{ ...item, index }}
                onClick={close}
              />
            ))}
          </div>
          <MenuCard close={close} />
        </div>
      </div>

      <div className='w-[95%] pl-[5%] absolute bottom-8'>
        <div className='flex flex-wrap items-center justify-between text-sm uppercase text-white/60'>
          <div className='flex items-center gap-2'>
            <span className='w-1.5 h-1.5 rounded-full bg-green-benzol inline-block' />
            <span>Available for work</span>
          </div>
          <div className='flex items-center gap-6'>
            <Link
              href='https://www.linkedin.com/in/martin-petroski-543443336/'
              target='_blank'
              className='hover:text-white transition-colors'
            >
              LinkedIn
            </Link>
            <Link
              href='https://github.com/kobretti19'
              target='_blank'
              className='hover:text-white transition-colors'
            >
              GitHub
            </Link>
            <Link
              href='https://www.instagram.com/martin.petroski/'
              target='_blank'
              className='hover:text-white transition-colors'
            >
              Instagram
            </Link>
          </div>
          <div>©2026</div>
        </div>
      </div>

      <Curve />
    </motion.div>
  );
}

const navItems = [
  { title: 'Home', href: '#home' },
  { title: 'Featured', href: '#featured' },
  { title: 'About', href: '#about' },
  { title: 'Stack', href: '#stack' },
  { title: 'Contact', href: '#contact' },
];
