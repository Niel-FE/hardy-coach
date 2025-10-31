'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MagnifyingGlassIcon,
  UserGroupIcon,
  AcademicCapIcon,
  ChartBarIcon,
  XMarkIcon,
  EnvelopeIcon,
  PhoneIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';
import { getAssignedStudents, getAssignedTeams, getStudentsByTeam, type Student, type Team } from '@/data/mockData';
import Modal from '@/components/Modal';

export default function MyStudentsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'teams' | 'students'>('teams');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<number | null>(null);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [selectedTeamForModal, setSelectedTeamForModal] = useState<Team | null>(null);
  const [studentDetailOpen, setStudentDetailOpen] = useState(false);
  const [selectedStudentForDetail, setSelectedStudentForDetail] = useState<Student | null>(null);

  const teams = getAssignedTeams();
  const students = selectedTeam
    ? getStudentsByTeam(selectedTeam)
    : getAssignedStudents();

  // 검색 필터링
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.team.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 팀 카드 클릭 핸들러
  const handleTeamClick = (team: Team) => {
    setSelectedTeamForModal(team);
    setTeamModalOpen(true);
  };

  // 학생 상세 보기 핸들러
  const handleStudentDetailClick = (student: Student) => {
    setSelectedStudentForDetail(student);
    setStudentDetailOpen(true);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">담당 팀/학생</h1>
        <p className="text-gray-600 mt-2">내가 담당하는 팀과 학생들의 정보를 확인하세요</p>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('teams')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'teams'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <UserGroupIcon className="w-5 h-5" />
              담당 팀 ({teams.length})
            </div>
          </button>
          <button
            onClick={() => { setActiveTab('students'); setSelectedTeam(null); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'students'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-2">
              <AcademicCapIcon className="w-5 h-5" />
              담당 학생 ({getAssignedStudents().length})
            </div>
          </button>
        </nav>
      </div>

      {/* Teams Tab */}
      {activeTab === 'teams' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{team.program}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <UserGroupIcon className="w-6 h-6 text-primary-600" />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">팀원 수</span>
                  <span className="font-medium text-gray-900">{team.memberCount}명</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">평균 진도율</span>
                  <span className="font-medium text-gray-900">{team.avgProgress}%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">평균 출석률</span>
                  <span className="font-medium text-gray-900">{team.avgAttendance}%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">KPI 달성률</span>
                  <span className="font-medium text-gray-900">{team.kpiAchievement}%</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleTeamClick(team)}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                >
                  팀원 보기 →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Students Tab */}
      {activeTab === 'students' && (
        <div>
          {/* Filter Bar */}
          <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="학생 이름, 이메일 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              {/* Program Filter */}
              <select
                value={selectedTeam || ''}
                onChange={(e) => setSelectedTeam(e.target.value ? Number(e.target.value) : null)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">전체 프로그램</option>
                <optgroup label="YEEEYEP 인도네시아">
                  {teams.filter(t => t.programId === 1).map((team) => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </optgroup>
                <optgroup label="하나유니브">
                  {teams.filter(t => t.programId === 2).map((team) => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </optgroup>
                <optgroup label="SuTEAM">
                  {teams.filter(t => t.programId === 3).map((team) => (
                    <option key={team.id} value={team.id}>{team.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            {selectedTeam && (
              <div className="mt-3 flex items-center gap-2">
                <span className="text-sm text-gray-600">필터:</span>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                  {teams.find(t => t.id === selectedTeam)?.name}
                  <button onClick={() => setSelectedTeam(null)} className="ml-1 hover:text-primary-900">×</button>
                </span>
              </div>
            )}
          </div>

          {/* Students List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Table Header */}
            <div className="bg-gray-50 border-b border-gray-200 px-6 py-3">
              <div className="grid grid-cols-12 gap-4 text-sm font-medium text-gray-700">
                <div className="col-span-3">학생 정보</div>
                <div className="col-span-2">프로그램</div>
                <div className="col-span-1">팀</div>
                <div className="col-span-2">진도율</div>
                <div className="col-span-2">출석률</div>
                <div className="col-span-2">등록일</div>
              </div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <div
                  key={student.id}
                  onClick={() => handleStudentDetailClick(student)}
                  className="px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* 학생 정보 */}
                    <div className="col-span-3 flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0 ${
                        student.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                      }`}>
                        {student.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{student.name}</p>
                        <p className="text-sm text-gray-500 truncate">{student.email}</p>
                      </div>
                    </div>

                    {/* 프로그램 */}
                    <div className="col-span-2">
                      <p className="text-sm text-gray-900">{student.program}</p>
                    </div>

                    {/* 팀 */}
                    <div className="col-span-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                        {student.team}
                      </span>
                    </div>

                    {/* 진도율 */}
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full transition-all"
                              style={{ width: `${student.vodProgress}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-12 text-right">{student.vodProgress}%</span>
                      </div>
                    </div>

                    {/* 출석률 */}
                    <div className="col-span-2">
                      <div className="flex items-center gap-2">
                        <div className="flex-1">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                student.attendanceRate >= 90 ? 'bg-green-600' :
                                student.attendanceRate >= 70 ? 'bg-yellow-600' :
                                'bg-red-600'
                              }`}
                              style={{ width: `${student.attendanceRate}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-sm font-medium text-gray-900 w-12 text-right">{student.attendanceRate}%</span>
                      </div>
                    </div>

                    {/* 등록일 */}
                    <div className="col-span-2">
                      <p className="text-sm text-gray-900">{student.enrollDate}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">검색 결과가 없습니다.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Team Members Modal */}
      <Modal
        isOpen={teamModalOpen}
        onClose={() => setTeamModalOpen(false)}
        title={`${selectedTeamForModal?.name} 팀원 목록`}
        size="lg"
      >
        {selectedTeamForModal && (
          <div>
            {/* Team Stats */}
            <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">팀원 수</p>
                <p className="text-xl font-bold text-gray-900">{selectedTeamForModal.memberCount}명</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">평균 진도율</p>
                <p className="text-xl font-bold text-primary-600">{selectedTeamForModal.avgProgress}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">평균 출석률</p>
                <p className="text-xl font-bold text-green-600">{selectedTeamForModal.avgAttendance}%</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">KPI 달성률</p>
                <p className="text-xl font-bold text-blue-600">{selectedTeamForModal.kpiAchievement}%</p>
              </div>
            </div>

            {/* Team Members List */}
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {getStudentsByTeam(selectedTeamForModal.id).map((student) => (
                <button
                  key={student.id}
                  onClick={() => {
                    setTeamModalOpen(false);
                    handleStudentDetailClick(student);
                  }}
                  className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${
                        student.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                      }`}>
                        {student.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-gray-900">{student.name}</p>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            student.status === 'active'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {student.status === 'active' ? '활동중' : '비활성'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">{student.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <p className="text-gray-500 text-xs mb-1">진도율</p>
                        <p className="font-semibold text-primary-600">{student.vodProgress}%</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-500 text-xs mb-1">출석률</p>
                        <p className="font-semibold text-green-600">{student.attendanceRate}%</p>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Student Detail Modal */}
      <Modal
        isOpen={studentDetailOpen}
        onClose={() => setStudentDetailOpen(false)}
        title="교육생 상세 정보"
        size="lg"
      >
        {selectedStudentForDetail && (
          <div className="space-y-6">
            {/* Profile Header */}
            <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg ${
                selectedStudentForDetail.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
              }`}>
                {selectedStudentForDetail.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedStudentForDetail.name}</h3>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    selectedStudentForDetail.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {selectedStudentForDetail.status === 'active' ? '활동중' : '비활성'}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <EnvelopeIcon className="w-4 h-4" />
                    <span>{selectedStudentForDetail.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserGroupIcon className="w-4 h-4" />
                    <span>{selectedStudentForDetail.team}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4" />
                    <span>등록일: {selectedStudentForDetail.enrollDate}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Program Info */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">참여 프로그램</p>
              <p className="font-semibold text-gray-900">{selectedStudentForDetail.program}</p>
            </div>

            {/* Progress Stats */}
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">VOD 진도율</span>
                  <span className="text-sm font-bold text-primary-600">{selectedStudentForDetail.vodProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-primary-600 h-3 rounded-full transition-all"
                    style={{ width: `${selectedStudentForDetail.vodProgress}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">출석률</span>
                  <span className="text-sm font-bold text-green-600">{selectedStudentForDetail.attendanceRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      selectedStudentForDetail.attendanceRate >= 90 ? 'bg-green-600' :
                      selectedStudentForDetail.attendanceRate >= 70 ? 'bg-yellow-600' :
                      'bg-red-600'
                    }`}
                    style={{ width: `${selectedStudentForDetail.attendanceRate}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  setStudentDetailOpen(false);
                  router.push(`/learning-history/${selectedStudentForDetail.id}`);
                }}
                className="w-full px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                학습 기록 보기
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
