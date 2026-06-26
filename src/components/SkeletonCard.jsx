const SkeletonCard = () => {
  return (
    <div className="border rounded-xl p-4 animate-pulse">
      <div className="h-40 bg-gray-300 rounded-lg"></div>
      <div className="h-4 bg-gray-300 mt-4 w-3/4 rounded"></div>
      <div className="h-4 bg-gray-300 mt-2 w-1/2 rounded"></div>
      <div className="h-5 bg-gray-300 mt-4 w-1/4 rounded"></div>
    </div>
  );
};

export default SkeletonCard;