import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pageCopy, routes } from '../../data/site';
import Site from '../../site';

type Props = { params: Promise<{ page: string }> };

export function generateStaticParams() {
  return routes.map((page) => ({ page }));
}

export const dynamicParams = false;

function getRoute(slug: string) {
  const page = routes.find((route) => route === slug);
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getRoute((await params).page);
  const { title, description } = pageCopy[page];
  return { title, description, openGraph: { title, description, siteName: 'TechSpace', type: 'website' } };
}

export default async function DedicatedPage({ params }: Props) {
  return <Site initialPage={getRoute((await params).page)} />;
}
