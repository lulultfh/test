const RatingBadge = ({ rating }) => (
  <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded flex items-center gap-1">
    ⭐ {rating}
  </span>
);

export default RatingBadge;