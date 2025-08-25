import { Card } from '@shared/ui';

export const PostDetailsSkeleton = () => {
  return (
    <Card className={'max-w-xl bg-gray-900 space-y-6 animate-pulse'}>
      <div className="flex justify-between items-start">
        <div className="h-8 bg-gray-700 rounded w-2/3" />
        <div className="h-8 w-24 bg-gray-700 rounded" />
      </div>

      <div className="space-y-2">
        <div className="h-4 bg-gray-700 rounded" />
        <div className="h-4 bg-gray-700 rounded w-5/6" />
        <div className="h-4 bg-gray-700 rounded w-4/6" />
      </div>

      <div className="flex gap-2">
        <div className="h-6 w-16 bg-gray-700 rounded-full" />
        <div className="h-6 w-20 bg-gray-700 rounded-full" />
        <div className="h-6 w-12 bg-gray-700 rounded-full" />
      </div>

      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          <div className="h-6 w-20 bg-gray-700 rounded" />
          <div className="h-6 w-24 bg-gray-700 rounded" />
        </div>
        <div className="h-6 w-28 bg-gray-700 rounded" />
      </div>

      <div className="space-y-3">
        <div className="h-5 bg-gray-700 rounded w-28" />
        <div className="h-10 bg-gray-700 rounded" />
        <div className="h-8 bg-gray-700 rounded w-24" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-1/4 bg-gray-700 rounded" />
            <div className="h-4 w-5/6 bg-gray-700 rounded" />
          </div>
        ))}
      </div>
    </Card>
  );
};
