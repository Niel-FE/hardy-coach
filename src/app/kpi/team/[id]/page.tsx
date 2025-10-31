'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeftIcon,
  ChartBarIcon,
  UsersIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { TeamKPIGoal, TeamKPIDetail } from '@/types/kpi';
import { getKPISubmissions, getAssignedStudents } from '@/data/mockData';
import Modal from '@/components/Modal';

// Mock team KPI goals (same as main page)
const mockTeamKPIGoals: TeamKPIGoal[] = [
  {
    id: 1,
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    goalName: '주차별 학습 목표 100% 달성',
    description: '모든 팀원이 주차별로 설정된 학습 목표를 100% 달성하는 것을 목표로 합니다',
    startDate: '2025-10-01',
    endDate: '2025-12-31',
    progressDisplayType: 'bar',
    status: 'active',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-01',
  },
  {
    id: 2,
    teamId: 2,
    teamName: '팀B',
    programId: 2,
    programName: '하나유니브',
    goalName: '팀 프로젝트 우수상 수상',
    description: '최종 팀 프로젝트에서 우수상 이상을 받기 위한 목표입니다',
    startDate: '2025-10-01',
    endDate: '2025-12-20',
    progressDisplayType: 'pie',
    status: 'active',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-05',
  },
  {
    id: 3,
    teamId: 3,
    teamName: '팀C',
    programId: 3,
    programName: 'SuTEAM',
    goalName: '전원 수료 달성',
    description: '팀원 전원이 성공적으로 프로그램을 수료하는 것을 목표로 합니다',
    startDate: '2025-10-01',
    endDate: '2025-12-31',
    progressDisplayType: 'number',
    status: 'active',
    createdAt: '2025-09-28',
    updatedAt: '2025-10-10',
  },
];

// Mock team KPI details - Initial state
const initialMockTeamKPIDetails: TeamKPIDetail[] = [
  {
    id: 1,
    teamGoalId: 1,
    name: 'VOD 학습 완료율',
    description: '주차별 필수 VOD 100% 시청',
    targetValue: 100,
    unit: '%',
    assignedStudents: [
      { studentId: 1, studentName: '홍길동', currentValue: 85, progress: 85 },
      { studentId: 2, studentName: '김철수', currentValue: 70, progress: 70 },
      { studentId: 3, studentName: '이영희', currentValue: 92, progress: 92 },
    ],
    totalCurrentValue: 82,
    totalProgress: 82,
    status: 'in_progress',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-20',
  },
  {
    id: 2,
    teamGoalId: 1,
    name: '과제 제출률',
    description: '주간 과제 100% 제출',
    targetValue: 100,
    unit: '%',
    assignedStudents: [
      { studentId: 1, studentName: '홍길동', currentValue: 90, progress: 90 },
      { studentId: 2, studentName: '김철수', currentValue: 85, progress: 85 },
      { studentId: 3, studentName: '이영희', currentValue: 100, progress: 100 },
    ],
    totalCurrentValue: 92,
    totalProgress: 92,
    status: 'in_progress',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-20',
  },
  {
    id: 3,
    teamGoalId: 2,
    name: '프로젝트 진행률',
    description: '팀 프로젝트 마일스톤 달성',
    targetValue: 100,
    unit: '%',
    assignedStudents: [
      { studentId: 6, studentName: '강수진', currentValue: 65, progress: 65 },
      { studentId: 7, studentName: '윤서연', currentValue: 75, progress: 75 },
      { studentId: 8, studentName: '정재훈', currentValue: 80, progress: 80 },
    ],
    totalCurrentValue: 73,
    totalProgress: 73,
    status: 'in_progress',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-15',
  },
  {
    id: 4,
    teamGoalId: 2,
    name: '발표 준비도',
    description: '최종 발표 준비 완료',
    targetValue: 100,
    unit: '%',
    assignedStudents: [
      { studentId: 6, studentName: '강수진', currentValue: 60, progress: 60 },
      { studentId: 7, studentName: '윤서연', currentValue: 70, progress: 70 },
      { studentId: 8, studentName: '정재훈', currentValue: 65, progress: 65 },
    ],
    totalCurrentValue: 65,
    totalProgress: 65,
    status: 'in_progress',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-15',
  },
  {
    id: 5,
    teamGoalId: 3,
    name: '출석률',
    description: '전체 세션 출석률 95% 이상',
    targetValue: 95,
    unit: '%',
    assignedStudents: [
      { studentId: 12, studentName: '오세훈', currentValue: 100, progress: 100 },
      { studentId: 13, studentName: '배수지', currentValue: 98, progress: 98 },
      { studentId: 14, studentName: '서준영', currentValue: 95, progress: 95 },
      { studentId: 15, studentName: '남궁민', currentValue: 97, progress: 97 },
    ],
    totalCurrentValue: 98,
    totalProgress: 98,
    status: 'in_progress',
    createdAt: '2025-09-28',
    updatedAt: '2025-10-10',
  },
];

export default function TeamKPIDetailPage() {
  const params = useParams();
  const router = useRouter();
  const goalId = Number(params.id);

  const [details, setDetails] = useState<TeamKPIDetail[]>(initialMockTeamKPIDetails);
  const [isStudentDetailModalOpen, setIsStudentDetailModalOpen] = useState(false);
  const [isAddKPIModalOpen, setIsAddKPIModalOpen] = useState(false);
  const [editingDetail, setEditingDetail] = useState<TeamKPIDetail | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<{
    studentId: number;
    studentName: string;
    kpiDetailId: number;
    kpiDetailName: string;
  } | null>(null);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<number | null>(null);
  const [commentText, setCommentText] = useState('');

  // KPI Form State
  const [kpiFormData, setKpiFormData] = useState({
    name: '',
    description: '',
    targetValue: 0,
    unit: '',
    assignedStudentIds: [] as number[],
    dueDate: '',
  });

  const goal = mockTeamKPIGoals.find(g => g.id === goalId);
  const filteredDetails = details.filter(d => d.teamGoalId === goalId);
  const allSubmissions = getKPISubmissions();
  const allStudents = getAssignedStudents();

  // Get team members
  const teamMembers = goal ? allStudents.filter(s => s.teamId === goal.teamId) : [];

  if (!goal) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">팀 KPI 목표를 찾을 수 없습니다.</p>
        <button
          onClick={() => router.push('/kpi')}
          className="mt-4 text-primary-600 hover:text-primary-700"
        >
          목록으로 돌아가기
        </button>
      </div>
    );
  }

  // Calculate overall progress
  const overallProgress = filteredDetails.length > 0
    ? Math.round(filteredDetails.reduce((sum, d) => sum + d.totalProgress, 0) / filteredDetails.length)
    : 0;

  const getStatusBadge = (status: TeamKPIGoal['status']) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800',
      cancelled: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      active: '진행 중',
      completed: '완료',
      cancelled: '취소됨',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getDetailStatusBadge = (status: TeamKPIDetail['status']) => {
    const styles = {
      not_started: 'bg-gray-100 text-gray-800',
      in_progress: 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
    };
    const labels = {
      not_started: '시작 전',
      in_progress: '진행 중',
      completed: '완료',
    };
    const icons = {
      not_started: ClockIcon,
      in_progress: ClockIcon,
      completed: CheckCircleIcon,
    };
    const Icon = icons[status];

    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        <Icon className="w-3 h-3" />
        {labels[status]}
      </span>
    );
  };

  const handleStudentClick = (studentId: number, studentName: string, kpiDetailId: number, kpiDetailName: string) => {
    setSelectedStudent({ studentId, studentName, kpiDetailId, kpiDetailName });
    setIsStudentDetailModalOpen(true);
  };

  const handleSubmissionClick = (submissionId: number) => {
    setSelectedSubmissionId(submissionId);
  };

  const handleSubmitComment = () => {
    console.log('Submit comment:', commentText, 'for submission:', selectedSubmissionId);
    alert('코멘트가 저장되었습니다.');
    setCommentText('');
  };

  // Handle Add KPI Detail
  const handleAddKPIDetail = () => {
    setEditingDetail(null);
    setKpiFormData({
      name: '',
      description: '',
      targetValue: 0,
      unit: '',
      assignedStudentIds: [],
      dueDate: '',
    });
    setIsAddKPIModalOpen(true);
  };

  // Handle Edit KPI Detail
  const handleEditKPIDetail = (detail: TeamKPIDetail) => {
    setEditingDetail(detail);
    setKpiFormData({
      name: detail.name,
      description: detail.description,
      targetValue: detail.targetValue,
      unit: detail.unit,
      assignedStudentIds: detail.assignedStudents?.map(s => s.studentId) || [],
      dueDate: detail.dueDate || '',
    });
    setIsAddKPIModalOpen(true);
  };

  // Handle Save KPI Detail
  const handleSaveKPIDetail = () => {
    // Validation
    if (!kpiFormData.name.trim()) {
      alert('KPI 이름을 입력해주세요');
      return;
    }
    if (kpiFormData.targetValue <= 0) {
      alert('목표값을 입력해주세요');
      return;
    }
    if (!kpiFormData.unit.trim()) {
      alert('단위를 입력해주세요');
      return;
    }
    if (kpiFormData.assignedStudentIds.length === 0) {
      alert('담당 팀원을 최소 한 명 선택해주세요');
      return;
    }

    // Get assigned students info
    const assignedStudents = teamMembers
      .filter(m => kpiFormData.assignedStudentIds.includes(m.id))
      .map(m => ({
        studentId: m.id,
        studentName: m.name,
        currentValue: 0,
        progress: 0,
      }));

    if (editingDetail) {
      // Update existing detail
      setDetails(prev =>
        prev.map(d =>
          d.id === editingDetail.id
            ? {
                ...d,
                name: kpiFormData.name,
                description: kpiFormData.description,
                targetValue: kpiFormData.targetValue,
                unit: kpiFormData.unit,
                assignedStudents,
                dueDate: kpiFormData.dueDate || undefined,
                updatedAt: new Date().toISOString().split('T')[0],
              }
            : d
        )
      );
      alert('세부 KPI가 수정되었습니다');
    } else {
      // Create new detail
      const newDetail: TeamKPIDetail = {
        id: Math.max(...details.map(d => d.id), 0) + 1,
        teamGoalId: goal.id,
        name: kpiFormData.name,
        description: kpiFormData.description,
        targetValue: kpiFormData.targetValue,
        unit: kpiFormData.unit,
        assignedStudents,
        totalCurrentValue: 0,
        totalProgress: 0,
        status: 'not_started',
        dueDate: kpiFormData.dueDate || undefined,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setDetails(prev => [...prev, newDetail]);
      alert('세부 KPI가 추가되었습니다');
    }

    // Reset and close
    setIsAddKPIModalOpen(false);
    setEditingDetail(null);
    setKpiFormData({
      name: '',
      description: '',
      targetValue: 0,
      unit: '',
      assignedStudentIds: [],
      dueDate: '',
    });
  };

  // Handle Delete KPI Detail
  const handleDeleteKPIDetail = (detail: TeamKPIDetail) => {
    if (confirm(`"${detail.name}" 세부 KPI를 삭제하시겠습니까?`)) {
      setDetails(prev => prev.filter(d => d.id !== detail.id));
      alert('세부 KPI가 삭제되었습니다');
    }
  };

  // Get student submissions for modal
  const studentSubmissions = selectedStudent
    ? allSubmissions.filter(
        s => s.type === 'team' &&
             s.studentId === selectedStudent.studentId &&
             s.teamKpiDetailId === selectedStudent.kpiDetailId
      ).sort((a, b) => new Date(b.submitDate).getTime() - new Date(a.submitDate).getTime())
    : [];

  const selectedSubmission = selectedSubmissionId
    ? studentSubmissions.find(s => s.id === selectedSubmissionId)
    : null;

  const getSubmissionStatusBadge = (status: string) => {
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
    } else {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700">
          <ClockIcon className="w-3 h-3" />
          대기중
        </span>
      );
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

      {/* Goal Header */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="bg-primary-100 p-4 rounded-full">
              <ChartBarIcon className="w-8 h-8 text-primary-600" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{goal.goalName}</h1>
              <p className="text-gray-600">{goal.description}</p>
            </div>
          </div>
          {getStatusBadge(goal.status)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
          <div>
            <p className="text-sm text-gray-600 mb-1">팀</p>
            <div className="flex items-center gap-2">
              <UsersIcon className="w-5 h-5 text-gray-400" />
              <p className="font-medium text-gray-900">{goal.teamName}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">프로그램</p>
            <p className="font-medium text-gray-900">{goal.programName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">기간</p>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-gray-400" />
              <p className="font-medium text-gray-900">
                {goal.startDate} ~ {goal.endDate}
              </p>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">전체 진행률</p>
            <p className="text-2xl font-bold text-primary-600">{overallProgress}%</p>
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">전체 진행률</h2>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-primary-600 h-4 rounded-full transition-all flex items-center justify-end pr-2"
            style={{ width: `${overallProgress}%` }}
          >
            {overallProgress > 10 && (
              <span className="text-xs font-medium text-white">{overallProgress}%</span>
            )}
          </div>
        </div>
        <div className="mt-4 flex justify-between text-sm text-gray-600">
          <span>시작: {goal.startDate}</span>
          <span>종료: {goal.endDate}</span>
        </div>
      </div>

      {/* KPI Details List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">세부 KPI 목록 ({filteredDetails.length})</h2>
          <button
            onClick={handleAddKPIDetail}
            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            세부 KPI 추가
          </button>
        </div>

        {filteredDetails.length > 0 ? (
          filteredDetails.map((detail) => (
            <div key={detail.id} className="bg-white border rounded-lg p-6">
              {/* Detail Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{detail.name}</h3>
                    {getDetailStatusBadge(detail.status)}
                  </div>
                  <p className="text-sm text-gray-600">{detail.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right mr-4">
                    <p className="text-sm text-gray-600">목표값</p>
                    <p className="text-xl font-bold text-blue-600">
                      {detail.targetValue.toLocaleString()}{detail.unit}
                    </p>
                  </div>
                  <button
                    onClick={() => handleEditKPIDetail(detail)}
                    className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
                    title="수정"
                  >
                    <PencilIcon className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteKPIDetail(detail)}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="삭제"
                  >
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">전체 진행률</span>
                  <span className="font-medium text-gray-900">{detail.totalProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      detail.totalProgress >= 100 ? 'bg-green-600' :
                      detail.totalProgress >= 70 ? 'bg-primary-600' :
                      'bg-yellow-600'
                    }`}
                    style={{ width: `${detail.totalProgress}%` }}
                  />
                </div>
              </div>

              {/* Students List */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">할당된 팀원 ({detail.assignedStudents.length}명)</p>
                {detail.assignedStudents.length > 0 ? (
                  <div className="space-y-2">
                    {detail.assignedStudents.map((student) => (
                      <div
                        key={student.studentId}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        onClick={() => handleStudentClick(student.studentId, student.studentName, detail.id, detail.name)}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-700">
                              {student.studentName[0]}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{student.studentName}</p>
                            <div className="flex items-center gap-4 mt-1">
                              <span className="text-sm text-gray-600">
                                현재값: {student.currentValue.toLocaleString()}{detail.unit}
                              </span>
                              <span className="text-sm text-gray-600">
                                진행률: {student.progress}%
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-24">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full transition-all ${
                                  student.progress >= 100 ? 'bg-green-600' :
                                  student.progress >= 70 ? 'bg-primary-600' :
                                  'bg-yellow-600'
                                }`}
                                style={{ width: `${Math.min(student.progress, 100)}%` }}
                              />
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStudentClick(student.studentId, student.studentName, detail.id, detail.name);
                            }}
                            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                          >
                            상세보기 →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                    <p className="text-sm text-yellow-800">
                      이 KPI에 할당된 팀원이 없습니다. 수정 버튼을 눌러 팀원을 할당해주세요.
                    </p>
                  </div>
                )}
              </div>

              {/* Meta Info */}
              <div className="mt-4 pt-4 border-t flex justify-between text-sm text-gray-600">
                <span>생성일: {detail.createdAt}</span>
                <span>최종 업데이트: {detail.updatedAt}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white border rounded-lg">
            <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 mb-2">등록된 세부 KPI가 없습니다</p>
            <button
              onClick={handleAddKPIDetail}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              세부 KPI 추가하기 →
            </button>
          </div>
        )}
      </div>

      {/* Student Detail Modal */}
      <Modal
        isOpen={isStudentDetailModalOpen}
        onClose={() => {
          setIsStudentDetailModalOpen(false);
          setSelectedStudent(null);
          setSelectedSubmissionId(null);
          setCommentText('');
        }}
        title={selectedStudent ? `${selectedStudent.studentName} - ${selectedStudent.kpiDetailName}` : '팀원 상세'}
        size="xl"
      >
        {selectedStudent && (
          <div className="flex gap-6 h-[600px]">
            {/* Left: Submission List */}
            <div className="w-1/3 border-r pr-6 overflow-y-auto">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  제출 내역 ({studentSubmissions.length}건)
                </h3>
                <p className="text-sm text-gray-600">제출물을 선택하여 상세 내용을 확인하세요</p>
              </div>

              {studentSubmissions.length > 0 ? (
                <div className="space-y-2">
                  {studentSubmissions.map((submission) => {
                    const achievementRate = Math.round((submission.actualValue / submission.targetValue) * 100);
                    const isSelected = selectedSubmissionId === submission.id;

                    return (
                      <div
                        key={submission.id}
                        onClick={() => handleSubmissionClick(submission.id)}
                        className={`border rounded-lg p-3 cursor-pointer transition-all ${
                          isSelected ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900">
                              {submission.week}주차
                            </span>
                            {getSubmissionStatusBadge(submission.status)}
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(submission.submitDate).toLocaleDateString('ko-KR')}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-600">달성률</span>
                          <span className={`text-sm font-bold ${
                            achievementRate >= 100 ? 'text-green-600' :
                            achievementRate >= 70 ? 'text-primary-600' :
                            'text-yellow-600'
                          }`}>
                            {achievementRate}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                  <ClockIcon className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-500">아직 제출 내역이 없습니다.</p>
                </div>
              )}
            </div>

            {/* Right: Submission Detail */}
            <div className="flex-1 overflow-y-auto">
              {selectedSubmission ? (
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-gray-900">{selectedSubmission.week}주차 제출물</h3>
                        {getSubmissionStatusBadge(selectedSubmission.status)}
                      </div>
                      <p className="text-sm text-gray-600">
                        제출일: {new Date(selectedSubmission.submitDate).toLocaleString('ko-KR')}
                      </p>
                    </div>
                  </div>

                  {/* Achievement */}
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="grid grid-cols-2 gap-6 mb-4">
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
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-700">달성률</p>
                      <span className="text-xl font-bold text-gray-900">
                        {Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100) >= 100 ? 'bg-green-600' :
                          Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100) >= 70 ? 'bg-primary-600' :
                          'bg-yellow-600'
                        }`}
                        style={{ width: `${Math.min(Math.round((selectedSubmission.actualValue / selectedSubmission.targetValue) * 100), 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Evidence */}
                  {selectedSubmission.evidence && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">증빙 내용</p>
                      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.evidence}</p>
                      </div>
                    </div>
                  )}

                  {/* Evidence Files */}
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

                  {/* Evidence Links */}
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

                  {/* Student Note */}
                  {selectedSubmission.note && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">학생 메모</p>
                      <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.note}</p>
                      </div>
                    </div>
                  )}

                  {/* Coach Feedback */}
                  {selectedSubmission.feedback && (
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">코치 피드백</p>
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <p className="text-sm text-gray-800 whitespace-pre-wrap">{selectedSubmission.feedback}</p>
                      </div>
                    </div>
                  )}

                  {/* Comment Section for Pending */}
                  {selectedSubmission.status === 'pending' && (
                    <div className="pt-4 border-t">
                      <label className="block text-sm font-medium text-gray-700 mb-2">코치 코멘트 작성</label>
                      <textarea
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        rows={4}
                        placeholder="학생에게 전달할 코멘트를 작성하세요..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          onClick={handleSubmitComment}
                          disabled={!commentText.trim()}
                          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                        >
                          코멘트 저장
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <ClockIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">제출물을 선택하여 상세 내용을 확인하세요</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Add/Edit KPI Detail Modal */}
      <Modal
        isOpen={isAddKPIModalOpen}
        onClose={() => {
          setIsAddKPIModalOpen(false);
          setEditingDetail(null);
        }}
        title={editingDetail ? '세부 KPI 수정' : '세부 KPI 추가'}
        size="lg"
      >
        <div className="space-y-4">
          {/* KPI Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              KPI 이름 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={kpiFormData.name}
              onChange={(e) => setKpiFormData({ ...kpiFormData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="예: 주간 출석률 달성"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">설명</label>
            <textarea
              value={kpiFormData.description}
              onChange={(e) => setKpiFormData({ ...kpiFormData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="세부 KPI에 대한 설명"
            />
          </div>

          {/* Target Value and Unit */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                목표값 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={kpiFormData.targetValue}
                onChange={(e) => setKpiFormData({ ...kpiFormData, targetValue: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                단위 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={kpiFormData.unit}
                onChange={(e) => setKpiFormData({ ...kpiFormData, unit: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="%, 시간, 회"
              />
            </div>
          </div>

          {/* Assigned Students */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              담당 팀원 <span className="text-red-500">*</span>
            </label>
            <div className="border border-gray-300 rounded-lg p-4 max-h-48 overflow-y-auto">
              {teamMembers.length === 0 ? (
                <p className="text-sm text-gray-500">팀원이 없습니다</p>
              ) : (
                <div className="space-y-2">
                  {teamMembers.map((member) => (
                    <label
                      key={member.id}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={kpiFormData.assignedStudentIds.includes(member.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setKpiFormData({
                              ...kpiFormData,
                              assignedStudentIds: [...kpiFormData.assignedStudentIds, member.id],
                            });
                          } else {
                            setKpiFormData({
                              ...kpiFormData,
                              assignedStudentIds: kpiFormData.assignedStudentIds.filter((id) => id !== member.id),
                            });
                          }
                        }}
                        className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm text-gray-900">{member.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {kpiFormData.assignedStudentIds.length > 0
                ? `${kpiFormData.assignedStudentIds.length}명 선택됨`
                : '팀원을 최소 1명 이상 선택하세요'}
            </p>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">마감일 (선택)</label>
            <input
              type="date"
              value={kpiFormData.dueDate}
              onChange={(e) => setKpiFormData({ ...kpiFormData, dueDate: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex gap-3 mt-6 pt-6 border-t">
          <button
            onClick={handleSaveKPIDetail}
            className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            {editingDetail ? '수정하기' : '추가하기'}
          </button>
          <button
            onClick={() => {
              setIsAddKPIModalOpen(false);
              setEditingDetail(null);
            }}
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            취소
          </button>
        </div>
      </Modal>
    </div>
  );
}
