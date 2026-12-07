const endPoints = {
  signUp: "users/",
  login: "auth/tokens",
  getUser: (userId) => `users/${userId}`,
  createPost: "posts/",
  getPost: (postId) => `posts/${postId}`,
  getAllPosts: "posts/",
  likePost: (postId) => `posts/${postId}/like`,
  publishPost: (postId) => `posts/${postId}/publish`,
  updatePost: (postId) => `posts/${postId}`,
  deletePost: (postId) => `posts/${postId}`,
  getUserPost: (userId) => `users/${userId}/posts`,
  updateUser: (userId) => `users/${userId}`,
  createComment: (postId) => `posts/${postId}/comments/`,
  getPostComments: (postId) => `posts/${postId}/comments`,
  updateComment: (commentId) => `comments/ ${commentId}`,
  likeComment: (commentId) => `comments/${commentId}/like`,
  unLikeComment: (commentId) => `comments/${commentId}/unLike`,
};

export default endPoints;
