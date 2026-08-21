import Image from "next/image";
import type { Product } from "@/lib/products";

type ProductImageProps = {
  product: Pick<Product, "name" | "tone" | "image">;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ProductImage({
  product,
  className = "",
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority = false,
}: ProductImageProps) {
  if (product.image) {
    return (
      <div className={`relative overflow-hidden bg-surface-soft ${className}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-center transition duration-300 group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-end justify-center ${className}`}
      style={{
        background: `linear-gradient(180deg, #ffffff 0%, ${product.tone}22 55%, ${product.tone}44)`,
      }}
    >
      <div
        className="mb-3 h-[70%] w-14 max-h-28 rounded-t-[1.4rem] rounded-b-md shadow-lg ring-1 ring-black/10"
        style={{
          background: `linear-gradient(180deg, ${product.tone}bb, ${product.tone})`,
        }}
      />
    </div>
  );
}
