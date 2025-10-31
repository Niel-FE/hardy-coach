/**
 * 코치 관련 타입 정의
 */

// 코치 정보
export interface Coach {
  id: number;
  name: string;
  email: string;
  phone: string;
  profileImage?: string;
  specialization: string[]; // 전문 분야
  assignedTeams: number[]; // 할당된 팀 ID 배열
  assignedStudents: number[]; // 할당된 학생 ID 배열
  joinDate: string;
  status: 'active' | 'inactive';
}

// 코치 할당 정보
export interface CoachAssignment {
  coachId: number;
  assignedTeams: number[];
  assignedStudents: number[];
  assignedAt: string;
}

// 코치 코멘트
export interface CoachComment {
  id: number;
  coachId: number;
  coachName: string;
  targetType: 'assignment' | 'kpi';
  targetId: number;
  studentId: number;
  content: string;
  commentType: '긍정적 피드백' | '개선 제안' | '질문';
  timestamp: string;
}

// 코치 승인/반려 결정
export interface CoachDecision {
  id: number;
  coachId: number;
  coachName: string;
  targetType: 'assignment' | 'kpi';
  targetId: number;
  studentId: number;
  decision: '승인' | '반려';
  feedback: string;
  timestamp: string;
}

// 코치 발송 공지
export interface CoachNotice {
  id: number;
  coachId: number;
  coachName: string;
  title: string;
  content: string;
  type: '일반 공지' | '과제 관련' | 'KPI 관련' | '일정 알림';
  recipientType: 'all' | 'team' | 'individual';
  recipientIds: number[];
  attachments?: string[];
  sentAt: string;
}

// 코치 일정 (알림 통합)
export interface CoachSchedule {
  id: number;
  coachId: number;
  title: string;
  type: '과제 마감' | 'KPI 제출 마감' | '멘토링/미팅' | '실시간 알림' | '기타';
  startDate: string;
  endDate?: string;
  relatedTeamId?: number;
  relatedStudentIds?: number[];
  location?: string;
  memo?: string;
  notifyBefore: number[]; // [1440, 60] = 1일 전, 1시간 전
  isNotification?: boolean;
  notificationPriority?: 'normal' | 'high' | 'urgent';
}

// 코치 알림
export interface CoachNotification {
  id: number;
  coachId: number;
  type: '과제 제출' | 'KPI 업데이트' | '마감 임박' | '관리자 요청' | '학생 질문' | '일정 알림';
  priority: 'normal' | 'high' | 'urgent';
  title: string;
  content: string;
  link: string;
  relatedStudentId?: number;
  relatedTeamId?: number;
  read: boolean;
  timestamp: string;
  channels: ('push' | 'email' | 'kakao')[];
}

// 대시보드 통계
export interface CoachDashboardStats {
  totalAssignedStudents: number;
  totalAssignedTeams: number;
  pendingAssignments: number;
  pendingKPI: number;
  upcomingDeadlines: number;
  unreadNotifications: number;
}
