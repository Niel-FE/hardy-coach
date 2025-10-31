'use client';

import { useState } from 'react';
import { PlusIcon, CalendarDaysIcon, BellIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import Modal from '@/components/Modal';

export default function SchedulePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'schedule' | 'assignment' | 'kpi' | 'notification'>('all');

  // Mock 오늘의 일정 및 알림
  const todayItems = [
    { id: 1, type: 'notification', title: '홍길동님이 사업계획서 1차를 제출했습니다', team: '팀A', time: '2분 전', priority: 'normal' },
    { id: 2, type: 'schedule', title: '팀A 과제 마감 (사업계획서 1차)', time: '오늘 23:59', submitted: '5/5명', status: 'urgent' },
    { id: 3, type: 'notification', title: '팀B 과제 마감이 3일 남았습니다', team: '팀B', time: '1시간 전', priority: 'high' },
  ];

  // Mock 다가오는 일정
  const upcomingSchedules = [
    { id: 4, type: 'kpi', title: '팀B KPI 제출 마감 (월 매출액)', date: '1월 30일 (5일 후)', time: '23:59', submitted: '2/6명' },
    { id: 5, type: 'schedule', title: '팀C 멘토링 세션', date: '1월 31일 (6일 후)', time: '14:00', location: '온라인 Zoom' },
    { id: 6, type: 'assignment', title: '팀B 과제 마감 (고객 인터뷰)', date: '2월 5일 (11일 후)', time: '23:59', submitted: '3/6명' },
  ];

  const filteredTodayItems = activeFilter === 'all' ? todayItems : todayItems.filter(item => item.type === activeFilter || (activeFilter === 'notification' && item.type === 'notification'));
  const filteredUpcomingItems = activeFilter === 'all' ? upcomingSchedules : upcomingSchedules.filter(item => item.type === activeFilter || item.type === 'schedule');

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">일정 및 알림</h1>
          <p className="text-gray-600 mt-2">일정을 관리하고 실시간 알림을 확인하세요</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          일정 추가
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === 'all' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          전체
        </button>
        <button
          onClick={() => setActiveFilter('schedule')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === 'schedule' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          일정
        </button>
        <button
          onClick={() => setActiveFilter('assignment')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === 'assignment' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          과제
        </button>
        <button
          onClick={() => setActiveFilter('kpi')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === 'kpi' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          KPI
        </button>
        <button
          onClick={() => setActiveFilter('notification')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            activeFilter === 'notification' ? 'bg-primary-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          알림
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 오늘의 일정 및 알림 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">오늘의 일정 및 알림 (1월 25일)</h2>
          </div>
          <div className="p-6 space-y-4">
            {filteredTodayItems.map((item) => (
              <div key={item.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-lg ${
                  item.type === 'notification' ? 'bg-blue-100' :
                  item.status === 'urgent' ? 'bg-red-100' : 'bg-yellow-100'
                }`}>
                  {item.type === 'notification' ? (
                    <BellIcon className="w-5 h-5 text-blue-600" />
                  ) : item.status === 'urgent' ? (
                    <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />
                  ) : (
                    <CalendarDaysIcon className="w-5 h-5 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {item.type === 'notification' ? '[실시간 알림]' : '[과제 마감]'} {item.title}
                  </p>
                  {item.team && <p className="text-xs text-gray-600 mt-1">{item.team}</p>}
                  <div className="flex items-center gap-3 mt-2">
                    <p className="text-xs text-gray-500">{item.time}</p>
                    {item.submitted && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        item.submitted.startsWith('5/5') ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {item.submitted}
                      </span>
                    )}
                  </div>
                  {item.type === 'notification' && (
                    <button className="text-xs text-primary-600 hover:underline mt-2">
                      [바로 확인]
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 다가오는 일정 */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">다가오는 일정 (7일 이내)</h2>
          </div>
          <div className="p-6 space-y-4">
            {filteredUpcomingItems.map((item) => (
              <div key={item.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 rounded-lg bg-blue-100">
                  <CalendarDaysIcon className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    [{item.type === 'kpi' ? 'KPI 마감' : item.type === 'assignment' ? '과제 마감' : '멘토링'}] {item.title}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">{item.date} {item.time}</p>
                  {item.location && <p className="text-xs text-gray-500 mt-1">{item.location}</p>}
                  {item.submitted && (
                    <span className={`inline-block mt-2 text-xs px-2 py-1 rounded ${
                      item.submitted.includes('3/6') || item.submitted.includes('2/6')
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      제출 현황: {item.submitted}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Calendar View (간단 버전) */}
      <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">2025년 1월</h2>
        <div className="grid grid-cols-7 gap-2 text-center">
          {['월', '화', '수', '목', '금', '토', '일'].map((day) => (
            <div key={day} className="text-sm font-medium text-gray-600 py-2">{day}</div>
          ))}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
            <div
              key={day}
              className={`py-3 rounded-lg text-sm ${
                day === 25 ? 'bg-primary-600 text-white font-bold' :
                day === 30 || day === 31 ? 'bg-yellow-100 text-yellow-700' :
                'hover:bg-gray-50'
              }`}
            >
              {day}
              {(day === 30 || day === 31) && <div className="text-xs mt-1">●</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Create Schedule Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="일정 추가"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">일정 유형</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="deadline">과제 마감</option>
              <option value="kpi">KPI 제출 마감</option>
              <option value="meeting">멘토링/미팅</option>
              <option value="other">기타</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">제목</label>
            <input
              type="text"
              placeholder="예: 팀A 중간 점검 미팅"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">날짜</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">시간</label>
              <input
                type="time"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">대상</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="team1">팀A</option>
              <option value="team2">팀B</option>
              <option value="team3">팀C</option>
              <option value="self">코치 본인만</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">장소/링크</label>
            <input
              type="text"
              placeholder="예: https://zoom.us/j/123456"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">알림</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="text-primary-600" defaultChecked />
                <span className="text-sm">1일 전 알림</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="text-primary-600" defaultChecked />
                <span className="text-sm">1시간 전 알림</span>
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              저장
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
