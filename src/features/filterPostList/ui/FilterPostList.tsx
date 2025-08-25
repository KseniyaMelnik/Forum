import {
  getPostsThunk,
  PostCard,
  PostList,
  PostListSkeleton,
  selectIsPostsLoading,
  selectLocalPosts,
  selectPosts,
} from '@entities/post';
import { getAllUsersThunk, selectUsers } from '@entities/user';
import type { DraggableProvided, DroppableProvided, DropResult } from '@hello-pangea/dnd';
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import { useAppDispatch, useAppSelector } from '@shared/lib/hooks';
import { Select } from '@shared/ui';
import type { ChangeEvent } from 'react';
import { useEffect, useState } from 'react';

export const FilterPostList = () => {
  const dispatch = useAppDispatch();
  const posts = useAppSelector(selectPosts);
  const localPosts = useAppSelector(selectLocalPosts);
  const users = useAppSelector(selectUsers);
  const currentUser = useAppSelector((state) => state.user.account);
  const isPostsLoading = useAppSelector(selectIsPostsLoading);

  const [filterUserId, setFilterUserId] = useState<number | null>(null);
  const [orderedPosts, setOrderedPosts] = useState([...localPosts, ...posts]);

  useEffect(() => {
    dispatch(getAllUsersThunk());
    dispatch(getPostsThunk());
  }, [dispatch]);

  useEffect(() => {
    setOrderedPosts([...localPosts, ...posts]);
  }, [localPosts, posts]);

  const filteredPosts = filterUserId
    ? orderedPosts.filter((p) => p.userId === filterUserId)
    : orderedPosts;

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const newOrder = Array.from(filteredPosts);
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved);

    setOrderedPosts(newOrder);
  };

  const isAdmin = currentUser?.role === 'admin';

  return (
    <div className="flex flex-col gap-4">
      <Select
        value={filterUserId || ''}
        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
          setFilterUserId(e.target.value ? Number(e.target.value) : null)
        }
      >
        <Select.Option value="">All users</Select.Option>
        {users.map((user) => (
          <Select.Option key={user.id} value={user.id}>
            {user.username}
          </Select.Option>
        ))}
      </Select>

      {isPostsLoading && posts.length === 0 ? (
        <PostListSkeleton />
      ) : isAdmin ? (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="posts">
            {(provided: DroppableProvided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {filteredPosts.map((post, index) => (
                  <Draggable key={post.id} draggableId={post.id.toString()} index={index}>
                    {(provided: DraggableProvided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <PostCard post={post} />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <PostList posts={filteredPosts} />
      )}
      {filteredPosts.length === 0 && (
        <div className={'text-center text-lg'}>This user has no posts yet</div>
      )}
    </div>
  );
};
