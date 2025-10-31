'use client';

import { useState } from 'react';
import { BellIcon } from '@heroicons/react/24/outline';
import { BellIcon as BellSolidIcon } from '@heroicons/react/24/solid';

export default function NotificationBadge() {
  const [unreadCount] = useState(3); // Mock data
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
      >
        {unreadCount > 0 ? (
          <BellSolidIcon className="w-6 h-6 text-primary-600" />
        ) : (
          <BellIcon className="w-6 h-6" />
        )}
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Notification Dropdown - 간단한 버전 */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-900">알림</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            <div className="p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100">
              <p className="text-sm text-gray-900">홍길동님이 '사업계획서 1차'를 제출했습니다</p>
              <p className="text-xs text-gray-500 mt-1">2분 전 • 팀A</p>
            </div>
            <div className="p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100">
              <p className="text-sm text-gray-900">김철수님이 '월 매출액'을 업데이트했습니다</p>
              <p className="text-xs text-gray-500 mt-1">15분 전 • 팀A</p>
            </div>
            <div className="p-4 hover:bg-gray-50 cursor-pointer">
              <p className="text-sm text-gray-900">팀B 과제 마감이 3일 남았습니다</p>
              <p className="text-xs text-gray-500 mt-1">1시간 전 • 팀B</p>
            </div>
          </div>
          <div className="p-3 border-t border-gray-200">
            <button className="text-xs text-primary-600 hover:text-primary-700 font-medium w-full text-center">
              모두 읽음 처리
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
