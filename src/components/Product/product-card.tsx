import Link from "next/dist/client/link";
import { productType } from "../../lib/products";

export default function ProductCardComponent({
  id,
  title,
  description,
  slug,
  images,
}: productType) {
  return (
    <Link href={`/product/${slug}`}>
      <div className="border p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer ">
        <img src={images[0]} alt={title} className="w-full h-48 object-cover" />
        <h2 className="text-lg">{id}</h2>
        <h2 className="text-2xl">{title}</h2>
        <p className="text-lg line-clamp-3">{description}</p>
      </div>
    </Link>
  );
}
