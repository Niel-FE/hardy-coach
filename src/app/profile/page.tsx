'use client';

import { useState } from 'react';
import { currentCoach } from '@/data/mockData';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">내 정보</h1>
        <p className="text-gray-600 mt-2">프로필 정보를 확인하고 수정하세요</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary-600 rounded-full mx-auto flex items-center justify-center text-white text-3xl font-bold">
                {currentCoach.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mt-4">{currentCoach.name}</h2>
              <p className="text-sm text-gray-500 mt-1">{currentCoach.email}</p>
              <span className="inline-block mt-3 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                활동중
              </span>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">담당 학생</span>
                <span className="font-medium text-gray-900">{currentCoach.assignedStudents.length}명</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">담당 팀</span>
                <span className="font-medium text-gray-900">{currentCoach.assignedTeams.length}개</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">가입일</span>
                <span className="font-medium text-gray-900">{currentCoach.joinDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Details & Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">기본 정보</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                {isEditing ? '취소' : '수정'}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">이름</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={currentCoach.name}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{currentCoach.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">이메일</label>
                {isEditing ? (
                  <input
                    type="email"
                    defaultValue={currentCoach.email}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{currentCoach.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">전화번호</label>
                {isEditing ? (
                  <input
                    type="tel"
                    defaultValue={currentCoach.phone}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{currentCoach.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">전문 분야</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={currentCoach.specialization.join(', ')}
                    placeholder="쉼표로 구분"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {currentCoach.specialization.map((spec, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {spec}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {isEditing && (
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    취소
                  </button>
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    저장
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
