import Link from 'next/link';
import {
  UserGroupIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  CalendarDaysIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import {
  getAssignedStudents,
  getAssignedTeams,
  getPendingAssignments,
  getPendingKPIs,
  getAssignmentSubmissions,
} from '@/data/mockData';

export default function DashboardPage() {
  // Mock 데이터에서 실제 통계 계산
  const assignedStudents = getAssignedStudents();
  const assignedTeams = getAssignedTeams();
  const pendingAssignments = getPendingAssignments();
  const pendingKPIs = getPendingKPIs();
  const allSubmissions = getAssignmentSubmissions();

  const stats = [
    {
      name: '담당 학생',
      value: assignedStudents.length.toString(),
      unit: '명',
      icon: UserGroupIcon,
      color: 'bg-blue-500',
      change: `${assignedTeams.map(t => t.name).join(', ')}`,
      link: '/my-students',
    },
    {
      name: '담당 팀',
      value: assignedTeams.length.toString(),
      unit: '개',
      icon: UserGroupIcon,
      color: 'bg-purple-500',
      change: `평균 진도율 ${Math.round(assignedTeams.reduce((acc, t) => acc + t.avgProgress, 0) / assignedTeams.length)}%`,
      link: '/my-students',
    },
    {
      name: '대기중 과제',
      value: pendingAssignments.length.toString(),
      unit: '건',
      icon: ClipboardDocumentListIcon,
      color: 'bg-yellow-500',
      change: '검토 필요',
      link: '/assignments',
    },
    {
      name: '대기중 KPI',
      value: pendingKPIs.length.toString(),
      unit: '건',
      icon: ChartBarIcon,
      color: 'bg-green-500',
      change: '승인 필요',
      link: '/kpi',
    },
  ];

  const upcomingDeadlines = [
    {
      title: '팀A 과제 마감',
      subtitle: '사업계획서 1차 초안',
      date: '오늘 23:59',
      status: 'urgent',
      submitted: '5/5명',
      link: '/assignments',
    },
    {
      title: '팀B KPI 제출 마감',
      subtitle: '월 매출액',
      date: '5일 후',
      status: 'warning',
      submitted: '2/6명',
      link: '/kpi',
    },
    {
      title: '팀C 멘토링 세션',
      subtitle: '온라인 Zoom',
      date: '6일 후 14:00',
      status: 'normal',
      submitted: null,
      link: '/schedule',
    },
  ];

  const recentSubmissions = [
    {
      student: '홍길동',
      team: '팀A',
      type: '과제',
      title: '사업계획서 1차',
      time: '2분 전',
      status: 'pending',
      link: '/assignments',
    },
    {
      student: '김철수',
      team: '팀A',
      type: 'KPI',
      title: '월 매출액',
      time: '15분 전',
      status: 'pending',
      link: '/kpi',
    },
    {
      student: '이영희',
      team: '팀B',
      type: '과제',
      title: '고객 인터뷰',
      time: '1시간 전',
      status: 'approved',
      link: '/assignments',
    },
  ];

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">대시보드</h1>
        <p className="text-gray-600 mt-2">담당 팀과 학생들의 현황을 확인하세요</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            href={stat.link}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-primary-300 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {stat.value}
                  <span className="text-lg font-normal text-gray-500 ml-1">{stat.unit}</span>
                </p>
                <p className="text-xs text-gray-500 mt-2">{stat.change}</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">다가오는 일정</h2>
              <CalendarDaysIcon className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingDeadlines.map((deadline, index) => (
              <Link
                key={index}
                href={deadline.link}
                className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className={`p-2 rounded-lg ${
                  deadline.status === 'urgent' ? 'bg-red-100' :
                  deadline.status === 'warning' ? 'bg-yellow-100' :
                  'bg-blue-100'
                }`}>
                  {deadline.status === 'urgent' ? (
                    <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />
                  ) : (
                    <CalendarDaysIcon className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{deadline.title}</p>
                  <p className="text-xs text-gray-600 mt-1">{deadline.subtitle}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <p className="text-xs text-gray-500">{deadline.date}</p>
                    {deadline.submitted && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        deadline.submitted.startsWith('5/5') ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {deadline.submitted}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Submissions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">최근 제출물</h2>
              <ClipboardDocumentListIcon className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentSubmissions.map((submission, index) => (
              <Link
                key={index}
                href={submission.link}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-gray-900">{submission.student}</p>
                    <span className="text-xs text-gray-500">• {submission.team}</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    [{submission.type}] {submission.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{submission.time}</p>
                </div>
                {submission.status === 'pending' ? (
                  <span className="px-3 py-1 text-xs font-medium text-yellow-700 bg-yellow-100 rounded-full">
                    대기중
                  </span>
                ) : (
                  <CheckCircleIcon className="w-5 h-5 text-green-500" />
                )}
              </Link>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <Link
              href="/assignments"
              className="block text-sm text-primary-600 hover:text-primary-700 font-medium w-full text-center"
            >
              모든 제출물 보기 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
