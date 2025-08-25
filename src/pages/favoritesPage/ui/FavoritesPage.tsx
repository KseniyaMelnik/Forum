import { PostList, selectFavorites } from '@entities/post';
import { useAppSelector } from '@shared/lib/hooks';
import { Button, Card } from '@shared/ui';
import { Link } from 'react-router-dom';

export const FavoritesPage = () => {
  const posts = useAppSelector(selectFavorites);

  if (posts.length === 0) {
    return (
      <div className="max-w-3xl w-full mx-auto">
        <Card className="w-full text-center space-y-4 bg-gray-900">
          <h2 className="text-2xl font-semibold">No favorites yet</h2>
          <p className="text-gray-300">
            You haven’t added any posts to favorites. Explore posts and add some!
          </p>
          <div className="flex items-center justify-center">
            <Link to="/">
              <Button variant="secondary">Go to Home</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl w-full mx-auto">
      <PostList posts={posts} />
    </div>
  );
};
