import { productType } from "../../lib/products";

export default function ProductCardComponent({
  id,
  title,
  description,
}: productType) {
  return (
    <div className="border p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer ">
      <h2 className="text-lg">{id}</h2>
      <h2 className="text-2xl">{title}</h2>
      <p className="text-lg line-clamp-3">{description}</p>
    </div>
  );
}
