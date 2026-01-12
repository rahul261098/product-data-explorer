import Link from 'next/link';
import useSWR from 'swr';
import { fetcher } from '../lib/fetcher';

export default function Home() {
  const { data } = useSWR('/api/navigation', fetcher);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Product Data Explorer</h1>
      {data?.map((nav) => (
        <Link key={nav.id} href={`/categories/${nav.slug}`} className="block p-2 border">
          {nav.title}
        </Link>
      ))}
    </div>
  );
}