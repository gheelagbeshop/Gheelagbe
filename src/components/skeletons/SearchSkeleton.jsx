import Skeleton from "./Skeleton";

const SearchSkeleton = ({ count = 4 }) => {
  return (
    <div
      role="status"
      aria-label="Loading search results"
      aria-busy="true"
      className="space-y-4"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 shrink-0" rounded="rounded-xl" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-1/4" />
          </div>
        </div>
      ))}

      <span className="sr-only">Loading search results...</span>
    </div>
  );
};

export default SearchSkeleton;