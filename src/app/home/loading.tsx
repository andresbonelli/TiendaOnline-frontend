export default function Loading() {
    return (
      <div className="flex flex-col min-h-screen sm:mt-[135px] mt-[150px] animate-pulse">
        {/* Carousel skeleton */}
        <div className="w-full h-[300px] bg-gray-200 rounded" />
  
        <div className="flex flex-col 2xl:px-80 xl:px-60 lg:px-40 md:px-20 px-3 mb-5 gap-8 mt-8">
          {/* Product grid skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-60 bg-gray-200 rounded-lg" />
            ))}
          </div>
  
          {/* Billboard skeleton */}
          <div className="w-full h-40 bg-gray-200 rounded-lg" />
  
          {/* Carousel section skeleton */}
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="min-w-[200px] h-60 bg-gray-200 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }