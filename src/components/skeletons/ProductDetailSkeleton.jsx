export default function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-3">
        <div className="aspect-[3/4] shimmer-bg rounded-sm" />
        <div className="grid grid-cols-4 gap-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="aspect-square shimmer-bg rounded-sm" />
          ))}
        </div>
      </div>
      <div className="space-y-6 pt-4">
        <div className="space-y-3">
          <div className="h-3 shimmer-bg rounded w-1/4" />
          <div className="h-8 shimmer-bg rounded w-3/4" />
          <div className="h-6 shimmer-bg rounded w-1/4" />
        </div>
        <div className="h-px bg-gray-100" />
        <div className="space-y-3">
          <div className="h-4 shimmer-bg rounded w-1/3" />
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 w-16 shimmer-bg rounded-sm" />
            ))}
          </div>
        </div>
        <div className="h-14 shimmer-bg rounded-sm" />
        <div className="space-y-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-4 shimmer-bg rounded" style={{ width: `${85 - i * 10}%` }} />
          ))}
        </div>
      </div>
    </div>
  )
}
