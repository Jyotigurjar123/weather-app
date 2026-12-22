
function LoadingSkeleton() {

  return (
    <div className="mt-10 animate-pulse space-y-10">

      {/* Current Weather Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        <div className="rounded-3xl border border-gray-800 bg-[#151F32] p-8 lg:col-span-2">

          <div className="h-4 w-32 rounded bg-gray-700"></div>

          <div className="mt-5 h-8 w-48 rounded bg-gray-700"></div>

          <div className="mt-10 h-20 w-40 rounded bg-gray-700"></div>

          <div className="mt-5 h-5 w-28 rounded bg-gray-700"></div>

        </div>

        <div className="space-y-6">

          <div className="h-32 rounded-3xl bg-[#151F32]"></div>

          <div className="h-32 rounded-3xl bg-[#151F32]"></div>

        </div>

      </div>

      {/* Weather Details Skeleton */}
      <div>

        <div className="h-7 w-48 rounded bg-gray-700"></div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {[1, 2, 3, 4, 5].map((item) => (

            <div
              key={item}
              className="h-32 rounded-2xl bg-[#151F32]"
            ></div>

          ))}

        </div>

      </div>

      {/* Forecast Skeleton */}
      <div>

        <div className="h-7 w-48 rounded bg-gray-700"></div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

          {[1, 2, 3, 4, 5, 6].map((item) => (

            <div
              key={item}
              className="h-36 rounded-2xl bg-[#151F32]"
            ></div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default LoadingSkeleton;
