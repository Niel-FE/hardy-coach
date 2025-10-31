'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  UserGroupIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  ChatBubbleBottomCenterTextIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';

interface MenuItem {
  name: string;
  href: string;
  icon: any;
}

const menuItems: MenuItem[] = [
  {
    name: '대시보드',
    href: '/',
    icon: HomeIcon,
  },
  {
    name: '담당 팀/학생',
    href: '/my-students',
    icon: UserGroupIcon,
  },
  {
    name: '과제 관리',
    href: '/assignments',
    icon: ClipboardDocumentListIcon,
  },
  {
    name: 'KPI 관리',
    href: '/kpi',
    icon: ChartBarIcon,
  },
  {
    name: '커뮤니케이션',
    href: '/communications',
    icon: ChatBubbleBottomCenterTextIcon,
  },
  {
    name: '내 정보',
    href: '/profile',
    icon: UserCircleIcon,
  },
];

export default function CoachSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-primary-600">UD Coach</h1>
        <p className="text-xs text-gray-500 mt-1">코치 관리 시스템</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
              }`}
            >
              <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary-600' : 'text-gray-400'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-gray-200">
        <p className="text-xs text-gray-500">v1.0.0 - 2025</p>
        <p className="text-xs text-gray-400 mt-1">코치 전용 페이지</p>
      </div>
    </aside>
  );
}
