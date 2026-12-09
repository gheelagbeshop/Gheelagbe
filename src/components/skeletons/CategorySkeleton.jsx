import Skeleton from "./Skeleton";

const CategorySkeleton = ({ count = 5 }) => {
  return (
    <div
      role="status"
      aria-label="Loading categories"
      aria-busy="true"
      className="flex gap-4 overflow-hidden"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex min-w-[100px] flex-col items-center gap-3"
        >
          <Skeleton className="h-20 w-20" rounded="rounded-full" />
          <Skeleton className="h-3 w-16" rounded="rounded-full" />
        </div>
      ))}
      <span className="sr-only">Loading categories...</span>
    </div>
  );
};

export default CategorySkeleton;