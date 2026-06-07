const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const items = [...Array(count)];

  if (type === 'stats') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((_, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="h-3 w-20 rounded-lg animate-shimmer" />
                <div className="h-7 w-28 rounded-lg animate-shimmer mt-3" />
                <div className="h-3 w-16 rounded-lg animate-shimmer mt-2" />
              </div>
              <div className="w-12 h-12 rounded-xl animate-shimmer" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="card p-5">
        <div className="h-5 w-32 rounded-lg animate-shimmer mb-4" />
        <div className="h-64 rounded-xl animate-shimmer" />
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-3">
        {items.map((_, i) => (
          <div key={i} className="card p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl animate-shimmer flex-shrink-0" />
            <div className="flex-1">
              <div className="h-4 w-32 rounded-lg animate-shimmer" />
              <div className="h-3 w-20 rounded-lg animate-shimmer mt-2" />
            </div>
            <div className="h-4 w-16 rounded-lg animate-shimmer" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((_, i) => (
        <div key={i} className="card p-5">
          <div className="h-4 w-3/4 rounded-lg animate-shimmer" />
          <div className="h-4 w-1/2 rounded-lg animate-shimmer mt-3" />
          <div className="h-4 w-1/3 rounded-lg animate-shimmer mt-3" />
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
