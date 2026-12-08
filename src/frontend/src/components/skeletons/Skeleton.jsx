
export const Skeleton = ({ className = "" }) => (
  <div aria-hidden="true" className={`rounded-md bg-white/10 animate-pulse ${className}`} />
);

export const SkeletonList = ({ count = 6, children }) =>
  Array.from({ length: count }).map((_, i) => <div key={i} className="contents">{children}</div>);

export const CardSkeleton = ({ width = "w-40" }) => (
  <div aria-hidden="true" className={`${width} p-3 flex flex-col gap-2 shrink-0`}>
    <Skeleton className="w-full aspect-square" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

export const ArtistSkeleton = () => (
  <div aria-hidden="true" className="w-32 sm:w-36 lg:w-42 p-3 flex flex-col gap-2 shrink-0">
    <Skeleton className="w-full aspect-square rounded-full!" />
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-3 w-1/3" />
  </div>
);

export const RecentSkeleton = () => (
  <div aria-hidden="true" className="w-full h-full flex items-center gap-4 rounded-md bg-white/5 overflow-hidden">
    <Skeleton className="h-full aspect-square rounded-none!" />
    <Skeleton className="h-4 w-1/2" />
  </div>
);

export const TrackRowSkeleton = () => (
  <div aria-hidden="true" className="w-full flex items-center px-2 py-2">
    <div className="w-8 shrink-0 md:w-[5%]">
      <Skeleton className="h-4 w-4" />
    </div>
    <div className="flex-1 min-w-0 md:flex-none md:w-[50%] flex gap-3 items-center">
      <Skeleton className="w-12 h-12 shrink-0" />
      <div className="flex flex-col gap-2 w-full">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
    <div className="hidden md:block md:w-[25%] pr-3">
      <Skeleton className="h-3 w-2/3" />
    </div>
    <div className="hidden md:block md:w-[10%]">
      <Skeleton className="h-3 w-10" />
    </div>
    <div className="shrink-0 pl-3 md:pl-0 md:shrink md:w-[10%] flex justify-end gap-3">
      <Skeleton className="h-5 w-5 rounded-full!" />
      <Skeleton className="h-5 w-5 rounded-full!" />
    </div>
  </div>
);

export const SearchRowSkeleton = () => (
  <div aria-hidden="true" className="flex items-center gap-3 p-2">
    <Skeleton className="w-12 h-12 shrink-0" />
    <div className="flex flex-col gap-2 flex-1">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/4" />
    </div>
    <Skeleton className="h-8 w-24 rounded-full!" />
  </div>
);

export const CollectionHeaderSkeleton = () => (
  <div aria-hidden="true" className="flex flex-col sm:flex-row items-center sm:items-stretch gap-4 sm:gap-0 w-full">
    <Skeleton className="h-40 sm:h-32 md:h-38 lg:h-44 aspect-square shrink-0 rounded-lg!" />
    <div className="flex flex-col justify-center items-center sm:items-start gap-3 sm:px-5 w-full">
      <Skeleton className="h-4 w-20" />
      <Skeleton className="h-12 w-3/4 max-w-md" />
      <Skeleton className="h-4 w-1/2 max-w-xs" />
    </div>
  </div>
);

export const ControlsSkeleton = () => (
  <div aria-hidden="true" className="flex gap-5 items-center">
    <Skeleton className="h-14 w-14 rounded-full!" />
    <Skeleton className="h-8 w-8 rounded-full!" />
    <Skeleton className="h-9 w-44 rounded-full!" />
  </div>
);
