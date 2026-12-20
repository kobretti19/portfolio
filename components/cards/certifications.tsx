import Link from 'next/link';
import Card from '../ui/card';
import { FiArrowUpRight } from 'react-icons/fi';

export default function CertificationsCard() {
  return (
    <Card title='Certifications' className='h-full'>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1'>
        {certificationsData.map((cert, i) => (
          <div
            key={i}
            className='flex flex-col gap-1 p-3 rounded-xl bg-primary-background/40 border border-border hover:border-blue-joust/25 transition-colors group'
          >
            <span className='text-xs text-blue-joust/70 font-pixel'>{cert.date}</span>
            <p className='text-sm font-medium text-primary-foreground leading-snug'>{cert.title}</p>
            <div className='flex items-center gap-1 mt-auto pt-1'>
              <p className='text-xs text-secondary-foreground'>{cert.subTitle}</p>
              {cert.link && (
                <Link href={cert.link} target='_blank' onClick={(e) => e.stopPropagation()}>
                  <FiArrowUpRight className='text-blue-joust/70 hover:text-blue-joust transition-colors flex-shrink-0' />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

const certificationsData = [
  {
    date: '2014 - 2015',
    title: 'CCNA Exploration: Routing Protocols and Concepts',
    subTitle: 'University St. Kliment Ohridski - Bitola',
    link: 'Cisco_Certificate_Routing_Protocols_and_Concepts.pdf',
  },
  {
    date: '2014 - 2015',
    title: 'CCNA Exploration: Network Fundamentals',
    subTitle: 'University St. Kliment Ohridski - Bitola',
    link: 'Cisco_Certificate_Network.pdf',
  },
  {
    date: '2024 - 2025',
    title: 'JavaScript Web Application Developer',
    subTitle: 'Javascript Academy Skopje',
  },
  {
    date: '2024 - 2025',
    title: 'Practical Linux Command Line 2.0',
    subTitle: 'Udemy',
    link: 'https://www.udemy.com/certificate/UC-944bfc3d-e35a-49ed-9e27-ae8b07ac145b/',
  },
  {
    date: '2025',
    title: 'Query and modify data with Transact-SQL',
    subTitle: 'Semos Academy Skopje',
    link: 'SQL_ Microsoft Learn.pdf',
  },
  {
    date: '2025',
    title: 'The Ultimate MySQL Bootcamp',
    subTitle: 'Udemy',
    link: 'https://www.udemy.com/certificate/UC-dd46be57-c3c9-4352-b1a3-7a1fce89fdf3/',
  },
  {
    date: '2025',
    title: 'Excel BI: Power Query & DAX',
    subTitle: 'Udemy',
    link: 'https://www.udemy.com/certificate/UC-73912a56-f881-43a4-9510-4f9f1c712639/',
  },
  {
    date: '2025',
    title: 'Analyzing Data with Excel and Essential Statistics',
    subTitle: 'Semos Education',
    link: 'Excel 2025.pdf',
  },
  {
    date: '2025',
    title: 'Microsoft Power BI Desktop for Business Intelligence',
    subTitle: 'Udemy',
    link: 'https://www.udemy.com/certificate/UC-9aabee0d-e50f-4dd4-95ce-811983945964/',
  },
  {
    date: '2025',
    title: 'PL-300: Design and manage analytics solutions with Power BI',
    subTitle: 'Semos Education',
    link: 'Martin Petroski- certificate PowerBI.pdf',
  },
];
