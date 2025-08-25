import type { IPost } from './../model';
import { PostCard } from './PostCard';

export const PostList = ({ posts }: { posts: IPost[] }) => {
  return (
    <div className={'flex flex-col items-center gap-4'}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};
