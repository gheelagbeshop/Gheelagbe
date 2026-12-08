const Skeleton = ({ className = "", rounded = "rounded-lg" }) => {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer ${rounded} ${className}`}
    />
  );
};

export default Skeleton;