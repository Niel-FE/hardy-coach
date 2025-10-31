'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MagnifyingGlassIcon,
  ChartBarIcon,
  UsersIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';
import { getKPISubmissions, getAssignedTeams, getAssignedStudents } from '@/data/mockData';
import { TeamKPIGoal, TeamKPIDetail, ProgramKPI } from '@/types/kpi';

// Mock team KPI goals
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

// Mock team KPI details
const mockTeamKPIDetails: TeamKPIDetail[] = [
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
    teamGoalId: 2,
    name: '프로젝트 진행률',
    description: '팀 프로젝트 마일스톤 달성',
    targetValue: 100,
    unit: '%',
    assignedStudents: [
      { studentId: 6, studentName: '강수진', currentValue: 65, progress: 65 },
      { studentId: 7, studentName: '윤서연', currentValue: 75, progress: 75 },
    ],
    totalCurrentValue: 70,
    totalProgress: 70,
    status: 'in_progress',
    createdAt: '2025-10-01',
    updatedAt: '2025-10-15',
  },
  {
    id: 3,
    teamGoalId: 3,
    name: '출석률',
    description: '전체 세션 출석률 95% 이상',
    targetValue: 95,
    unit: '%',
    assignedStudents: [
      { studentId: 12, studentName: '오세훈', currentValue: 100, progress: 100 },
      { studentId: 13, studentName: '배수지', currentValue: 98, progress: 98 },
      { studentId: 14, studentName: '서준영', currentValue: 95, progress: 95 },
    ],
    totalCurrentValue: 98,
    totalProgress: 98,
    status: 'in_progress',
    createdAt: '2025-09-28',
    updatedAt: '2025-10-10',
  },
];

// Mock required KPIs (program-wide)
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

export default function KPIPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'team' | 'required'>('team');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');
  const [filterTeam, setFilterTeam] = useState<number>(0);
  const [filterProgram, setFilterProgram] = useState<number>(0);

  const teams = getAssignedTeams();
  const students = getAssignedStudents();
  const allSubmissions = getKPISubmissions();

  // Get unique programs
  const programs = Array.from(new Set(students.map(s => ({ id: s.programId, name: s.program }))
    .map(p => JSON.stringify(p))))
    .map(p => JSON.parse(p));

  // Calculate progress for team goals
  const calculateGoalProgress = (goalId: number) => {
    const details = mockTeamKPIDetails.filter((d) => d.teamGoalId === goalId);
    if (details.length === 0) return 0;

    const totalProgress = details.reduce((sum, d) => sum + d.totalProgress, 0);
    return Math.round(totalProgress / details.length);
  };

  // Get completed count for team goals
  const getCompletedCount = (goalId: number) => {
    const details = mockTeamKPIDetails.filter((d) => d.teamGoalId === goalId);
    const completed = details.filter((d) => d.status === 'completed').length;
    return { completed, total: details.length };
  };

  // Calculate required KPI progress (based on submissions)
  const calculateRequiredKPIProgress = (kpiId: number) => {
    const kpi = mockRequiredKPIs.find(k => k.id === kpiId);
    if (!kpi) return { progress: 0, submitted: 0, total: 0 };

    const programStudents = students.filter(s => s.programId === kpi.programId);
    const kpiSubmissions = allSubmissions.filter(
      s => s.type === 'required' && s.programKpiId === kpiId
    );

    const uniqueStudents = new Set(kpiSubmissions.map(s => s.studentId));
    const submitted = uniqueStudents.size;
    const total = programStudents.length;
    const progress = total > 0 ? Math.round((submitted / total) * 100) : 0;

    return { progress, submitted, total };
  };

  // Filtered team KPI goals
  const filteredTeamGoals = mockTeamKPIGoals.filter((goal) => {
    const matchesSearch =
      goal.goalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      goal.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      goal.programName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
    const matchesTeam = filterTeam === 0 || goal.teamId === filterTeam;
    return matchesSearch && matchesStatus && matchesTeam;
  });

  // Filtered required KPIs
  const filteredRequiredKPIs = mockRequiredKPIs.filter((kpi) => {
    const matchesSearch =
      kpi.kpiName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      kpi.programName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProgram = filterProgram === 0 || kpi.programId === filterProgram;
    return matchesSearch && matchesProgram;
  });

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

  const getDisplayTypeBadge = (type: TeamKPIGoal['progressDisplayType']) => {
    const labels = {
      bar: '막대 그래프',
      pie: '파이 차트',
      number: '숫자',
      percentage: '퍼센트',
      donut: '도넛 차트',
    };
    return (
      <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
        {labels[type]}
      </span>
    );
  };

  // Calculate overall stats
  const teamKPIStats = {
    total: mockTeamKPIGoals.length,
    active: mockTeamKPIGoals.filter(g => g.status === 'active').length,
    completed: mockTeamKPIGoals.filter(g => g.status === 'completed').length,
    avgProgress: mockTeamKPIGoals.length > 0
      ? Math.round(mockTeamKPIGoals.reduce((sum, goal) => sum + calculateGoalProgress(goal.id), 0) / mockTeamKPIGoals.length)
      : 0,
  };

  const requiredKPIStats = {
    total: mockRequiredKPIs.length,
    active: mockRequiredKPIs.length, // All required KPIs are always active
    totalStudents: students.length,
    avgProgress: mockRequiredKPIs.length > 0
      ? Math.round(mockRequiredKPIs.reduce((sum, kpi) => sum + calculateRequiredKPIProgress(kpi.id).progress, 0) / mockRequiredKPIs.length)
      : 0,
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">KPI 관리</h1>
        <p className="text-gray-600 mt-2">팀 KPI 목표와 필수 KPI를 관리합니다</p>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('team')}
            className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
              activeTab === 'team'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <UsersIcon className="w-5 h-5" />
            팀 KPI ({mockTeamKPIGoals.length})
          </button>
          <button
            onClick={() => setActiveTab('required')}
            className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
              activeTab === 'required'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <AcademicCapIcon className="w-5 h-5" />
            필수 KPI ({mockRequiredKPIs.length})
          </button>
        </nav>
      </div>

      {/* Stats Cards */}
      {activeTab === 'team' ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">전체 팀 목표</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{teamKPIStats.total}</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">진행 중</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{teamKPIStats.active}</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">완료</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{teamKPIStats.completed}</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">평균 진행률</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{teamKPIStats.avgProgress}%</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">전체 필수 KPI</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{requiredKPIStats.total}</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">활성 KPI</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{requiredKPIStats.active}</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">전체 교육생</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{requiredKPIStats.totalStudents}명</p>
          </div>
          <div className="bg-white border rounded-lg p-4">
            <p className="text-sm text-gray-600">평균 제출률</p>
            <p className="text-2xl font-bold text-primary-600 mt-1">{requiredKPIStats.avgProgress}%</p>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white border rounded-lg p-6 mb-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder={activeTab === 'team' ? "목표명, 팀명, 프로그램으로 검색..." : "KPI명, 프로그램으로 검색..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            {activeTab === 'team' ? (
              <>
                {/* Team Filter */}
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-700 whitespace-nowrap">팀:</label>
                  <select
                    value={filterTeam}
                    onChange={(e) => setFilterTeam(Number(e.target.value))}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value={0}>전체</option>
                    {teams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Status Filter */}
                <div className="flex gap-2">
                  {['all', 'active', 'completed', 'cancelled'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status as any)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        filterStatus === status
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {status === 'all'
                        ? '전체'
                        : status === 'active'
                        ? '진행 중'
                        : status === 'completed'
                        ? '완료'
                        : '취소됨'}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Program Filter */}
                <div className="flex items-center gap-2">
                  <label className="text-sm font-medium text-gray-700 whitespace-nowrap">프로그램:</label>
                  <select
                    value={filterProgram}
                    onChange={(e) => setFilterProgram(Number(e.target.value))}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value={0}>전체</option>
                    {programs.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'team' ? (
        <>
          {/* Team KPI Goals List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTeamGoals.map((goal) => {
              const progress = calculateGoalProgress(goal.id);
              const { completed, total } = getCompletedCount(goal.id);

              return (
                <div
                  key={goal.id}
                  onClick={() => router.push(`/kpi/team/${goal.id}`)}
                  className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="bg-primary-100 p-3 rounded-full">
                        <ChartBarIcon className="w-6 h-6 text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{goal.goalName}</h3>
                        <p className="text-sm text-gray-500">{goal.teamName}</p>
                      </div>
                    </div>
                    {getStatusBadge(goal.status)}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{goal.description}</p>

                  {/* Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">프로그램</span>
                      <span className="text-gray-900 font-medium">{goal.programName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">기간</span>
                      <span className="text-gray-900">
                        {goal.startDate} ~ {goal.endDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">표시 방식</span>
                      {getDisplayTypeBadge(goal.progressDisplayType)}
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">전체 진행률</span>
                      <span className="text-gray-900 font-medium">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* KPI Status */}
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm">
                      <UsersIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        세부 KPI: {completed} / {total} 완료
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/kpi/team/${goal.id}`);
                      }}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      상세보기 →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTeamGoals.length === 0 && (
            <div className="text-center py-12 bg-white border rounded-lg">
              <ChartBarIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">
                {searchTerm || filterTeam !== 0 || filterStatus !== 'all'
                  ? '검색 결과가 없습니다.'
                  : '등록된 팀 KPI 목표가 없습니다.'}
              </p>
            </div>
          )}

          {/* Info */}
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">팀 KPI 관리</h3>
            <p className="text-sm text-blue-800 mb-2">
              팀이 설정한 목표를 관리하고, 세부 KPI를 팀원에게 할당하여 진행 상황을 추적합니다.
            </p>
            <ul className="text-sm text-blue-800 list-disc list-inside space-y-1">
              <li>팀별 목표 생성 및 관리</li>
              <li>세부 KPI를 팀원에게 할당</li>
              <li>다양한 방식으로 진행률 시각화 (막대, 파이, 숫자 등)</li>
              <li>팀 목표 달성률 실시간 추적</li>
            </ul>
          </div>
        </>
      ) : (
        <>
          {/* Required KPIs List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequiredKPIs.map((kpi) => {
              const { progress, submitted, total } = calculateRequiredKPIProgress(kpi.id);

              return (
                <div
                  key={kpi.id}
                  onClick={() => router.push(`/kpi/required/${kpi.id}`)}
                  className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <AcademicCapIcon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 truncate">{kpi.kpiName}</h3>
                        <p className="text-sm text-gray-500">{kpi.programName}</p>
                      </div>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700">
                      필수
                    </span>
                  </div>

                  {/* Target */}
                  <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">목표값</span>
                      <span className="text-xl font-bold text-blue-600">
                        {kpi.targetValue.toLocaleString()}{kpi.unit}
                      </span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">제출률</span>
                      <span className="text-gray-900 font-medium">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          progress >= 80 ? 'bg-green-600' : progress >= 50 ? 'bg-yellow-600' : 'bg-red-600'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Student Status */}
                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="flex items-center gap-2 text-sm">
                      <UsersIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-600">
                        제출: {submitted} / {total}명
                      </span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/kpi/required/${kpi.id}`);
                      }}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      상세보기 →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredRequiredKPIs.length === 0 && (
            <div className="text-center py-12 bg-white border rounded-lg">
              <AcademicCapIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">
                {searchTerm || filterProgram !== 0
                  ? '검색 결과가 없습니다.'
                  : '등록된 필수 KPI가 없습니다.'}
              </p>
            </div>
          )}

          {/* Info */}
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <h3 className="font-semibold text-amber-900 mb-2">필수 KPI 관리</h3>
            <p className="text-sm text-amber-800 mb-2">
              프로그램 내 모든 교육생이 달성해야 하는 필수 KPI를 관리합니다.
            </p>
            <ul className="text-sm text-amber-800 list-disc list-inside space-y-1">
              <li>프로그램별 필수 KPI 설정</li>
              <li>전체 교육생 제출 현황 추적</li>
              <li>개별 교육생 달성률 모니터링</li>
              <li>미제출자 관리 및 독려</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
