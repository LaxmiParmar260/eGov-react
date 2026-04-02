export default function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-[#edf3f9] flex flex-col h-full">
      {/* Image placeholder */}
      <div className="skeleton w-full h-48" />

      {/* Body */}
      <div className="p-5 flex flex-col gap-3">
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
        <div className="skeleton h-3 w-1/2 rounded mt-2" />
        <div className="flex gap-2 mt-2">
          <div className="skeleton h-6 w-16 rounded-lg" />
          <div className="skeleton h-6 w-16 rounded-lg" />
          <div className="skeleton h-6 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
