const SkeletonCard = () => (
  <div className="rounded-2xl overflow-hidden bg-white dark:bg-dark-700 shadow-card animate-pulse">
    {/* Poster skeleton */}
    <div className="aspect-[2/3] skeleton" />
    {/* Info skeleton */}
    <div className="p-3 space-y-2">
      <div className="skeleton h-3.5 w-4/5 rounded-md" />
      <div className="skeleton h-3 w-1/2 rounded-md" />
    </div>
  </div>
);

export default SkeletonCard;
