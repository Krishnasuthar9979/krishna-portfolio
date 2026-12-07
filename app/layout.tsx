import type { Metadata } from 'next';
// @ts-expect-error Next.js processes global stylesheets at build time.
import './globals.css';

export const metadata: Metadata = {
  title: 'Krishna Suthar | Full Stack Developer',
  description: 'Portfolio of Krishna Suthar — Full Stack Developer building ERP/HRMS applications, scalable web solutions and exploring AI integration.',
  keywords: ['Krishna Suthar', 'Full Stack Developer', 'React Developer', 'Node.js Developer', 'Ahmedabad'],
  openGraph: { title: 'Krishna Suthar | Full Stack Developer', description: 'Building useful web experiences with React, Node.js and modern technologies.', type: 'website' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
