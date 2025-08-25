import { Layout } from '@app/layout';
import { AdminRoute, GuestRoute, ProtectedRoute } from '@app/router/guards';
import { CreatePostPage } from '@pages/createPostPage';
import { EditUsersPage } from '@pages/editUsersPage';
import { FavoritesPage } from '@pages/favoritesPage';
import { HomePage } from '@pages/home';
import { NotFoundPage } from '@pages/notFoundPage';
import { PostDetailsPage } from '@pages/postDetailsPage';
import { ProfilePage } from '@pages/profilePage';
import { SignInPage } from '@pages/signInPage';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      // Public
      { path: '/', element: <HomePage /> },
      { path: 'post/:id', element: <PostDetailsPage /> },

      // Protected
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'create-post', element: <CreatePostPage /> },
          { path: 'favorites', element: <FavoritesPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },

      // Admin
      {
        element: <AdminRoute />,
        children: [{ path: 'edit-users', element: <EditUsersPage /> }],
      },

      // Guest-only
      {
        element: <GuestRoute />,
        children: [{ path: 'sign-in', element: <SignInPage /> }],
      },

      // 404
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
