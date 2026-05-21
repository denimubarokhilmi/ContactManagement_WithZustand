import { Link, Outlet } from "react-router";

export default function DashboardLayout() {
  return (
    <>
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 min-h-screen flex flex-col">
        <header className="bg-gradient shadow-lg">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link
              to="/dashboard/contacts"
              className="flex items-center hover:opacity-90 transition-opacity duration-200"
            >
              <i className="fas fa-address-book text-white text-2xl mr-3"></i>
              <div className="text-white font-bold text-xl">
                Contact Management
              </div>
            </Link>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8 flex-grow">
          <Outlet />

          <div className="mt-10 mb-6 text-center text-gray-400 text-sm animate-fade-in">
            <p>© 2025 Contact Management. All rights reserved.</p>
          </div>
        </main>
      </div>
    </>
  );
}
