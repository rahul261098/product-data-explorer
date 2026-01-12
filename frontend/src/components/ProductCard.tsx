import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link href={`/products/${product.id}`} className="block border p-4 rounded">
      <img src={product.imageUrl} alt={product.title} className="w-full h-48 object-cover" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
    </Link>
  );
}