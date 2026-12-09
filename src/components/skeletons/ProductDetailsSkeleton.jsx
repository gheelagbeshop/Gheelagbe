import Skeleton from "./Skeleton";

const ProductDetailsSkeleton = () => {
  return (
    <div
      role="status"
      aria-label="Loading product details"
      aria-busy="true"
      className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-2 md:gap-12"
    >
      {/* Image section */}
      <div className="space-y-4">
        <Skeleton className="aspect-square w-full" rounded="rounded-2xl" />

        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="aspect-square w-full" />
          ))}
        </div>
      </div>

      {/* Details section */}
      <div className="space-y-5">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-9 w-4/5" />
        <Skeleton className="h-5 w-1/3" />

        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        <Skeleton className="h-12 w-2/5" />

        <Skeleton className="h-12 w-full" rounded="rounded-full" />

        <div className="space-y-3 border-t border-[#E8E4D9] pt-5">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>

      <span className="sr-only">Loading product details...</span>
    </div>
  );
};

export default ProductDetailsSkeleton;