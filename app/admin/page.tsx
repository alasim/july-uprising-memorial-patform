"use client";

import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col p-6 gap-4 shadow-sm">
        <h2 className="text-xl font-bold mb-6">Admin</h2>
        <nav className="flex flex-col gap-2">
          <Link
            href="/admin"
            className="font-medium text-blue-700 hover:underline"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/people"
            className="text-gray-700 hover:text-blue-700"
          >
            People
          </Link>
          <Link
            href="/admin/stories"
            className="text-gray-700 hover:text-blue-700"
          >
            Stories
          </Link>
          <Link
            href="/admin/submissions"
            className="text-gray-700 hover:text-blue-700"
          >
            Submissions
          </Link>
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <span className="text-gray-500 text-sm">Welcome, Admin</span>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <span className="text-3xl font-bold text-blue-700 mb-2">123</span>
            <span className="text-gray-600">People</span>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <span className="text-3xl font-bold text-orange-600 mb-2">45</span>
            <span className="text-gray-600">Stories</span>
          </div>
          <div className="bg-white rounded-lg shadow p-6 flex flex-col items-center">
            <span className="text-3xl font-bold text-green-600 mb-2">8</span>
            <span className="text-gray-600">Pending Submissions</span>
          </div>
        </section>
        <section>
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="bg-white rounded-lg shadow p-6 text-gray-500 text-center">
            <p>No recent activity yet.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
