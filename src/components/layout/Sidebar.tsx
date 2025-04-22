import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon,
  ChartBarIcon,
  ClipboardDocumentListIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Dashboard', href: '/dashboard', icon: ChartBarIcon },
    { name: 'Meal Plans', href: '/meals', icon: ClipboardDocumentListIcon },
    { name: 'Health Goals', href: '/goals', icon: HeartIcon },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen">
      <div className="flex items-center justify-center h-16 border-b border-gray-700">
        <h2 className="text-xl font-semibold">Nutrition App</h2>
      </div>
      <nav className="mt-5 px-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-colors duration-200 ${
                isActive
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <item.icon className={`h-6 w-6 mr-3 ${isActive ? 'text-blue-500' : ''}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar; 