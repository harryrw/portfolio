import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import { ResumeView } from '@/components/resume-view';

export const metadata: Metadata = {
  title: siteConfig.pages.about.title,
  description: siteConfig.pages.about.description,
};

export default function AboutPage() {
  return <ResumeView />;
}
