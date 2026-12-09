import ProductCardSkeleton from "./ProductCardSkeleton";

const ProductGridSkeleton = ({ count = 8 }) => {
  return (
    <div
      role="status"
      aria-label="Loading products"
      aria-busy="true"
      className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
      <span className="sr-only">Loading products...</span>
    </div>
  );
};

export default ProductGridSkeleton;