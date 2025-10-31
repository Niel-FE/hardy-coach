'use client';

import { useState } from 'react';
import { PlusIcon, MegaphoneIcon, CalendarIcon, PaperClipIcon } from '@heroicons/react/24/outline';
import Modal from '@/components/Modal';
import { getAssignedTeams, getAssignedStudents } from '@/data/mockData';

interface Notice {
  id: number;
  title: string;
  type: string;
  recipients: string;
  sentAt: string;
  content: string;
  attachments?: { name: string; url: string }[];
  addToCalendar?: boolean;
  calendarDate?: string;
}

export default function NoticesPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);
  const [addToCalendar, setAddToCalendar] = useState(false);

  const teams = getAssignedTeams();
  const students = getAssignedStudents();

  // Mock sent notices
  const sentNotices: Notice[] = [
    {
      id: 1,
      title: '이번 주 과제 피드백 완료',
      type: '과제 관련',
      recipients: '팀A (5명)',
      sentAt: '2025-01-26 15:30',
      content: '팀A 여러분, 사업계획서 1차 초안 검토가 완료되었습니다.\n\n전반적으로 사업 아이템의 시장성과 타겟 고객 분석이 잘 되어 있습니다. 다만, 수익 모델 부분에서 좀 더 구체적인 단가 산정과 손익분기점 분석이 필요합니다.\n\n다음 주 월요일까지 수정본 제출 부탁드립니다.',
      attachments: [
        { name: '팀A_사업계획서_피드백.pdf', url: 'https://example.com/feedback.pdf' },
      ],
      addToCalendar: true,
      calendarDate: '2025-02-03',
    },
    {
      id: 2,
      title: '다음 주 KPI 제출 안내',
      type: 'KPI 관련',
      recipients: '전체 (15명)',
      sentAt: '2025-01-24 10:00',
      content: '안녕하세요, 담당 코치입니다.\n\n다음 주 금요일(1/31)까지 1월 4주차 KPI를 제출해주세요.\n\n제출 항목:\n- 주간 매출액\n- 신규 고객 수\n- SNS 팔로워 증가율\n\n문의사항은 언제든지 연락주세요.',
      addToCalendar: true,
      calendarDate: '2025-01-31',
    },
    {
      id: 3,
      title: '팀 미팅 일정 변경 공지',
      type: '일정 알림',
      recipients: '팀B (6명)',
      sentAt: '2025-01-22 14:20',
      content: '팀B 여러분,\n\n이번 주 금요일 예정이었던 팀 미팅이 목요일 오후 3시로 변경되었습니다.\n\n장소: 온라인 (Zoom 링크는 별도 공유)\n\n참석 부탁드립니다.',
      addToCalendar: true,
      calendarDate: '2025-01-30T15:00',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Notice sent', { addToCalendar });
    alert('공지가 발송되었습니다.');
    setIsCreateModalOpen(false);
    setAddToCalendar(false);
  };

  const handleNoticeClick = (notice: Notice) => {
    setSelectedNotice(notice);
    setIsDetailModalOpen(true);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">공지 발송</h1>
          <p className="text-gray-600 mt-2">담당 팀과 학생들에게 공지를 보내세요</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          공지 작성
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">발송한 공지 목록</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {sentNotices.map((notice) => (
            <div
              key={notice.id}
              onClick={() => handleNoticeClick(notice)}
              className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-base font-medium text-gray-900">{notice.title}</h3>
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                      {notice.type}
                    </span>
                    {notice.addToCalendar && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                        <CalendarIcon className="w-3 h-3" />
                        캘린더 등록됨
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">수신 대상: {notice.recipients}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-sm text-gray-500">발송일: {notice.sentAt}</p>
                    {notice.attachments && notice.attachments.length > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                        <PaperClipIcon className="w-3 h-3" />
                        첨부 {notice.attachments.length}개
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="공지 작성"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">수신 대상</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="target" value="all" defaultChecked className="text-primary-600" />
                <span className="text-sm">전체 담당 학생 ({students.length}명)</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="target" value="team" className="text-primary-600" />
                <span className="text-sm">특정 팀 선택</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="target" value="individual" className="text-primary-600" />
                <span className="text-sm">개별 학생 선택</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">공지 유형</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="general">일반 공지</option>
              <option value="assignment">과제 관련</option>
              <option value="kpi">KPI 관련</option>
              <option value="schedule">일정 알림</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">제목</label>
            <input
              type="text"
              placeholder="예: 이번 주 과제 피드백 완료"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">내용</label>
            <textarea
              rows={6}
              placeholder="팀A 여러분, 사업계획서 1차 초안 검토가 완료되었습니다..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">첨부 파일 (선택)</label>
            <input
              type="file"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="pt-4 border-t">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={addToCalendar}
                onChange={(e) => setAddToCalendar(e.target.checked)}
                className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <div>
                <span className="text-sm font-medium text-gray-700">캘린더에 일정 등록</span>
                <p className="text-xs text-gray-500 mt-1">
                  학생들의 캘린더에 이 공지를 일정으로 등록합니다
                </p>
              </div>
            </label>

            {addToCalendar && (
              <div className="mt-3 ml-7">
                <label className="block text-sm font-medium text-gray-700 mb-2">일정 날짜/시간</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsCreateModalOpen(false);
                setAddToCalendar(false);
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              즉시 발송
            </button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedNotice(null);
        }}
        title="공지 상세"
        size="lg"
      >
        {selectedNotice && (
          <div className="space-y-5">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-gray-900">{selectedNotice.title}</h2>
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                  {selectedNotice.type}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>수신 대상: {selectedNotice.recipients}</span>
                <span>•</span>
                <span>발송일: {selectedNotice.sentAt}</span>
              </div>
            </div>

            {/* Calendar Badge */}
            {selectedNotice.addToCalendar && (
              <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CalendarIcon className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-900">캘린더에 등록됨</p>
                  {selectedNotice.calendarDate && (
                    <p className="text-xs text-green-700 mt-1">
                      일정: {new Date(selectedNotice.calendarDate).toLocaleString('ko-KR')}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Content */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">공지 내용</p>
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedNotice.content}</p>
              </div>
            </div>

            {/* Attachments */}
            {selectedNotice.attachments && selectedNotice.attachments.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  첨부 파일 ({selectedNotice.attachments.length})
                </p>
                <div className="space-y-2">
                  {selectedNotice.attachments.map((file, index) => (
                    <a
                      key={index}
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <PaperClipIcon className="w-5 h-5 text-gray-400" />
                        <p className="text-sm font-medium text-gray-900">{file.name}</p>
                      </div>
                      <svg
                        className="w-4 h-4 text-gray-400 group-hover:text-primary-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex justify-end pt-4 border-t">
              <button
                onClick={() => {
                  setIsDetailModalOpen(false);
                  setSelectedNotice(null);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                닫기
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
