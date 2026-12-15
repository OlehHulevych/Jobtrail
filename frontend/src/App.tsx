import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import RequireAuth from './components/RequireAuth'
import AppLayout from './layouts/AppLayout'
import ApplicationDetailPage from './pages/ApplicationDetailPage'
import BoardPage from './pages/BoardPage'
import CvPage from './pages/CvPage'
import GithubCallbackPage from './pages/GithubCallbackPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/auth/github/callback', element: <GithubCallbackPage /> },
  { path: '*', element: <NotFoundPage /> },
  {
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { path: '/', element: <Navigate to="/board" replace /> },
      { path: '/board', element: <BoardPage /> },
      { path: '/applications/:id', element: <ApplicationDetailPage /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/cv', element: <CvPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
