import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

export default function AppLayout() {
  return (
    <div className="flex min-h-screen bg-bg text-ink max-md:flex-col">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col gap-6 px-10 py-8 max-md:px-4 max-md:py-6">
        <Outlet />
      </main>
    </div>
  )
}
