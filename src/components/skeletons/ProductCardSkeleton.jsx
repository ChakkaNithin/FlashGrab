export default function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] shimmer-bg rounded-sm" />
      <div className="space-y-2 px-1">
        <div className="h-4 shimmer-bg rounded w-3/4" />
        <div className="h-3 shimmer-bg rounded w-1/3" />
        <div className="h-3 shimmer-bg rounded w-1/2" />
      </div>
    </div>
  )
}
