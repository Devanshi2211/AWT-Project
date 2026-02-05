// Sidebar Component
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

interface User {
  role: 'ADMIN' | 'USER';
}

interface NavItem {
  name: string;
  href: string;
  icon: string;
  roles?: ('ADMIN' | 'USER')[];
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: '📊', roles: ['ADMIN', 'USER'] },
  { name: 'Expenses', href: '/expenses', icon: '💰', roles: ['ADMIN', 'USER'] },
  { name: 'Incomes', href: '/incomes', icon: '💵', roles: ['ADMIN', 'USER'] },
  { name: 'Categories', href: '/categories', icon: '📁', roles: ['ADMIN', 'USER'] },
  { name: 'Projects', href: '/projects', icon: '📋', roles: ['ADMIN', 'USER'] },
  { name: 'Reports', href: '/reports', icon: '📈', roles: ['ADMIN', 'USER'] },
  { name: 'Users', href: '/users', icon: '👥', roles: ['ADMIN'] },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        }
      })
      .catch(() => { });
  }, []);

  const filteredNavigation = navigation.filter(
    (item) => !item.roles || item.roles.includes(user?.role || 'USER')
  );

  return (
    <aside className="w-64 bg-slate-50/50 border-r border-slate-200 min-h-screen backdrop-blur-sm">
      <nav className="p-4 space-y-2 sticky top-20">
        {filteredNavigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-200 group font-medium ${isActive
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/20'
                  : 'text-slate-600 hover:bg-violet-50 hover:text-violet-700'
                }`}
            >
              <span className={`text-xl transition-transform group-hover:scale-110 ${isActive ? 'scale-110' : ''}`}>{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
