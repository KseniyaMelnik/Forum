export const selectPosts = (state: RootState) => state.post.posts;
export const selectCurrentPost = (state: RootState) => state.post.currentPost;
export const selectIsCurrentPostLoading = (state: RootState) => state.post.isCurrentPostLoading;
export const selectFavorites = (state: RootState) => state.post.favorites;
export const selectUserReactions = (state: RootState) => state.post.userReactions;
export const selectLocalPosts = (state: RootState) => state.post.localPosts;
export const selectIsPostsLoading = (state: RootState) => state.post.isPostsLoading;
