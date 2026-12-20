import { FaDownload } from 'react-icons/fa';
import Card from '../ui/card';
import Image from 'next/image';
import Button from '../ui/button';
import Socials from '../ui/social';
import { signatureImg } from '@/data/index';

export default function ResumeCard() {
  return (
    <Card className='md:h-full'>
      <p className=’text-sm text-secondary-foreground leading-relaxed’>
        Full-stack developer & data analyst based in Switzerland. Open to
        remote and on-site opportunities in web development, BI, or software
        engineering.
      </p>
      {/* { Signature} */}
      <div>
        <Image src={signatureImg} alt='Petroski Martin' />
      </div>
      {/* { Social and resume btn.} */}
      <div className='flex items-center justify-between md:absolute md:bottom-6 md:left-6 md:w-[calc(100%-48px)]'>
        {/* { Socials} */}
        <Socials />
        <div className='flex justify-between space-x-2'>
          <a href='/cv.pdf' target='_blank' rel='noopener noreferrer'>
            <Button>
              <FaDownload />
              Resume
            </Button>
          </a>
          <a href='/Cert_Martin.pdf' target='_blank' rel='noopener noreferrer'>
            <Button>
              <FaDownload />
              Certifications
            </Button>
          </a>
        </div>
      </div>
    </Card>
  );
}
