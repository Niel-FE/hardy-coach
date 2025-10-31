'use client';

import { useState } from 'react';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  DocumentIcon,
  LinkIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
} from '@heroicons/react/24/outline';
import Modal from '@/components/Modal';
import { getAssignmentSubmissions, getAssignedTeams, getAssignedStudents, getAssignmentComments, currentCoach, type Student } from '@/data/mockData';
import { AssignmentSubmission, AttachmentFile, AssignmentComment } from '@/types/assignment';

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<AssignmentSubmission | null>(null);
  const [isApprovalModalOpen, setIsApprovalModalOpen] = useState(false);
  const [approvalAction, setApprovalAction] = useState<'approve' | 'reject'>('approve');
  const [comments, setComments] = useState<AssignmentComment[]>([]);
  const [newComment, setNewComment] = useState('');

  // 과제 할당 폼 상태
  const [assignmentTarget, setAssignmentTarget] = useState<'all' | 'team' | 'individual'>('all');
  const [selectedTeamsForAssignment, setSelectedTeamsForAssignment] = useState<number[]>([]);
  const [selectedStudentsForAssignment, setSelectedStudentsForAssignment] = useState<number[]>([]);
  const [studentSearchQuery, setStudentSearchQuery] = useState('');
  const [teamSearchQuery, setTeamSearchQuery] = useState('');
  const [submissionFormats, setSubmissionFormats] = useState({
    essay: { enabled: true, required: false },
    file: { enabled: true, required: false },
    link: { enabled: true, required: false },
  });

  const teams = getAssignedTeams();
  const students = getAssignedStudents();
  const allSubmissions = getAssignmentSubmissions();

  // 필터링
  let filteredSubmissions = allSubmissions;

  if (activeTab !== 'all') {
    filteredSubmissions = filteredSubmissions.filter(s => {
      if (activeTab === 'pending') return s.status === 'pending';
      if (activeTab === 'approved') return s.status === 'approved';
      if (activeTab === 'rejected') return s.status === 'rejected';
      return true;
    });
  }

  if (selectedTeam) {
    filteredSubmissions = filteredSubmissions.filter(s => s.teamId === selectedTeam);
  }

  if (searchQuery) {
    filteredSubmissions = filteredSubmissions.filter(s =>
      s.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.assignmentTitle.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // 과제별로 그룹화
  const groupedByAssignment = filteredSubmissions.reduce((acc, submission) => {
    const key = submission.assignmentTitle;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(submission);
    return acc;
  }, {} as Record<string, AssignmentSubmission[]>);

  const handleApproval = (submission: AssignmentSubmission, action: 'approve' | 'reject') => {
    setSelectedSubmission(submission);
    setApprovalAction(action);
    setIsApprovalModalOpen(true);
  };

  const handleSubmitApproval = () => {
    // 실제로는 여기서 API 호출
    console.log(`${approvalAction} submission:`, selectedSubmission);
    setIsApprovalModalOpen(false);
    setIsDetailModalOpen(false);
  };

  // 파일 크기를 사람이 읽기 쉬운 형식으로 변환
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  // 파일 다운로드 핸들러
  const handleFileDownload = (file: AttachmentFile) => {
    // 실제로는 여기서 파일 다운로드 API 호출
    console.log('Downloading file:', file.name);
    // Mock: 새 탭에서 URL 열기
    window.open(file.url, '_blank');
  };

  // 상세보기 모달 열기 시 코멘트 로드
  const handleOpenDetailModal = (submission: AssignmentSubmission) => {
    setSelectedSubmission(submission);
    setComments(getAssignmentComments(submission.id));
    setNewComment('');
    setIsDetailModalOpen(true);
  };

  // 코멘트 작성 핸들러
  const handleSubmitComment = () => {
    if (!newComment.trim() || !selectedSubmission) return;

    const comment: AssignmentComment = {
      id: Date.now(),
      submissionId: selectedSubmission.id,
      authorId: currentCoach.id,
      authorName: currentCoach.name,
      authorType: 'coach',
      content: newComment.trim(),
      createdAt: new Date().toISOString(),
    };

    setComments([...comments, comment]);
    setNewComment('');
  };

  // 시간 포맷팅 함수
  const formatDateTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">과제 관리</h1>
          <p className="text-gray-600 mt-2">담당 학생들의 과제를 할당하고 검토하세요</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          과제 할당
        </button>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="학생 이름, 과제명 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Team Filter */}
          <select
            value={selectedTeam || ''}
            onChange={(e) => setSelectedTeam(e.target.value ? Number(e.target.value) : null)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">전체 팀</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>{team.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'all'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            전체 ({allSubmissions.length})
          </button>
          <button
            onClick={() => setActiveTab('pending')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'pending'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            대기중 ({allSubmissions.filter(s => s.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'approved'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            승인됨 ({allSubmissions.filter(s => s.status === 'approved').length})
          </button>
          <button
            onClick={() => setActiveTab('rejected')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'rejected'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            반려됨 ({allSubmissions.filter(s => s.status === 'rejected').length})
          </button>
        </nav>
      </div>

      {/* Submissions List - Grouped by Assignment */}
      <div className="space-y-6">
        {Object.entries(groupedByAssignment).map(([assignmentTitle, submissions]) => (
          <div key={assignmentTitle} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{assignmentTitle}</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    제출 현황: {submissions.length}명
                    {' • '}
                    승인: {submissions.filter(s => s.status === 'approved').length}
                    {' • '}
                    대기: {submissions.filter(s => s.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {submissions.map((submission) => (
                <div
                  key={submission.id}
                  onClick={() => handleOpenDetailModal(submission)}
                  className="p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="text-base font-medium text-gray-900">{submission.studentName}</h4>
                        <span className="text-sm text-gray-500">• {submission.teamName}</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          submission.status === 'approved' ? 'bg-green-100 text-green-700' :
                          submission.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {submission.status === 'approved' ? '승인됨' :
                           submission.status === 'rejected' ? '반려됨' : '대기중'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">
                        제출일: {new Date(submission.submitDate).toLocaleString('ko-KR')}
                      </p>
                      {submission.submissionUrl && (
                        <p className="text-sm text-gray-500 mt-1">
                          제출물: <span className="text-primary-600">링크 보기</span>
                        </p>
                      )}
                      {submission.attachments && submission.attachments.length > 0 && (
                        <p className="text-sm text-gray-500 mt-1">
                          첨부 파일: <span className="text-primary-600">{submission.attachments.length}개</span>
                        </p>
                      )}
                      {submission.feedback && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700">{submission.feedback}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {Object.keys(groupedByAssignment).length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <ClockIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">제출된 과제가 없습니다.</p>
          </div>
        )}
      </div>

      {/* Create Assignment Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setAssignmentTarget('all');
          setSelectedTeamsForAssignment([]);
          setSelectedStudentsForAssignment([]);
          setStudentSearchQuery('');
          setTeamSearchQuery('');
          setSubmissionFormats({
            essay: { enabled: true, required: false },
            file: { enabled: true, required: false },
            link: { enabled: true, required: false },
          });
        }}
        title="과제 할당"
        size="lg"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">과제명</label>
            <input
              type="text"
              placeholder="예: 사업계획서 1차 초안"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">설명</label>
            <textarea
              rows={4}
              placeholder="과제 내용을 자세히 설명해주세요..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">할당 대상</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="all"
                  checked={assignmentTarget === 'all'}
                  onChange={(e) => setAssignmentTarget('all')}
                  className="text-primary-600"
                />
                <span className="text-sm">전체 담당 학생 ({students.length}명)</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="team"
                  checked={assignmentTarget === 'team'}
                  onChange={(e) => setAssignmentTarget('team')}
                  className="text-primary-600"
                />
                <span className="text-sm">특정 팀 선택</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="target"
                  value="individual"
                  checked={assignmentTarget === 'individual'}
                  onChange={(e) => setAssignmentTarget('individual')}
                  className="text-primary-600"
                />
                <span className="text-sm">개별 학생 선택</span>
              </label>
            </div>
          </div>

          {/* 특정 팀 선택 UI */}
          {assignmentTarget === 'team' && (
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-3">팀 선택 ({selectedTeamsForAssignment.length}개 선택됨)</p>

              {/* 팀 검색 */}
              <div className="relative mb-3">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="팀 이름 검색..."
                  value={teamSearchQuery}
                  onChange={(e) => setTeamSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* 팀 목록 */}
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {teams
                  .filter((team) =>
                    team.name.toLowerCase().includes(teamSearchQuery.toLowerCase())
                  )
                  .map((team) => (
                    <label key={team.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedTeamsForAssignment.includes(team.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedTeamsForAssignment([...selectedTeamsForAssignment, team.id]);
                          } else {
                            setSelectedTeamsForAssignment(selectedTeamsForAssignment.filter(id => id !== team.id));
                          }
                        }}
                        className="text-primary-600"
                      />
                      <span className="text-sm text-gray-900">{team.name}</span>
                      <span className="text-xs text-gray-500">({team.memberCount}명)</span>
                    </label>
                  ))}
              </div>
            </div>
          )}

          {/* 개별 학생 선택 UI */}
          {assignmentTarget === 'individual' && (
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-3">학생 선택 ({selectedStudentsForAssignment.length}명 선택됨)</p>

              {/* 학생 검색 */}
              <div className="relative mb-3">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="학생 이름 검색..."
                  value={studentSearchQuery}
                  onChange={(e) => setStudentSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* 학생 목록 */}
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {students
                  .filter((student) =>
                    student.name.toLowerCase().includes(studentSearchQuery.toLowerCase()) ||
                    student.team.toLowerCase().includes(studentSearchQuery.toLowerCase())
                  )
                  .map((student) => (
                    <label key={student.id} className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedStudentsForAssignment.includes(student.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedStudentsForAssignment([...selectedStudentsForAssignment, student.id]);
                          } else {
                            setSelectedStudentsForAssignment(selectedStudentsForAssignment.filter(id => id !== student.id));
                          }
                        }}
                        className="text-primary-600"
                      />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.team} • {student.program}</p>
                      </div>
                    </label>
                  ))}
              </div>
            </div>
          )}

          {/* 제출 형식 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">제출 형식</label>
            <div className="space-y-3">
              {/* 서술형 */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={submissionFormats.essay.enabled}
                    onChange={(e) => {
                      setSubmissionFormats({
                        ...submissionFormats,
                        essay: { ...submissionFormats.essay, enabled: e.target.checked, required: e.target.checked ? submissionFormats.essay.required : false }
                      });
                    }}
                    className="w-4 h-4 text-primary-600"
                  />
                  <span className="text-sm font-medium text-gray-900">서술형</span>
                </div>
                {submissionFormats.essay.enabled && (
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={submissionFormats.essay.required}
                      onChange={(e) => {
                        setSubmissionFormats({
                          ...submissionFormats,
                          essay: { ...submissionFormats.essay, required: e.target.checked }
                        });
                      }}
                      className="w-4 h-4 text-red-600"
                    />
                    <span className="text-xs text-gray-600">필수</span>
                  </label>
                )}
              </div>

              {/* 파일 제출 */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={submissionFormats.file.enabled}
                    onChange={(e) => {
                      setSubmissionFormats({
                        ...submissionFormats,
                        file: { ...submissionFormats.file, enabled: e.target.checked, required: e.target.checked ? submissionFormats.file.required : false }
                      });
                    }}
                    className="w-4 h-4 text-primary-600"
                  />
                  <span className="text-sm font-medium text-gray-900">파일 제출</span>
                </div>
                {submissionFormats.file.enabled && (
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={submissionFormats.file.required}
                      onChange={(e) => {
                        setSubmissionFormats({
                          ...submissionFormats,
                          file: { ...submissionFormats.file, required: e.target.checked }
                        });
                      }}
                      className="w-4 h-4 text-red-600"
                    />
                    <span className="text-xs text-gray-600">필수</span>
                  </label>
                )}
              </div>

              {/* 링크 제출 */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={submissionFormats.link.enabled}
                    onChange={(e) => {
                      setSubmissionFormats({
                        ...submissionFormats,
                        link: { ...submissionFormats.link, enabled: e.target.checked, required: e.target.checked ? submissionFormats.link.required : false }
                      });
                    }}
                    className="w-4 h-4 text-primary-600"
                  />
                  <span className="text-sm font-medium text-gray-900">링크 제출</span>
                </div>
                {submissionFormats.link.enabled && (
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={submissionFormats.link.required}
                      onChange={(e) => {
                        setSubmissionFormats({
                          ...submissionFormats,
                          link: { ...submissionFormats.link, required: e.target.checked }
                        });
                      }}
                      className="w-4 h-4 text-red-600"
                    />
                    <span className="text-xs text-gray-600">필수</span>
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">제출 마감일</label>
              <input
                type="date"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">필수 제출 여부</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option value="true">필수</option>
                <option value="false">선택</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsCreateModalOpen(false);
                setAssignmentTarget('all');
                setSelectedTeamsForAssignment([]);
                setSelectedStudentsForAssignment([]);
                setStudentSearchQuery('');
                setTeamSearchQuery('');
                setSubmissionFormats({
                  essay: { enabled: true, required: false },
                  file: { enabled: true, required: false },
                  link: { enabled: true, required: false },
                });
              }}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              할당
            </button>
          </div>
        </form>
      </Modal>

      {/* Approval Modal */}
      <Modal
        isOpen={isApprovalModalOpen}
        onClose={() => setIsApprovalModalOpen(false)}
        title={approvalAction === 'approve' ? '과제 승인' : '과제 반려'}
      >
        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">학생</p>
            <p className="text-base font-medium text-gray-900">{selectedSubmission?.studentName}</p>
            <p className="text-sm text-gray-600 mt-2">과제</p>
            <p className="text-base font-medium text-gray-900">{selectedSubmission?.assignmentTitle}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">피드백 (필수)</label>
            <textarea
              rows={4}
              placeholder={approvalAction === 'approve' ? '승인 사유 및 피드백을 입력하세요...' : '반려 사유 및 수정 사항을 입력하세요...'}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setIsApprovalModalOpen(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              취소
            </button>
            <button
              onClick={handleSubmitApproval}
              className={`px-4 py-2 text-white rounded-lg transition-colors ${
                approvalAction === 'approve'
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {approvalAction === 'approve' ? '승인' : '반려'} 확정
            </button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title="제출물 상세"
        size="lg"
      >
        {selectedSubmission && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">학생</p>
                <p className="text-base font-medium text-gray-900">{selectedSubmission.studentName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">팀</p>
                <p className="text-base font-medium text-gray-900">{selectedSubmission.teamName}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600">과제명</p>
              <p className="text-base font-medium text-gray-900">{selectedSubmission.assignmentTitle}</p>
            </div>

            <div>
              <p className="text-sm text-gray-600">제출일</p>
              <p className="text-base font-medium text-gray-900">
                {new Date(selectedSubmission.submitDate).toLocaleString('ko-KR')}
              </p>
            </div>

            {selectedSubmission.submissionUrl && (
              <div>
                <p className="text-sm text-gray-600 mb-2">제출물 링크</p>
                <a
                  href={selectedSubmission.submissionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary-600 hover:underline"
                >
                  <LinkIcon className="w-4 h-4" />
                  {selectedSubmission.submissionUrl}
                </a>
              </div>
            )}

            {selectedSubmission.attachments && selectedSubmission.attachments.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 mb-3">첨부 파일 ({selectedSubmission.attachments.length})</p>
                <div className="space-y-2">
                  {selectedSubmission.attachments.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <DocumentIcon className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(file.size)} • {new Date(file.uploadDate).toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleFileDownload(file)}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <ArrowDownTrayIcon className="w-4 h-4" />
                        다운로드
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedSubmission.submissionNote && (
              <div>
                <p className="text-sm text-gray-600 mb-2">학생 메모</p>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-700">{selectedSubmission.submissionNote}</p>
                </div>
              </div>
            )}

            {selectedSubmission.feedback && (
              <div>
                <p className="text-sm text-gray-600 mb-2">코치 피드백</p>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-700">{selectedSubmission.feedback}</p>
                </div>
              </div>
            )}

            {/* 코멘트 섹션 */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <ChatBubbleLeftRightIcon className="w-5 h-5 text-gray-600" />
                <p className="text-sm font-medium text-gray-900">코멘트 ({comments.length})</p>
              </div>

              {/* 코멘트 목록 */}
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {comments.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">아직 코멘트가 없습니다.</p>
                ) : (
                  comments.map((comment) => (
                    <div
                      key={comment.id}
                      className={`p-3 rounded-lg ${
                        comment.authorType === 'coach'
                          ? 'bg-primary-50 border border-primary-200'
                          : 'bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-medium ${
                            comment.authorType === 'coach' ? 'text-primary-700' : 'text-gray-700'
                          }`}>
                            {comment.authorName}
                          </span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            comment.authorType === 'coach'
                              ? 'bg-primary-100 text-primary-600'
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {comment.authorType === 'coach' ? '코치' : '학생'}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">{formatDateTime(comment.createdAt)}</span>
                      </div>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap">{comment.content}</p>
                    </div>
                  ))
                )}
              </div>

              {/* 코멘트 작성 */}
              <div className="flex gap-2">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmitComment();
                    }
                  }}
                  placeholder="코멘트를 입력하세요... (Shift+Enter: 줄바꿈)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  rows={2}
                />
                <button
                  onClick={handleSubmitComment}
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <PaperAirplaneIcon className="w-4 h-4" />
                  전송
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600 mb-2">상태</p>
              <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${
                selectedSubmission.status === 'approved' ? 'bg-green-100 text-green-700' :
                selectedSubmission.status === 'rejected' ? 'bg-red-100 text-red-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {selectedSubmission.status === 'approved' ? '승인됨' :
                 selectedSubmission.status === 'rejected' ? '반려됨' : '대기중'}
              </span>
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-200 mt-6">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                닫기
              </button>
              {selectedSubmission.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleApproval(selectedSubmission, 'reject')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    <XCircleIcon className="w-5 h-5" />
                    반려
                  </button>
                  <button
                    onClick={() => handleApproval(selectedSubmission, 'approve')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                  >
                    <CheckCircleIcon className="w-5 h-5" />
                    승인
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
