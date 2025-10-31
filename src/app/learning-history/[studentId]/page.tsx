'use client';

import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeftIcon,
  PlayCircleIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  MinusCircleIcon,
} from '@heroicons/react/24/outline';
import { getStudentLearningRecords, mockStudents, type LearningRecord } from '@/data/mockData';

export default function LearningHistoryPage() {
  const params = useParams();
  const router = useRouter();
  const studentId = Number(params.studentId);

  const student = mockStudents.find(s => s.id === studentId);
  const learningRecords = getStudentLearningRecords(studentId);

  if (!student) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">학생 정보를 찾을 수 없습니다.</p>
        <button
          onClick={() => router.back()}
          className="mt-4 text-primary-600 hover:text-primary-700"
        >
          돌아가기
        </button>
      </div>
    );
  }

  // 타입별 필터링
  const vodRecords = learningRecords.filter(r => r.type === 'vod');
  const assignmentRecords = learningRecords.filter(r => r.type === 'assignment');
  const kpiRecords = learningRecords.filter(r => r.type === 'kpi');
  const attendanceRecords = learningRecords.filter(r => r.type === 'attendance');

  // 통계 계산
  const totalVodTime = vodRecords.reduce((sum, r) => sum + (r.duration || 0), 0);
  const completedVods = vodRecords.filter(r => r.status === 'completed').length;
  const approvedAssignments = assignmentRecords.filter(r => r.status === 'approved').length;
  const attendanceCount = attendanceRecords.filter(r => r.status === 'completed').length;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'vod':
        return <PlayCircleIcon className="w-5 h-5" />;
      case 'assignment':
        return <ClipboardDocumentListIcon className="w-5 h-5" />;
      case 'kpi':
        return <ChartBarIcon className="w-5 h-5" />;
      case 'attendance':
        return <CalendarIcon className="w-5 h-5" />;
      default:
        return null;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'vod':
        return 'VOD';
      case 'assignment':
        return '과제';
      case 'kpi':
        return 'KPI';
      case 'attendance':
        return '출석';
      default:
        return type;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vod':
        return 'bg-blue-100 text-blue-700';
      case 'assignment':
        return 'bg-purple-100 text-purple-700';
      case 'kpi':
        return 'bg-green-100 text-green-700';
      case 'attendance':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'completed':
      case 'approved':
        return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
      case 'pending':
      case 'in_progress':
        return <MinusCircleIcon className="w-5 h-5 text-yellow-600" />;
      case 'rejected':
        return <XCircleIcon className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusLabel = (status?: string) => {
    switch (status) {
      case 'completed':
        return '완료';
      case 'in_progress':
        return '진행중';
      case 'pending':
        return '대기중';
      case 'approved':
        return '승인';
      case 'rejected':
        return '반려';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          돌아가기
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{student.name}의 학습 기록</h1>
            <p className="text-gray-600 mt-2">
              {student.team} • {student.program}
            </p>
          </div>
          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg ${
            student.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
          }`}>
            {student.name.charAt(0)}
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">VOD 학습</h3>
            <PlayCircleIcon className="w-8 h-8 text-blue-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{completedVods}개 완료</p>
          <p className="text-sm text-gray-500 mt-1">총 {totalVodTime}분 학습</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">과제 제출</h3>
            <ClipboardDocumentListIcon className="w-8 h-8 text-purple-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{assignmentRecords.length}건</p>
          <p className="text-sm text-gray-500 mt-1">{approvedAssignments}건 승인</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">KPI 제출</h3>
            <ChartBarIcon className="w-8 h-8 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{kpiRecords.length}건</p>
          <p className="text-sm text-gray-500 mt-1">제출 완료</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600">출석</h3>
            <CalendarIcon className="w-8 h-8 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold text-gray-900">{attendanceCount}회</p>
          <p className="text-sm text-gray-500 mt-1">출석률 {student.attendanceRate}%</p>
        </div>
      </div>

      {/* Learning Records Timeline */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">학습 활동 타임라인</h2>

        {learningRecords.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">학습 기록이 없습니다.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {learningRecords.map((record, index) => (
              <div
                key={record.id}
                className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getTypeColor(record.type)}`}>
                  {getTypeIcon(record.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${getTypeColor(record.type)}`}>
                          {getTypeLabel(record.type)}
                        </span>
                        {record.status && (
                          <span className="text-xs text-gray-500">
                            {getStatusLabel(record.status)}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        {record.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <ClockIcon className="w-4 h-4" />
                          {formatDate(record.date)}
                        </div>
                        {record.duration && (
                          <span>{record.duration}분</span>
                        )}
                        {record.progress !== undefined && (
                          <span>진도율 {record.progress}%</span>
                        )}
                      </div>
                      {record.details && (
                        <p className="text-sm text-gray-600 mt-2">{record.details}</p>
                      )}
                      {record.feedback && (
                        <div className="mt-2 p-3 bg-blue-50 rounded border border-blue-200">
                          <p className="text-sm text-blue-900">
                            <span className="font-medium">피드백: </span>
                            {record.feedback}
                          </p>
                        </div>
                      )}
                      {record.score !== undefined && (
                        <div className="mt-2">
                          <span className="text-sm font-medium text-gray-700">점수: </span>
                          <span className="text-sm font-bold text-primary-600">{record.score}점</span>
                        </div>
                      )}
                    </div>

                    {/* Status Icon */}
                    <div className="flex-shrink-0">
                      {getStatusIcon(record.status)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
