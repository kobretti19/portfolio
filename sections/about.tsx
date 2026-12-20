'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import BackgroundCard from '@/components/cards/background';
import CertificationsCard from '@/components/cards/certifications';
import EducationCard from '@/components/cards/education';
import ExperienceCard from '@/components/cards/experience';
import MeCard from '@/components/cards/me';
import ProjectsCard from '@/components/cards/Projects';
import ResumeCard from '@/components/cards/resume';
import StackCard from '@/components/cards/stack';
import Heading from '@/components/heading/heading';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const BentoItem = ({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => (
  <motion.div variants={itemVariants} className={className} id={id}>
    {children}
  </motion.div>
);

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div className='pt-24 px-3 lg:px-8 scroll-mt-8' id='about'>
      <Heading number='02' title_1='About' title_2='Me' />

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial='hidden'
        animate={isInView ? 'show' : 'hidden'}
        className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-8'
      >
        {/* Row 1: Me + Background + Resume */}
        <BentoItem>
          <MeCard />
        </BentoItem>
        <BentoItem id='background'>
          <BackgroundCard />
        </BentoItem>
        <BentoItem>
          <ResumeCard />
        </BentoItem>

        {/* Row 2: Stack full width */}
        <BentoItem className='md:col-span-2 lg:col-span-3' id='stack'>
          <StackCard />
        </BentoItem>

        {/* Row 3: Experience + Education equal side by side */}
        <BentoItem className='lg:col-span-3 md:col-span-2'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 h-full items-stretch'>
            <div id='experience' className='h-full'>
              <ExperienceCard />
            </div>
            <div id='education' className='h-full'>
              <EducationCard />
            </div>
          </div>
        </BentoItem>

        {/* Row 4: Certifications (2/3) + Projects (1/3) */}
        <BentoItem className='md:col-span-1 lg:col-span-2' id='certifications'>
          <CertificationsCard />
        </BentoItem>
        <BentoItem id='projects'>
          <ProjectsCard />
        </BentoItem>
      </motion.div>
    </div>
  );
};

export default AboutSection;
