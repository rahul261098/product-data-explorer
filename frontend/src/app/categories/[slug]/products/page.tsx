import { useState } from 'react';
import useSWR from 'swr';
import { useRouter } from 'next/router';
import { fetcher } from '../../../lib/fetcher';
import ProductCard from '../../../components/ProductCard';
import Skeleton from '../../../components/Skeleton';

export default function ProductGrid() {
  const router = useRouter();
  const { slug } = router.query;
  const [search, setSearch] = useState('');
  const { data, error } = useSWR(`/api/products/categories/${slug}?page=1&limit=20&search=${search}`, fetcher);

  if (error) return <div>Error</div>;
  if (!data) return <Skeleton />;

  return (
    <div className="container mx-auto p-4">
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full"
      />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {data.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}