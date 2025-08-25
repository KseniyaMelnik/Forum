import { Card } from '@shared/ui';

interface PostListSkeletonProps {
  count?: number;
}

export const PostListSkeleton = ({ count = 5 }: PostListSkeletonProps) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {Array.from({ length: count }).map((_, idx) => (
        <Card key={idx} className="w-full animate-pulse">
          <div className="space-y-4">
            <div className="h-6 bg-gray-700 rounded w-2/3"></div>

            <div className="space-y-2">
              <div className="h-4 bg-gray-700 rounded"></div>
              <div className="h-4 bg-gray-700 rounded w-5/6"></div>
            </div>

            <div className="flex gap-2">
              <div className="h-5 w-14 bg-gray-700 rounded-full"></div>
              <div className="h-5 w-16 bg-gray-700 rounded-full"></div>
              <div className="h-5 w-12 bg-gray-700 rounded-full"></div>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <div className="h-5 w-16 bg-gray-700 rounded"></div>
                <div className="h-5 w-20 bg-gray-700 rounded"></div>
              </div>
              <div className="h-5 w-20 bg-gray-700 rounded"></div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};
