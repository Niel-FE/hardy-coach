'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeftIcon,
  AcademicCapIcon,
  MagnifyingGlassIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import { ProgramKPI } from '@/types/kpi';
import { getKPISubmissions, getAssignedStudents } from '@/data/mockData';
import Modal from '@/components/Modal';

// Mock required KPIs (same as main page)
const mockRequiredKPIs: ProgramKPI[] = [
  {
    id: 1,
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    kpiTemplateId: 1,
    kpiName: '월 매출액',
    targetValue: 1000000,
    unit: '원',
    isRequired: true,
    createdAt: '2025-10-01',
  },
  {
    id: 2,
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    kpiTemplateId: 2,
    kpiName: '고객 수',
    targetValue: 10,
    unit: '명',
    isRequired: true,
    createdAt: '2025-10-01',
  },
  {
    id: 3,
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    kpiTemplateId: 3,
    kpiName: 'SNS 팔로워',
    targetValue: 200,
    unit: '명',
    isRequired: true,
    createdAt: '2025-10-01',
  },
  {
    id: 4,
    programId: 2,
    programName: '하나유니브',
    kpiTemplateId: 4,
    kpiName: '출석률',
    targetValue: 90,
    unit: '%',
    isRequired: true,
    createdAt: '2025-10-01',
  },
  {
    id: 5,
    programId: 2,
    programName: '하나유니브',
    kpiTemplateId: 5,
    kpiName: '과제 제출률',
    targetValue: 90,
    unit: '%',
    isRequired: true,
    createdAt: '2025-10-01',
  },
  {
    id: 6,
    programId: 3,
    programName: 'SuTEAM',
    kpiTemplateId: 4,
    kpiName: '출석률',
    targetValue: 95,
    unit: '%',
    isRequired: true,
    createdAt: '2025-09-28',
  },
];

export default function RequiredKPIDetailPage() {
  const params = useParams();
  const router = useRouter();
  const kpiId = Number(params.id);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'submitted' | 'not_submitted'>('all');
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<number | null>(null);
  const [commentText, setCommentText] = useState('');

  const kpi = mockRequiredKPIs.find(k => k.id === kpiId);
  const allStudents = getAssignedStudents();
  const allSubmissions = getKPISubmissions();

  if (!kpi) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">필수 KPI를 찾을 수 없습니다.</p>
        <button
          onClick={() => router.push('/kpi')}
          className="mt-4 text-primary-600 hover:text-primary-700"
        >
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  // Get students in this program
  const programStudents = allStudents.filter(s => s.programId === kpi.programId);

  // Get submissions for this KPI
  const kpiSubmissions = allSubmissions.filter(
    s => s.type === 'required' && s.programKpiId === kpiId
  );

  // Create student status list
  const studentStatuses = programStudents.map(student => {
    const submissions = kpiSubmissions.filter(s => s.studentId === student.id);
    const latestSubmission = submissions.sort((a, b) =>
      new Date(b.submitDate).getTime() - new Date(a.submitDate).getTime()
    )[0];

    return {
      ...student,
      hasSubmitted: submissions.length > 0,
      submissionCount: submissions.length,
      latestSubmission,
      status: latestSubmission?.status || 'not_submitted',
      lastSubmitDate: latestSubmission?.submitDate,
      achievementRate: latestSubmission
        ? Math.round((latestSubmission.actualValue / latestSubmission.targetValue) * 100)
        : 0,
    };
  });

  // Filter students
  const filteredStudents = studentStatuses.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.team.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'submitted' && student.hasSubmitted) ||
      (statusFilter === 'not_submitted' && !student.hasSubmitted);

    return matchesSearch && matchesStatus;
  });

  // Calculate stats
  const stats = {
    total: programStudents.length,
    submitted: studentStatuses.filter(s => s.hasSubmitted).length,
    notSubmitted: studentStatuses.filter(s => !s.hasSubmitted).length,
    approved: studentStatuses.filter(s => s.status === 'approved').length,
    pending: studentStatuses.filter(s => s.status === 'pending').length,
    rejected: studentStatuses.filter(s => s.status === 'rejected').length,
    avgAchievementRate: studentStatuses.length > 0
      ? Math.round(studentStatuses.reduce((sum, s) => sum + s.achievementRate, 0) / studentStatuses.length)
      : 0,
  };

  const getStatusBadge = (status: string) => {
    if (status === 'approved') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
          <CheckCircleIcon className="w-3 h-3" />
          승인됨
        </span>
      );
    } else if (status === 'rejected') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">
          <XCircleIcon className="w-3 h-3" />
          반려됨
        </span>
      );
    } else if (status === 'pending') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
          <ClockIcon className="w-3 h-3" />
          대기중
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
          <XCircleIcon className="w-3 h-3" />
          미제출
        </span>
      );
    }
  };

  const selectedSubmission = selectedSubmissionId
    ? allSubmissions.find(s => s.id === selectedSubmissionId)
    : null;

  const handleApprove = () => {
    if (!commentText.trim()) {
      alert('승인 코멘트를 작성해주세요.');
      return;
    }
    console.log('Approve submission:', selectedSubmissionId, 'with comment:', commentText);
    alert('제출물이 승인되었습니다.');
    setCommentText('');
    setIsDetailModalOpen(false);
    setSelectedSubmissionId(null);
  };

  const handleReject = () => {
    if (!commentText.trim()) {
      alert('반려 사유를 작성해주세요.');
      return;
    }
    console.log('Reject submission:', selectedSubmissionId, 'with comment:', commentText);
    alert('제출물이 반려되었습니다.');
    setCommentText('');
    setIsDetailModalOpen(false);
    setSelectedSubmissionId(null);
  };

  const handleRowClick = (student: typeof studentStatuses[0]) => {
    if (student.latestSubmission) {
      setSelectedSubmissionId(student.latestSubmission.id);
      setIsDetailModalOpen(true);
    }
  };

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => router.push('/kpi')}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeftIcon className="w-5 h-5" />
        <span>목록으로 돌아가기</span>
      </button>

      {/* KPI Header */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="bg-blue-100 p-4 rounded-full">
              <AcademicCapIcon className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-gray-900">{kpi.kpiName}</h1>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">
                  필수
                </span>
              </div>
              <p className="text-gray-600">프로그램: {kpi.programName}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">목표값</p>
            <p className="text-3xl font-bold text-blue-600">
              {kpi.targetValue.toLocaleString()}{kpi.unit}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-600">전체 교육생</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}명</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-600">제출 완료</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.submitted}명</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-600">미제출</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{stats.notSubmitted}명</p>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <p className="text-sm text-gray-600">평균 달성률</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{stats.avgAchievementRate}%</p>
        </div>
      </div>

      {/* Status Summary */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">승인됨</p>
            <p className="text-xl font-bold text-green-600">{stats.approved}명</p>
          </div>
          <div className="text-center border-l border-r">
            <p className="text-sm text-gray-600 mb-1">검토 대기</p>
            <p className="text-xl font-bold text-yellow-600">{stats.pending}명</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">반려됨</p>
            <p className="text-xl font-bold text-red-600">{stats.rejected}명</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border rounded-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="학생 이름, 팀명으로 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {[
              { value: 'all', label: '전체' },
              { value: 'submitted', label: '제출 완료' },
              { value: 'not_submitted', label: '미제출' },
            ].map((status) => (
              <button
                key={status.value}
                onClick={() => setStatusFilter(status.value as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  statusFilter === status.value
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

      {/* Students Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  학생
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  팀
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  제출 횟수
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  달성률
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  최근 제출일
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  onClick={() => handleRowClick(student)}
                  className={`transition-colors ${
                    student.latestSubmission
                      ? 'hover:bg-gray-50 cursor-pointer'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-primary-700">
                          {student.name[0]}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-900">{student.team}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{student.submissionCount}회</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {student.hasSubmitted ? (
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              student.achievementRate >= 100 ? 'bg-green-600' :
                              student.achievementRate >= 70 ? 'bg-primary-600' :
                              'bg-yellow-600'
                            }`}
                            style={{ width: `${Math.min(student.achievementRate, 100)}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{student.achievementRate}%</span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(student.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {student.lastSubmitDate ? (
                      <span className="text-sm text-gray-900">
                        {new Date(student.lastSubmitDate).toLocaleDateString('ko-KR')}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">검색 결과가 없습니다.</p>
            </div>
          )}
        </div>
      </div>

      {/* Submission Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => {
          setIsDetailModalOpen(false);
          setSelectedSubmissionId(null);
          setCommentText('');
        }}
        title="KPI 제출물 상세"
        size="lg"
      >
        {selectedSubmission && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">주차</p>
                <p className="text-base font-semibold text-primary-600">{selectedSubmission.week}주차</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">학생</p>
                <p className="text-base font-medium text-gray-900">{selectedSubmission.studentName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">팀</p>
                <p className="text-base font-medium text-gray-900">{selectedSubmission.teamName}</p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">제출값</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {selectedSubmission.actualValue.toLocaleString()}{selectedSubmission.unit}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">목표값</p>
                  <p className="text-2xl font-bold text-gray-700">
                    {selectedSubmission.targetValue.toLocaleString()}{selectedSubmission.unit}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">달성률</p>
                  <span className="text-xl font-bold text-gray-900">
                    {Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100)}%
                  </span>
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div
                    className={`h-4 rounded-full transition-all ${
                      Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100) >= 100 ? 'bg-green-600' :
                      Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100) >= 70 ? 'bg-yellow-600' :
                      'bg-red-600'
                    }`}
                    style={{ width: `${Math.min(Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100), 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {selectedSubmission.evidence && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">증빙 내용</p>
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.evidence}</p>
                </div>
              </div>
            )}

            {selectedSubmission.evidenceFiles && selectedSubmission.evidenceFiles.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">증빙 파일 ({selectedSubmission.evidenceFiles.length})</p>
                <div className="space-y-2">
                  {selectedSubmission.evidenceFiles.map((file, index) => (
                    <a
                      key={index}
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{file.name}</p>
                          {file.size && <p className="text-xs text-gray-500">{file.size}</p>}
                        </div>
                      </div>
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {selectedSubmission.evidenceLinks && selectedSubmission.evidenceLinks.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">증빙 링크 ({selectedSubmission.evidenceLinks.length})</p>
                <div className="space-y-2">
                  {selectedSubmission.evidenceLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        <p className="text-sm font-medium text-gray-900">{link.title}</p>
                      </div>
                      <svg className="w-4 h-4 text-gray-400 group-hover:text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {selectedSubmission.note && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">학생 메모</p>
                <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.note}</p>
                </div>
              </div>
            )}

            {selectedSubmission.feedback && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">코치 피드백</p>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.feedback}</p>
                </div>
              </div>
            )}

            <div className="pt-2">
              <p className="text-sm text-gray-600 mb-2">제출 상태</p>
              {getStatusBadge(selectedSubmission.status)}
            </div>

            {/* Comment Section for Pending */}
            {selectedSubmission.status === 'pending' && (
              <div className="pt-4 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-2">코치 코멘트 작성</label>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={4}
                  placeholder="승인 또는 반려 시 학생에게 전달할 코멘트를 작성하세요..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
                <div className="flex justify-end gap-3 mt-3">
                  <button
                    onClick={handleReject}
                    disabled={!commentText.trim()}
                    className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                  >
                    반려
                  </button>
                  <button
                    onClick={handleApprove}
                    disabled={!commentText.trim()}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                  >
                    승인
                  </button>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t">
              <button
                onClick={() => {
                  setIsDetailModalOpen(false);
                  setSelectedSubmissionId(null);
                  setCommentText('');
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
