import { useAuth } from '../../context/AuthContext';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  analytics: 'Analytics',
  settings:  'Settings',
};

export default function Topbar({ onMenuOpen, activePage }) {
  const { user } = useAuth();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <header className="h-16 bg-white/80 backdrop-blur border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-20">
      {/* Hamburger – mobile only */}
      <button
        id="sidebar-toggle"
        onClick={onMenuOpen}
        className="lg:hidden p-2 -ml-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors"
        aria-label="Open menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      {/* Page title */}
      <div className="hidden lg:block">
        <h1 className="text-lg font-semibold text-gray-900">{PAGE_TITLES[activePage] || 'Dashboard'}</h1>
        <p className="text-xs text-gray-400">{today}</p>
      </div>

      {/* Mobile greeting */}
      <div className="lg:hidden flex-1">
        <p className="text-sm font-semibold text-gray-800">{greeting}, {user?.name?.split(' ')[0]} 👋</p>
      </div>

      <div className="ml-auto flex items-center gap-3">
        {/* Desktop greeting */}
        <span className="hidden lg:block text-sm text-gray-500">
          {greeting}, <span className="font-medium text-gray-800">{user?.name?.split(' ')[0]}</span> 👋
        </span>

        {/* Bell */}
        <button className="relative p-2 rounded-xl hover:bg-gray-100 text-gray-500 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
          </svg>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:bg-primary-700 transition-colors">
          {initials}
        </div>
      </div>
    </header>
  );
}
