import { Card } from '@shared/ui';
import { FaEye, FaThumbsDown, FaThumbsUp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import type { IPost } from './../model';

interface PostCardProps {
  post: IPost;
}

export const PostCard = ({ post }: PostCardProps) => {
  return (
    <Link to={`/post/${post.id}`} className="group w-full">
      <Card className="bg-gray-900 transition-all border-gray-700 hover:border-gray-600 hover:shadow-xl">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight group-hover:text-indigo-400 transition-colors">
            {post.title}
          </h3>

          <p className="text-gray-300 leading-relaxed line-clamp-3">{post.body}</p>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-200 hover:border-gray-600 transition"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
            <div className="flex gap-2 sm:gap-3 text-gray-300">
              <span className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-gray-800 border border-gray-700">
                <FaThumbsUp className="text-gray-400" />
                <span>{post.reactions.likes}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-2 py-1 rounded-lg bg-gray-800 border border-gray-700">
                <FaThumbsDown className="text-gray-400" />
                <span>{post.reactions.dislikes}</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-2 px-2 py-1 rounded-lg text-gray-300 bg-gray-800 border border-gray-700">
              <FaEye className="text-gray-400" />
              <span>{post.views}</span>
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};
