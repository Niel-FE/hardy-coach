'use client';

import { useState } from 'react';
import {
  PlusIcon,
  MegaphoneIcon,
  CalendarIcon,
  BellIcon,
  PaperClipIcon,
  ClockIcon,
  UsersIcon,
  FunnelIcon,
  ListBulletIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import Modal from '@/components/Modal';
import { getAssignedTeams, getAssignedStudents } from '@/data/mockData';

interface CommunicationItem {
  id: number;
  type: 'notice' | 'schedule' | 'reminder';
  title: string;
  content?: string;
  category?: string;
  recipients: string;
  targetType?: 'all' | 'team' | 'individual';
  createdAt: string;
  scheduledDate?: string;
  location?: string;
  attachments?: { name: string; url: string }[];
  notifyBefore?: string[];
  status?: 'upcoming' | 'today' | 'past';
}

export default function CommunicationsPage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CommunicationItem | null>(null);
  const [editingItem, setEditingItem] = useState<CommunicationItem | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Form states
  const [itemType, setItemType] = useState<'notice' | 'schedule'>('notice');
  const [addToCalendar, setAddToCalendar] = useState(false);
  const [sendNotice, setSendNotice] = useState(true);
  const [targetType, setTargetType] = useState<'all' | 'team' | 'individual'>('all');
  const [selectedTeams, setSelectedTeams] = useState<number[]>([]);
  const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
  const [teamSearchQuery, setTeamSearchQuery] = useState('');
  const [studentSearchQuery, setStudentSearchQuery] = useState('');

  // View states
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Filter states
  const [filterType, setFilterType] = useState<'all' | 'notice' | 'schedule' | 'reminder'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'upcoming' | 'today' | 'past'>('all');

  const teams = getAssignedTeams();
  const students = getAssignedStudents();

  // Items state management
  const initialItems: CommunicationItem[] = [
    {
      id: 1,
      type: 'notice',
      title: '이번 주 과제 피드백 완료',
      content: '팀A 여러분, 사업계획서 1차 초안 검토가 완료되었습니다.\n\n전반적으로 사업 아이템의 시장성과 타겟 고객 분석이 잘 되어 있습니다. 다만, 수익 모델 부분에서 좀 더 구체적인 단가 산정과 손익분기점 분석이 필요합니다.\n\n다음 주 월요일까지 수정본 제출 부탁드립니다.',
      category: '과제 관련',
      recipients: '팀A (5명)',
      targetType: 'team',
      createdAt: '2025-01-26 15:30',
      scheduledDate: '2025-02-03T23:59',
      attachments: [
        { name: '팀A_사업계획서_피드백.pdf', url: 'https://example.com/feedback.pdf' },
      ],
      status: 'upcoming',
    },
    {
      id: 2,
      type: 'schedule',
      title: '팀B 멘토링 세션',
      content: '팀B와의 정기 멘토링 세션입니다.\n\n논의 주제:\n- 사업 진행 현황 공유\n- 이번 주 챌린지 및 해결 방안\n- 다음 주 계획 수립',
      category: '멘토링',
      recipients: '팀B (6명)',
      targetType: 'team',
      createdAt: '2025-01-20 10:00',
      scheduledDate: '2025-01-31T14:00',
      location: '온라인 (Zoom)',
      notifyBefore: ['1day', '1hour'],
      status: 'upcoming',
    },
    {
      id: 3,
      type: 'notice',
      title: '다음 주 KPI 제출 안내',
      content: '안녕하세요, 담당 코치입니다.\n\n다음 주 금요일(1/31)까지 1월 4주차 KPI를 제출해주세요.\n\n제출 항목:\n- 주간 매출액\n- 신규 고객 수\n- SNS 팔로워 증가율\n\n문의사항은 언제든지 연락주세요.',
      category: 'KPI 관련',
      recipients: '전체 (15명)',
      targetType: 'all',
      createdAt: '2025-01-24 10:00',
      scheduledDate: '2025-01-31T23:59',
      status: 'today',
    },
    {
      id: 4,
      type: 'schedule',
      title: '팀C 프로젝트 최종 발표',
      content: '팀C의 프로그램 최종 발표가 있습니다.',
      category: '발표',
      recipients: '팀C (4명)',
      targetType: 'team',
      createdAt: '2025-01-15 09:00',
      scheduledDate: '2025-02-05T15:00',
      location: '대회의실',
      notifyBefore: ['3day', '1day', '1hour'],
      status: 'upcoming',
    },
    {
      id: 5,
      type: 'reminder',
      title: '팀A 과제 마감 임박',
      content: '팀A의 고객 인터뷰 과제 마감이 3일 남았습니다.\n현재 제출률: 3/5명',
      category: '과제 알림',
      recipients: '팀A (5명)',
      targetType: 'team',
      createdAt: '2025-01-26 09:00',
      scheduledDate: '2025-01-29T23:59',
      status: 'upcoming',
    },
    {
      id: 6,
      type: 'schedule',
      title: '전체 팀 회의',
      content: '1월 마지막 주 전체 팀 회의입니다.\n\n안건:\n- 이번 달 성과 공유\n- 다음 달 목표 설정',
      category: '회의',
      recipients: '전체 (15명)',
      targetType: 'all',
      createdAt: '2025-01-20 09:00',
      scheduledDate: '2025-01-30T10:00',
      location: '대회의실',
      notifyBefore: ['1day', '1hour'],
      status: 'upcoming',
    },
    {
      id: 7,
      type: 'schedule',
      title: '팀A 중간 점검',
      content: '팀A의 프로젝트 진행 상황 중간 점검 미팅',
      category: '점검',
      recipients: '팀A (5명)',
      targetType: 'team',
      createdAt: '2025-01-22 11:00',
      scheduledDate: '2025-02-01T16:00',
      location: '온라인 (Google Meet)',
      notifyBefore: ['1day'],
      status: 'upcoming',
    },
    {
      id: 8,
      type: 'notice',
      title: '2월 교육 일정 안내',
      content: '2월 교육 일정을 안내드립니다.\n\n주요 일정:\n- 2/3: 비즈니스 모델 워크샵\n- 2/10: 마케팅 전략 세미나\n- 2/17: 재무 관리 교육',
      category: '교육 안내',
      recipients: '전체 (15명)',
      targetType: 'all',
      createdAt: '2025-01-25 14:00',
      scheduledDate: '2025-02-01T09:00',
      status: 'upcoming',
    },
    {
      id: 9,
      type: 'schedule',
      title: '비즈니스 모델 워크샵',
      content: '실전 비즈니스 모델 수립 워크샵\n\n준비물:\n- 노트북\n- 사업 아이디어 자료',
      category: '교육',
      recipients: '전체 (15명)',
      targetType: 'all',
      createdAt: '2025-01-23 10:00',
      scheduledDate: '2025-02-03T13:00',
      location: '교육장 A',
      notifyBefore: ['3day', '1day'],
      status: 'upcoming',
    },
    {
      id: 10,
      type: 'schedule',
      title: '팀B 사업계획서 발표',
      content: '팀B의 1차 사업계획서 발표 및 피드백',
      category: '발표',
      recipients: '팀B (6명)',
      targetType: 'team',
      createdAt: '2025-01-21 15:00',
      scheduledDate: '2025-02-04T14:00',
      location: '발표장',
      notifyBefore: ['1day', '1hour'],
      status: 'upcoming',
    },
    {
      id: 11,
      type: 'reminder',
      title: 'VOD 학습 완료 마감',
      content: '1월 필수 VOD 학습 완료 기한이 이틀 남았습니다.\n\n미완료 학생: 3명',
      category: '학습 알림',
      recipients: '미완료 학생 (3명)',
      targetType: 'individual',
      createdAt: '2025-01-27 09:00',
      scheduledDate: '2025-01-29T23:59',
      status: 'upcoming',
    },
    {
      id: 12,
      type: 'schedule',
      title: '마케팅 전략 세미나',
      content: '외부 전문가 초청 마케팅 전략 세미나',
      category: '교육',
      recipients: '전체 (15명)',
      targetType: 'all',
      createdAt: '2025-01-24 11:00',
      scheduledDate: '2025-02-10T14:00',
      location: '대강당',
      notifyBefore: ['3day', '1day'],
      status: 'upcoming',
    },
  ];

  const [items, setItems] = useState<CommunicationItem[]>(initialItems);

  const filteredItems = items.filter(item => {
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesType && matchesStatus;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Communication item created:', { itemType, sendNotice, addToCalendar });
    alert(
      itemType === 'notice'
        ? '공지가 발송되었습니다.'
        : '일정이 등록되었습니다.'
    );
    setIsCreateModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setItemType('notice');
    setSendNotice(true);
    setAddToCalendar(false);
    setTargetType('all');
    setSelectedTeams([]);
    setSelectedStudents([]);
    setTeamSearchQuery('');
    setStudentSearchQuery('');
    setSelectedDate(null);
  };

  // Filter teams and students based on search
  const filteredTeams = teams.filter(team =>
    team.name.toLowerCase().includes(teamSearchQuery.toLowerCase())
  );

  const filteredStudentsForSelection = students.filter(student =>
    student.name.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(studentSearchQuery.toLowerCase())
  );

  // Calendar helper functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const getItemsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return items.filter(item => {
      if (!item.scheduledDate) return false;
      const itemDate = new Date(item.scheduledDate).toISOString().split('T')[0];
      return itemDate === dateStr;
    });
  };

  // CRUD Handlers
  const handleCreateItem = (formData: any) => {
    const newItem: CommunicationItem = {
      id: Math.max(...items.map(i => i.id), 0) + 1,
      type: itemType === 'notice' ? 'notice' : 'schedule',
      title: formData.title || '새 이벤트',
      content: formData.content,
      category: formData.category,
      recipients: targetType === 'all' ? `전체 (${students.length}명)` :
                 targetType === 'team' ? `팀 (${selectedTeams.length}개)` :
                 `학생 (${selectedStudents.length}명)`,
      targetType,
      createdAt: new Date().toISOString(),
      scheduledDate: selectedDate ? selectedDate.toISOString() : formData.scheduledDate,
      location: formData.location,
      status: 'upcoming',
    };
    setItems([...items, newItem]);
    alert(itemType === 'notice' ? '공지가 발송되었습니다.' : '일정이 등록되었습니다.');
  };

  const handleUpdateItem = (updatedItem: CommunicationItem) => {
    setItems(items.map(item => item.id === updatedItem.id ? updatedItem : item));
    alert('이벤트가 수정되었습니다.');
    setIsEditModalOpen(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: number) => {
    if (confirm('정말 삭제하시겠습니까?')) {
      setItems(items.filter(item => item.id !== id));
      alert('이벤트가 삭제되었습니다.');
      setIsDetailModalOpen(false);
      setIsEditModalOpen(false);
      setSelectedItem(null);
      setEditingItem(null);
    }
  };

  const handleDateClick = (date: Date) => {
    // Set time to 23:59
    const dateWith2359 = new Date(date);
    dateWith2359.setHours(23, 59, 0, 0);
    setSelectedDate(dateWith2359);
    setItemType('schedule');
    setIsCreateModalOpen(true);
  };

  const handleEventClick = (item: CommunicationItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };

  const handleEditClick = () => {
    if (selectedItem) {
      setEditingItem(selectedItem);
      setItemType(selectedItem.type === 'notice' ? 'notice' : 'schedule');
      setIsDetailModalOpen(false);
      setIsEditModalOpen(true);
    }
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };


  const getTypeIcon = (type: CommunicationItem['type']) => {
    switch (type) {
      case 'notice':
        return <MegaphoneIcon className="w-5 h-5" />;
      case 'schedule':
        return <CalendarIcon className="w-5 h-5" />;
      case 'reminder':
        return <BellIcon className="w-5 h-5" />;
    }
  };

  const getTypeBadge = (type: CommunicationItem['type']) => {
    const styles = {
      notice: 'bg-blue-100 text-blue-700',
      schedule: 'bg-green-100 text-green-700',
      reminder: 'bg-yellow-100 text-yellow-700',
    };
    const labels = {
      notice: '공지',
      schedule: '일정',
      reminder: '알림',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[type]}`}>
        {labels[type]}
      </span>
    );
  };

  const getStatusBadge = (status?: CommunicationItem['status']) => {
    if (!status) return null;
    const styles = {
      upcoming: 'bg-gray-100 text-gray-700',
      today: 'bg-orange-100 text-orange-700',
      past: 'bg-gray-100 text-gray-500',
    };
    const labels = {
      upcoming: '예정',
      today: '오늘',
      past: '지난',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">커뮤니케이션 & 일정 관리</h1>
          <p className="text-gray-600 mt-2">공지 발송과 일정을 통합 관리합니다</p>
        </div>
        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ListBulletIcon className="w-5 h-5" />
              <span className="text-sm font-medium">목록</span>
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                viewMode === 'calendar'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <CalendarIcon className="w-5 h-5" />
              <span className="text-sm font-medium">캘린더</span>
            </button>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            새로 만들기
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <MegaphoneIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">발송한 공지</p>
              <p className="text-2xl font-bold text-gray-900">
                {items.filter(i => i.type === 'notice').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <CalendarIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">예정된 일정</p>
              <p className="text-2xl font-bold text-gray-900">
                {items.filter(i => i.type === 'schedule' && i.status === 'upcoming').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <BellIcon className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">활성 알림</p>
              <p className="text-2xl font-bold text-gray-900">
                {items.filter(i => i.type === 'reminder').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <UsersIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">오늘 할 일</p>
              <p className="text-2xl font-bold text-gray-900">
                {items.filter(i => i.status === 'today').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <FunnelIcon className="w-5 h-5 text-gray-400" />
          <h3 className="text-sm font-medium text-gray-700">필터</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {/* Type Filter */}
          <div className="flex gap-2">
            {[
              { value: 'all', label: '전체' },
              { value: 'notice', label: '공지' },
              { value: 'schedule', label: '일정' },
              { value: 'reminder', label: '알림' },
            ].map((type) => (
              <button
                key={type.value}
                onClick={() => setFilterType(type.value as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterType === type.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>

          <div className="w-px bg-gray-300" />

          {/* Status Filter */}
          <div className="flex gap-2">
            {[
              { value: 'all', label: '전체' },
              { value: 'today', label: '오늘' },
              { value: 'upcoming', label: '예정' },
              { value: 'past', label: '지난' },
            ].map((status) => (
              <button
                key={status.value}
                onClick={() => setFilterStatus(status.value as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === status.value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              커뮤니케이션 목록 ({filteredItems.length})
            </h2>
          </div>
          <div className="divide-y divide-gray-200">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleEventClick(item, {} as React.MouseEvent)}
              className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-lg ${
                  item.type === 'notice' ? 'bg-blue-100 text-blue-600' :
                  item.type === 'schedule' ? 'bg-green-100 text-green-600' :
                  'bg-yellow-100 text-yellow-600'
                }`}>
                  {getTypeIcon(item.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-base font-semibold text-gray-900">{item.title}</h3>
                    {getTypeBadge(item.type)}
                    {item.category && (
                      <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">
                        {item.category}
                      </span>
                    )}
                    {getStatusBadge(item.status)}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <UsersIcon className="w-4 h-4" />
                      {item.recipients}
                    </span>
                    {item.scheduledDate && (
                      <span className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        {new Date(item.scheduledDate).toLocaleString('ko-KR', {
                          month: 'long',
                          day: 'numeric',
                          hour: item.scheduledDate.includes('T') ? '2-digit' : undefined,
                          minute: item.scheduledDate.includes('T') ? '2-digit' : undefined,
                        })}
                      </span>
                    )}
                    {item.location && (
                      <span className="text-gray-500">{item.location}</span>
                    )}
                    {item.attachments && item.attachments.length > 0 && (
                      <span className="flex items-center gap-1 text-gray-500">
                        <PaperClipIcon className="w-4 h-4" />
                        {item.attachments.length}개
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    생성일: {item.createdAt}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">해당하는 항목이 없습니다.</p>
            </div>
          )}
          </div>
        </div>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Calendar Header */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              {currentMonth.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' })}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={goToPreviousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
              </button>
              <button
                onClick={() => setCurrentMonth(new Date())}
                className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                오늘
              </button>
              <button
                onClick={goToNextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRightIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-6">
            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['일', '월', '화', '수', '목', '금', '토'].map((day, index) => (
                <div
                  key={day}
                  className={`text-center text-sm font-medium py-2 ${
                    index === 0 ? 'text-red-600' : index === 6 ? 'text-blue-600' : 'text-gray-600'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {(() => {
                const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
                const days = [];
                const today = new Date();
                const isCurrentMonth =
                  currentMonth.getFullYear() === today.getFullYear() &&
                  currentMonth.getMonth() === today.getMonth();

                // Empty cells before first day
                for (let i = 0; i < startingDayOfWeek; i++) {
                  days.push(<div key={`empty-${i}`} className="h-24" />);
                }

                // Days of month
                for (let day = 1; day <= daysInMonth; day++) {
                  const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
                  const itemsForDay = getItemsForDate(date);
                  const isToday = isCurrentMonth && day === today.getDate();

                  days.push(
                    <div
                      key={day}
                      onClick={() => handleDateClick(date)}
                      className={`min-h-24 p-2 border rounded-lg transition-colors cursor-pointer ${
                        isToday ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`text-sm font-medium mb-1 ${
                        isToday ? 'text-primary-600' : 'text-gray-700'
                      }`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {itemsForDay.slice(0, 3).map((item) => (
                          <div
                            key={item.id}
                            onClick={(e) => handleEventClick(item, e)}
                            className={`text-xs p-1 rounded cursor-pointer truncate ${
                              item.type === 'notice'
                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                : item.type === 'schedule'
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            }`}
                            title={item.title}
                          >
                            {item.title}
                          </div>
                        ))}
                        {itemsForDay.length > 3 && (
                          <div className="text-xs text-gray-500 pl-1">
                            +{itemsForDay.length - 3}개 더
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                return days;
              })()}
            </div>
          </div>
        </div>
      )}

      {/* Create Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          resetForm();
        }}
        title="새로 만들기"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">유형 선택</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setItemType('notice')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  itemType === 'notice'
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <MegaphoneIcon className={`w-8 h-8 mx-auto mb-2 ${
                  itemType === 'notice' ? 'text-blue-600' : 'text-gray-400'
                }`} />
                <p className={`font-medium ${
                  itemType === 'notice' ? 'text-blue-900' : 'text-gray-700'
                }`}>
                  공지 발송
                </p>
                <p className="text-xs text-gray-500 mt-1">학생들에게 공지 전달</p>
              </button>
              <button
                type="button"
                onClick={() => setItemType('schedule')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  itemType === 'schedule'
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CalendarIcon className={`w-8 h-8 mx-auto mb-2 ${
                  itemType === 'schedule' ? 'text-green-600' : 'text-gray-400'
                }`} />
                <p className={`font-medium ${
                  itemType === 'schedule' ? 'text-green-900' : 'text-gray-700'
                }`}>
                  일정 등록
                </p>
                <p className="text-xs text-gray-500 mt-1">일정과 알림 설정</p>
              </button>
            </div>
          </div>

          {/* Common Fields */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {itemType === 'notice' ? '공지 유형' : '일정 유형'}
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              {itemType === 'notice' ? (
                <>
                  <option value="general">일반 공지</option>
                  <option value="assignment">과제 관련</option>
                  <option value="kpi">KPI 관련</option>
                  <option value="schedule">일정 알림</option>
                </>
              ) : (
                <>
                  <option value="deadline">과제 마감</option>
                  <option value="kpi">KPI 제출 마감</option>
                  <option value="meeting">멘토링/미팅</option>
                  <option value="presentation">발표</option>
                  <option value="other">기타</option>
                </>
              )}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">수신 대상</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="all"
                  checked={targetType === 'all'}
                  onChange={(e) => setTargetType(e.target.value as any)}
                  className="text-primary-600"
                />
                <span className="text-sm">전체 담당 학생 ({students.length}명)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="team"
                  checked={targetType === 'team'}
                  onChange={(e) => setTargetType(e.target.value as any)}
                  className="text-primary-600"
                />
                <span className="text-sm">특정 팀 선택</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="individual"
                  checked={targetType === 'individual'}
                  onChange={(e) => setTargetType(e.target.value as any)}
                  className="text-primary-600"
                />
                <span className="text-sm">개별 학생 선택</span>
              </label>
            </div>

            {/* Team Selection */}
            {targetType === 'team' && (
              <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="relative mb-3">
                  <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="팀 이름 검색..."
                    value={teamSearchQuery}
                    onChange={(e) => setTeamSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  />
                </div>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {filteredTeams.map((team) => (
                    <label
                      key={team.id}
                      className="flex items-center gap-3 p-2 hover:bg-white rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTeams.includes(team.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTeams([...selectedTeams, team.id]);
                          } else {
                            setSelectedTeams(selectedTeams.filter(id => id !== team.id));
                          }
                        }}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{team.name}</p>
                        <p className="text-xs text-gray-500">{team.program}</p>
                      </div>
                    </label>
                  ))}
                  {filteredTeams.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-2">검색 결과가 없습니다</p>
                  )}
                </div>
                {selectedTeams.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">선택된 팀 ({selectedTeams.length}개)</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedTeams.map(teamId => {
                        const team = teams.find(t => t.id === teamId);
                        return team ? (
                          <span
                            key={teamId}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
                          >
                            {team.name}
                            <button
                              type="button"
                              onClick={() => setSelectedTeams(selectedTeams.filter(id => id !== teamId))}
                              className="hover:text-primary-900"
                            >
                              <XMarkIcon className="w-3 h-3" />
                            </button>
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Student Selection */}
            {targetType === 'individual' && (
              <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="relative mb-3">
                  <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="학생 이름 또는 이메일 검색..."
                    value={studentSearchQuery}
                    onChange={(e) => setStudentSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  />
                </div>
                <div className="max-h-48 overflow-y-auto space-y-2">
                  {filteredStudentsForSelection.map((student) => (
                    <label
                      key={student.id}
                      className="flex items-center gap-3 p-2 hover:bg-white rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStudents.includes(student.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedStudents([...selectedStudents, student.id]);
                          } else {
                            setSelectedStudents(selectedStudents.filter(id => id !== student.id));
                          }
                        }}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email} • {student.team}</p>
                      </div>
                    </label>
                  ))}
                  {filteredStudentsForSelection.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-2">검색 결과가 없습니다</p>
                  )}
                </div>
                {selectedStudents.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-600 mb-2">선택된 학생 ({selectedStudents.length}명)</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudents.map(studentId => {
                        const student = students.find(s => s.id === studentId);
                        return student ? (
                          <span
                            key={studentId}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                          >
                            {student.name}
                            <button
                              type="button"
                              onClick={() => setSelectedStudents(selectedStudents.filter(id => id !== studentId))}
                              className="hover:text-blue-900"
                            >
                              <XMarkIcon className="w-3 h-3" />
                            </button>
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">제목</label>
            <input
              type="text"
              placeholder={itemType === 'notice' ? '예: 이번 주 과제 피드백 완료' : '예: 팀A 중간 점검 미팅'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">내용</label>
            <textarea
              rows={6}
              placeholder={
                itemType === 'notice'
                  ? '학생들에게 전달할 공지 내용을 작성하세요...'
                  : '일정 상세 내용 및 준비사항을 작성하세요...'
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          {/* Date/Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {itemType === 'notice' ? '관련 일정 (선택)' : '일정 날짜/시간'}
            </label>
            <input
              type="datetime-local"
              value={selectedDate ? selectedDate.toISOString().slice(0, 16) : ''}
              onChange={(e) => setSelectedDate(e.target.value ? new Date(e.target.value) : null)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required={itemType === 'schedule'}
            />
          </div>

          {/* Location (Schedule only) */}
          {itemType === 'schedule' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">장소/링크</label>
              <input
                type="text"
                placeholder="예: https://zoom.us/j/123456 또는 대회의실"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          )}

          {/* Attachments */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">첨부 파일 (선택)</label>
            <input
              type="file"
              multiple
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Options */}
          <div className="pt-4 border-t space-y-3">
            {itemType === 'notice' && (
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addToCalendar}
                  onChange={(e) => setAddToCalendar(e.target.checked)}
                  className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">캘린더에 일정으로 등록</span>
                  <p className="text-xs text-gray-500 mt-1">
                    학생들의 캘린더에 이 공지를 일정으로 추가합니다
                  </p>
                </div>
              </label>
            )}

            {itemType === 'schedule' && (
              <>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sendNotice}
                    onChange={(e) => setSendNotice(e.target.checked)}
                    className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-700">공지도 함께 발송</span>
                    <p className="text-xs text-gray-500 mt-1">
                      일정 등록과 동시에 학생들에게 공지를 발송합니다
                    </p>
                  </div>
                </label>

                <div className="ml-7">
                  <label className="block text-sm font-medium text-gray-700 mb-2">알림 설정</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="text-primary-600" defaultChecked />
                      <span className="text-sm">3일 전 알림</span>
                    </label>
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
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={() => {
                setIsCreateModalOpen(false);
                resetForm();
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {itemType === 'notice' ? '즉시 발송' : '일정 등록'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedItem(null);
        }}
        title="상세 정보"
        size="lg"
      >
        {selectedItem && (
          <div className="space-y-5">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h2 className="text-xl font-bold text-gray-900">{selectedItem.title}</h2>
                {getTypeBadge(selectedItem.type)}
                {selectedItem.category && (
                  <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded-full">
                    {selectedItem.category}
                  </span>
                )}
                {getStatusBadge(selectedItem.status)}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <UsersIcon className="w-4 h-4" />
                  수신 대상: {selectedItem.recipients}
                </span>
                <span>•</span>
                <span>생성일: {selectedItem.createdAt}</span>
              </div>
            </div>

            {/* Schedule Info */}
            {selectedItem.scheduledDate && (
              <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CalendarIcon className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-900">일정</p>
                  <p className="text-sm text-green-700 mt-1">
                    {new Date(selectedItem.scheduledDate).toLocaleString('ko-KR')}
                  </p>
                  {selectedItem.location && (
                    <p className="text-xs text-green-600 mt-1">장소: {selectedItem.location}</p>
                  )}
                </div>
              </div>
            )}

            {/* Notifications */}
            {selectedItem.notifyBefore && selectedItem.notifyBefore.length > 0 && (
              <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <BellIcon className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-900">알림 설정</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedItem.notifyBefore.map((time, index) => {
                      const labels: Record<string, string> = {
                        '3day': '3일 전',
                        '1day': '1일 전',
                        '1hour': '1시간 전',
                      };
                      return (
                        <span key={index} className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded">
                          {labels[time] || time}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Content */}
            {selectedItem.content && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">내용</p>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedItem.content}</p>
                </div>
              </div>
            )}

            {/* Attachments */}
            {selectedItem.attachments && selectedItem.attachments.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">
                  첨부 파일 ({selectedItem.attachments.length})
                </p>
                <div className="space-y-2">
                  {selectedItem.attachments.map((file, index) => (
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
            <div className="flex justify-between pt-4 border-t">
              <button
                onClick={() => handleDeleteItem(selectedItem.id)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                삭제
              </button>
              <div className="flex gap-3">
                <button
                  onClick={handleEditClick}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  수정
                </button>
                <button
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    setSelectedItem(null);
                  }}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
