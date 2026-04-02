export default function ProductCard({ item }) {
  return (
    <div className="news-card reveal ">
      {/* Image */}
      <div className="w-full overflow-hidden bg-[#e9f1f7]">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-100% object-cover"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x200/e9f1f7/0e165d?text=${encodeURIComponent(item.category)}`;
          }}
        />
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h5 className="text-[#0e165d] font-bold text-base mb-3 leading-snug">
          {item.title}
        </h5>

        {/* Info */}
        <div className="flex flex-wrap gap-3 text-xs text-[#0e165d] mt-auto mb-3">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0e165d] inline-block" />
            {item.author}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0e165d] inline-block" />
            {item.date}
          </span>
        </div>

        {/* Chips */}
        {item.chips && item.chips.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.chips.map((chip) => (
              <span key={chip} className="news-chip">{chip}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
