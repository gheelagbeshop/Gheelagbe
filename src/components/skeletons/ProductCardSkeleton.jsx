import Skeleton from "./Skeleton";

const ProductCardSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8E4D9] bg-white p-3 sm:p-4">
      {/* Product image */}
      <Skeleton className="aspect-square w-full" rounded="rounded-xl" />

      <div className="space-y-3 pt-4">
        {/* Category */}
        <Skeleton className="h-3 w-1/3" rounded="rounded-full" />

        {/* Product name */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        {/* Rating */}
        <Skeleton className="h-3 w-1/2" />

        {/* Price and button */}
        <div className="flex items-center justify-between gap-3 pt-2">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-10 w-1/2" rounded="rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;