import { notFound } from "next/navigation";
export default async function DetailProduct({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const sigleProduct = await fetch(`${BASE_URL}/api/v1/products/slug/${slug}`);
  if (!sigleProduct.ok) {
    notFound();
  }
  const product = await sigleProduct.json();
  console.log("single product : ", product);

  return (
    <div className="bg-white w-2xl  rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer ">
      <img
        src={product.images[0]}
        alt={product.title}
        className="w-full h-1xl object-cover"
      />

      <div className="p-4 space-y-2">
        <h2 className="text-sm text-gray-500">ID: {product.id}</h2>

        <h2 className="text-xl font-semibold text-gray-800 line-clamp-1">
          {product.title}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-3">
          {product.description}
        </p>
      </div>
    </div>
  );
}
