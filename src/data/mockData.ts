/**
 * 코치 페이지용 Mock 데이터
 */

import { Coach, CoachAssignment } from '@/types/coach';
import { AssignmentSubmission, AssignmentComment } from '@/types/assignment';
import { KPISubmission } from '@/types/kpi';

// 현재 로그인한 코치 정보
export const currentCoach: Coach = {
  id: 10,
  name: '김코치',
  email: 'coach@ud.com',
  phone: '010-9999-0001',
  specialization: ['사업계획', '마케팅', '팀빌딩'],
  assignedTeams: [1, 2, 3], // 팀A, 팀B, 팀C
  assignedStudents: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  joinDate: '2025-01-01',
  status: 'active',
};

// 코치 할당 정보
export const coachAssignment: CoachAssignment = {
  coachId: 10,
  assignedTeams: [1, 2, 3],
  assignedStudents: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  assignedAt: '2025-01-01',
};

// 학생 정보
export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  program: string;
  programId: number;
  team: string;
  teamId: number;
  status: 'active' | 'inactive';
  enrollDate: string;
  vodProgress: number;
  attendanceRate: number;
}

// 학습 기록 정보
export interface LearningRecord {
  id: number;
  studentId: number;
  type: 'vod' | 'assignment' | 'kpi' | 'attendance';
  title: string;
  date: string;
  duration?: number; // VOD 학습 시간 (분)
  progress?: number; // VOD 진도율 (%)
  status?: 'completed' | 'in_progress' | 'pending' | 'approved' | 'rejected';
  score?: number; // 과제/KPI 점수
  feedback?: string;
  details?: string;
}

export const mockStudents: Student[] = [
  // 팀A (5명)
  { id: 1, name: '홍길동', email: 'hong@example.com', phone: '010-1111-0001', program: 'YEEEYEP 인도네시아', programId: 1, team: '팀A', teamId: 1, status: 'active', enrollDate: '2025-01-15', vodProgress: 85, attendanceRate: 100 },
  { id: 2, name: '김철수', email: 'kim@example.com', phone: '010-1111-0002', program: 'YEEEYEP 인도네시아', programId: 1, team: '팀A', teamId: 1, status: 'active', enrollDate: '2025-01-15', vodProgress: 70, attendanceRate: 95 },
  { id: 3, name: '이영희', email: 'lee@example.com', phone: '010-1111-0003', program: 'YEEEYEP 인도네시아', programId: 1, team: '팀A', teamId: 1, status: 'active', enrollDate: '2025-01-15', vodProgress: 92, attendanceRate: 100 },
  { id: 4, name: '박민수', email: 'park@example.com', phone: '010-1111-0004', program: 'YEEEYEP 인도네시아', programId: 1, team: '팀A', teamId: 1, status: 'active', enrollDate: '2025-01-15', vodProgress: 78, attendanceRate: 90 },
  { id: 5, name: '최지은', email: 'choi@example.com', phone: '010-1111-0005', program: 'YEEEYEP 인도네시아', programId: 1, team: '팀A', teamId: 1, status: 'active', enrollDate: '2025-01-15', vodProgress: 88, attendanceRate: 100 },

  // 팀B (6명)
  { id: 6, name: '강수진', email: 'kang@example.com', phone: '010-2222-0001', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 65, attendanceRate: 85 },
  { id: 7, name: '윤서연', email: 'yoon@example.com', phone: '010-2222-0002', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 75, attendanceRate: 90 },
  { id: 8, name: '정재훈', email: 'jung@example.com', phone: '010-2222-0003', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 80, attendanceRate: 95 },
  { id: 9, name: '임하늘', email: 'im@example.com', phone: '010-2222-0004', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 70, attendanceRate: 88 },
  { id: 10, name: '송민지', email: 'song@example.com', phone: '010-2222-0005', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 68, attendanceRate: 92 },
  { id: 11, name: '한준호', email: 'han@example.com', phone: '010-2222-0006', program: '하나유니브', programId: 2, team: '팀B', teamId: 2, status: 'active', enrollDate: '2025-01-15', vodProgress: 72, attendanceRate: 87 },

  // 팀C (4명)
  { id: 12, name: '오세훈', email: 'oh@example.com', phone: '010-3333-0001', program: 'SuTEAM', programId: 3, team: '팀C', teamId: 3, status: 'active', enrollDate: '2025-01-15', vodProgress: 90, attendanceRate: 100 },
  { id: 13, name: '배수지', email: 'bae@example.com', phone: '010-3333-0002', program: 'SuTEAM', programId: 3, team: '팀C', teamId: 3, status: 'active', enrollDate: '2025-01-15', vodProgress: 85, attendanceRate: 98 },
  { id: 14, name: '서준영', email: 'seo@example.com', phone: '010-3333-0003', program: 'SuTEAM', programId: 3, team: '팀C', teamId: 3, status: 'active', enrollDate: '2025-01-15', vodProgress: 82, attendanceRate: 95 },
  { id: 15, name: '남궁민', email: 'nam@example.com', phone: '010-3333-0004', program: 'SuTEAM', programId: 3, team: '팀C', teamId: 3, status: 'active', enrollDate: '2025-01-15', vodProgress: 88, attendanceRate: 97 },
];

// 팀 정보
export interface Team {
  id: number;
  name: string;
  program: string;
  programId: number;
  memberCount: number;
  avgProgress: number;
  avgAttendance: number;
  kpiAchievement: number;
}

export const mockTeams: Team[] = [
  { id: 1, name: '팀A', program: 'YEEEYEP 인도네시아', programId: 1, memberCount: 5, avgProgress: 83, avgAttendance: 97, kpiAchievement: 75 },
  { id: 2, name: '팀B', program: '하나유니브', programId: 2, memberCount: 6, avgProgress: 72, avgAttendance: 90, kpiAchievement: 65 },
  { id: 3, name: '팀C', program: 'SuTEAM', programId: 3, memberCount: 4, avgProgress: 86, avgAttendance: 98, kpiAchievement: 82 },
];

// 과제 제출물 Mock 데이터
export const mockAssignmentSubmissions: AssignmentSubmission[] = [
  {
    id: 1, assignmentId: 1, assignmentTitle: '사업계획서 1차 초안', studentId: 1, studentName: '홍길동', teamId: 1, teamName: '팀A', programId: 1, programName: 'YEEEYEP 인도네시아', submitDate: '2025-01-25T09:30:00', status: 'pending', coachId: 10, coachName: '김코치', submissionUrl: 'https://notion.so/...', submissionNote: '초안 작성 완료했습니다.',
    attachments: [
      { id: 'f1', name: '사업계획서_초안_v1.pdf', size: 2457600, type: 'application/pdf', url: '/downloads/business-plan-v1.pdf', uploadDate: '2025-01-25T09:30:00' },
      { id: 'f2', name: '시장조사_자료.xlsx', size: 1024000, type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', url: '/downloads/market-research.xlsx', uploadDate: '2025-01-25T09:30:00' }
    ]
  },
  {
    id: 2, assignmentId: 1, assignmentTitle: '사업계획서 1차 초안', studentId: 2, studentName: '김철수', teamId: 1, teamName: '팀A', programId: 1, programName: 'YEEEYEP 인도네시아', submitDate: '2025-01-24T14:20:00', status: 'approved', coachId: 10, coachName: '김코치', rating: 4, feedback: '고객 분석이 우수합니다.', submissionUrl: 'https://notion.so/...',
    attachments: [
      { id: 'f3', name: '사업계획서_김철수.docx', size: 3145728, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', url: '/downloads/business-plan-kim.docx', uploadDate: '2025-01-24T14:20:00' }
    ]
  },
  {
    id: 3, assignmentId: 1, assignmentTitle: '사업계획서 1차 초안', studentId: 3, studentName: '이영희', teamId: 1, teamName: '팀A', programId: 1, programName: 'YEEEYEP 인도네시아', submitDate: '2025-01-25T08:15:00', status: 'pending', coachId: 10, coachName: '김코치', submissionUrl: 'https://github.com/...',
    attachments: [
      { id: 'f4', name: '계획서.pdf', size: 1843200, type: 'application/pdf', url: '/downloads/plan-lee.pdf', uploadDate: '2025-01-25T08:15:00' },
      { id: 'f5', name: '발표자료.pptx', size: 5242880, type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', url: '/downloads/presentation.pptx', uploadDate: '2025-01-25T08:15:00' }
    ]
  },
  {
    id: 4, assignmentId: 1, assignmentTitle: '사업계획서 1차 초안', studentId: 4, studentName: '박민수', teamId: 1, teamName: '팀A', programId: 1, programName: 'YEEEYEP 인도네시아', submitDate: '2025-01-23T16:45:00', status: 'approved', coachId: 10, coachName: '김코치', rating: 5, feedback: '매우 우수합니다!',
    attachments: [
      { id: 'f6', name: '최종_사업계획서.pdf', size: 2097152, type: 'application/pdf', url: '/downloads/final-plan-park.pdf', uploadDate: '2025-01-23T16:45:00' }
    ]
  },
  {
    id: 5, assignmentId: 1, assignmentTitle: '사업계획서 1차 초안', studentId: 5, studentName: '최지은', teamId: 1, teamName: '팀A', programId: 1, programName: 'YEEEYEP 인도네시아', submitDate: '2025-01-25T10:00:00', status: 'pending', coachId: 10, coachName: '김코치', submissionUrl: 'https://notion.so/...',
    attachments: [
      { id: 'f7', name: '사업계획_최지은.pdf', size: 2621440, type: 'application/pdf', url: '/downloads/plan-choi.pdf', uploadDate: '2025-01-25T10:00:00' }
    ]
  },

  {
    id: 6, assignmentId: 2, assignmentTitle: '고객 인터뷰 보고서', studentId: 6, studentName: '강수진', teamId: 2, teamName: '팀B', programId: 2, programName: '하나유니브', submitDate: '2025-01-24T11:30:00', status: 'pending', coachId: 10, coachName: '김코치',
    attachments: [
      { id: 'f8', name: '인터뷰_정리.docx', size: 1572864, type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', url: '/downloads/interview-kang.docx', uploadDate: '2025-01-24T11:30:00' }
    ]
  },
  {
    id: 7, assignmentId: 2, assignmentTitle: '고객 인터뷰 보고서', studentId: 7, studentName: '윤서연', teamId: 2, teamName: '팀B', programId: 2, programName: '하나유니브', submitDate: '2025-01-25T13:20:00', status: 'pending', coachId: 10, coachName: '김코치',
    attachments: [
      { id: 'f9', name: '고객인터뷰_보고서.pdf', size: 1310720, type: 'application/pdf', url: '/downloads/interview-yoon.pdf', uploadDate: '2025-01-25T13:20:00' },
      { id: 'f10', name: '녹취록.txt', size: 51200, type: 'text/plain', url: '/downloads/transcript.txt', uploadDate: '2025-01-25T13:20:00' }
    ]
  },
  {
    id: 8, assignmentId: 2, assignmentTitle: '고객 인터뷰 보고서', studentId: 8, studentName: '정재훈', teamId: 2, teamName: '팀B', programId: 2, programName: '하나유니브', submitDate: '2025-01-23T10:10:00', status: 'approved', coachId: 10, coachName: '김코치', rating: 4,
    attachments: [
      { id: 'f11', name: '인터뷰결과.pdf', size: 1048576, type: 'application/pdf', url: '/downloads/interview-jung.pdf', uploadDate: '2025-01-23T10:10:00' }
    ]
  },
];

// KPI 제출물 Mock 데이터
export const mockKPISubmissions: KPISubmission[] = [
  {
    id: 1,
    type: 'required',
    studentId: 1,
    studentName: '홍길동',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    programKpiId: 1,
    kpiTemplateId: 1,
    kpiName: '월 매출액',
    submitDate: '2025-01-25T14:30:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 750000,
    targetValue: 1000000,
    unit: '원',
    evidence: '본주 매출 내역서 첨부. 주요 고객 3곳에서 총 750,000원 매출 발생. (A고객: 300,000원, B고객: 250,000원, C고객: 200,000원)',
    evidenceFiles: [
      { name: '매출_내역서_4주차.pdf', url: 'https://example.com/sales-report-week4.pdf', size: '245KB' },
      { name: '거래_명세서.xlsx', url: 'https://example.com/transaction-details.xlsx', size: '128KB' }
    ],
    evidenceLinks: [
      { title: '온라인 쇼핑몰 주문 내역', url: 'https://myshop.example.com/orders' }
    ],
    note: '이번 주는 신규 고객 확보에 집중했습니다. 다음 주에는 기존 고객 재구매를 늘려서 목표 달성하겠습니다.',
  },
  {
    id: 2,
    type: 'required',
    studentId: 2,
    studentName: '김철수',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    programKpiId: 2,
    kpiTemplateId: 2,
    kpiName: '고객 수',
    submitDate: '2025-01-24T16:00:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '목표 초과 달성! SNS 마케팅 전략이 효과적이었습니다. 계속 유지하세요.',
    actualValue: 12,
    targetValue: 10,
    unit: '명',
    evidence: '신규 고객 12명 확보. 인스타그램 광고를 통해 8명, 지인 소개로 4명 유입.',
    evidenceFiles: [{ name: 'customer-list-week4.xlsx', url: 'https://example.com/customer-list-week4.xlsx' }],
    note: 'SNS 광고 비용 대비 효과가 좋았습니다. 다음 주에도 계속 진행하겠습니다.',
    reviewedAt: '2025-01-24T18:30:00',
  },
  {
    id: 3,
    type: 'required',
    studentId: 3,
    studentName: '이영희',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    programKpiId: 3,
    kpiTemplateId: 3,
    kpiName: 'SNS 팔로워',
    submitDate: '2025-01-25T09:00:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 150,
    targetValue: 200,
    unit: '명',
    evidence: '인스타그램 팔로워 150명. 일일 포스팅 3회 및 릴스 제작으로 주간 팔로워 +25명 증가.',
    evidenceFiles: [
      { name: 'SNS_통계_보고서.pdf', url: 'https://example.com/sns-stats.pdf', size: '892KB' }
    ],
    evidenceLinks: [
      { title: '인스타그램 프로필', url: 'https://instagram.com/myshop' },
      { title: '릴스 콘텐츠 1', url: 'https://instagram.com/reel/abc123' }
    ],
    note: '릴스 콘텐츠가 반응이 좋았습니다. 다음 주에는 릴스를 더 자주 올려보겠습니다.',
  },
  {
    id: 4,
    type: 'team',
    studentId: 6,
    studentName: '강수진',
    teamId: 2,
    teamName: '팀B',
    programId: 2,
    programName: '하나유니브',
    week: 4,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: '팀 협업 점수',
    submitDate: '2025-01-24T15:30:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 85,
    targetValue: 90,
    unit: '점',
    evidence: '주간 팀 미팅 2회 진행. 역할 분담 명확화 및 의사소통 개선. 팀원 상호평가 평균 85점.',
    note: '의사소통이 많이 개선되었습니다. 다음 주에는 목표 달성 가능할 것 같습니다.',
  },
  {
    id: 5,
    type: 'team',
    studentId: 7,
    studentName: '윤서연',
    teamId: 2,
    teamName: '팀B',
    programId: 2,
    programName: '하나유니브',
    week: 4,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: '팀 협업 점수',
    submitDate: '2025-01-25T11:00:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 88,
    targetValue: 90,
    unit: '점',
    evidence: '팀 프로젝트 진행 상황 공유 및 피드백 세션 진행. 팀원 간 업무 조율이 원활함. 상호평가 88점.',
    note: '팀원들과의 협업이 점점 좋아지고 있습니다.',
  },
  {
    id: 6,
    type: 'required',
    studentId: 4,
    studentName: '박민수',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 3,
    programKpiId: 1,
    kpiTemplateId: 1,
    kpiName: '월 매출액',
    submitDate: '2025-01-18T16:45:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '목표 대비 110% 달성! 매출 구조가 안정적입니다.',
    actualValue: 1100000,
    targetValue: 1000000,
    unit: '원',
    evidence: '주요 거래처 3곳에서 안정적 매출 확보. 총 1,100,000원 달성.',
    evidenceFiles: [{ name: 'sales-report-week3.pdf', url: 'https://example.com/sales-report-week3.pdf' }],
    note: '기존 고객 재구매율이 높아 안정적인 매출을 유지할 수 있었습니다.',
    reviewedAt: '2025-01-19T10:00:00',
  },
  {
    id: 7,
    type: 'required',
    studentId: 5,
    studentName: '최지은',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    programKpiId: 2,
    kpiTemplateId: 2,
    kpiName: '고객 수',
    submitDate: '2025-01-25T10:00:00',
    status: 'rejected',
    coachId: 10,
    coachName: '김코치',
    feedback: '고객 확보 전략을 재검토해주세요. 다음 주 1:1 미팅에서 자세히 논의하겠습니다.',
    actualValue: 6,
    targetValue: 10,
    unit: '명',
    evidence: '신규 고객 6명 확보. 주로 오프라인 홍보를 통해 유입.',
    note: '온라인 마케팅이 생각보다 어렵습니다. 도움이 필요합니다.',
    reviewedAt: '2025-01-25T14:20:00',
  },
  // 팀 KPI 제출물 (팀A - VOD 학습 완료율)
  {
    id: 8,
    type: 'team',
    studentId: 1,
    studentName: '홍길동',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: 'VOD 학습 완료율',
    submitDate: '2025-01-25T15:30:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '꾸준히 학습하고 있네요. 이번 주도 잘 해주셨습니다!',
    actualValue: 85,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 필수 VOD 8개 중 7개 완료. 마지막 1개는 주말에 완료 예정입니다.',
    evidenceFiles: [
      { name: 'VOD_학습_진행_스크린샷.png', url: 'https://example.com/vod-progress-week4.png', size: '156KB' }
    ],
    evidenceLinks: [
      { title: 'LMS 학습 진도 페이지', url: 'https://lms.example.com/progress' }
    ],
    note: '마지막 VOD는 2시간 분량이라 주말에 몰아서 볼 계획입니다.',
    reviewedAt: '2025-01-25T18:00:00',
  },
  {
    id: 9,
    type: 'team',
    studentId: 1,
    studentName: '홍길동',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 3,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: 'VOD 학습 완료율',
    submitDate: '2025-01-18T14:20:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '100% 달성! 훌륭합니다.',
    actualValue: 100,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 필수 VOD 10개 모두 완료했습니다.',
    evidenceFiles: [
      { name: 'VOD_완료_인증.png', url: 'https://example.com/vod-completed-week3.png', size: '203KB' }
    ],
    note: '이번 주는 시간을 잘 활용해서 모두 완료할 수 있었습니다.',
    reviewedAt: '2025-01-18T16:00:00',
  },
  {
    id: 10,
    type: 'team',
    studentId: 2,
    studentName: '김철수',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: 'VOD 학습 완료율',
    submitDate: '2025-01-26T10:00:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 70,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 필수 VOD 10개 중 7개 완료. 남은 3개는 다음 주 초에 완료하겠습니다.',
    evidenceFiles: [
      { name: 'VOD_진행현황_4주차.pdf', url: 'https://example.com/vod-status-week4.pdf', size: '89KB' }
    ],
    evidenceLinks: [
      { title: '학습 대시보드', url: 'https://lms.example.com/dashboard' }
    ],
    note: '이번 주 개인 사정으로 학습 시간이 부족했습니다. 다음 주에는 100% 달성하겠습니다.',
  },
  {
    id: 11,
    type: 'team',
    studentId: 3,
    studentName: '이영희',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 1,
    teamGoalId: 1,
    teamKpiName: 'VOD 학습 완료율',
    submitDate: '2025-01-25T09:00:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '항상 성실하게 학습하시네요. 계속 이렇게 해주세요!',
    actualValue: 92,
    targetValue: 100,
    unit: '%',
    evidence: '필수 VOD 10개 중 9.2개 완료 (마지막 VOD 20% 남음)',
    evidenceFiles: [
      { name: '학습진도_스크린샷.png', url: 'https://example.com/progress-lee-week4.png', size: '134KB' }
    ],
    note: '마지막 VOD는 오늘 저녁에 완료할 예정입니다.',
    reviewedAt: '2025-01-25T16:30:00',
  },
  // 팀A - 과제 제출률
  {
    id: 12,
    type: 'team',
    studentId: 1,
    studentName: '홍길동',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 2,
    teamGoalId: 1,
    teamKpiName: '과제 제출률',
    submitDate: '2025-01-26T18:00:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 90,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 과제 10개 중 9개 제출 완료. 1개는 내일 오전 제출 예정.',
    evidenceFiles: [
      { name: '과제_제출_현황.xlsx', url: 'https://example.com/assignment-status.xlsx', size: '67KB' }
    ],
    evidenceLinks: [
      { title: '과제 제출 페이지', url: 'https://lms.example.com/assignments' }
    ],
    note: '마지막 과제는 검토 중이라 내일 아침에 제출하겠습니다.',
  },
  {
    id: 13,
    type: 'team',
    studentId: 2,
    studentName: '김철수',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 2,
    teamGoalId: 1,
    teamKpiName: '과제 제출률',
    submitDate: '2025-01-25T20:00:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '과제 품질도 좋고 제출도 성실하게 하고 있습니다.',
    actualValue: 85,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 과제 10개 중 8.5개 완료 (1개는 부분 제출)',
    note: '부분 제출한 과제는 다음 주 초에 완성해서 다시 제출하겠습니다.',
    reviewedAt: '2025-01-26T09:00:00',
  },
  {
    id: 14,
    type: 'team',
    studentId: 3,
    studentName: '이영희',
    teamId: 1,
    teamName: '팀A',
    programId: 1,
    programName: 'YEEEYEP 인도네시아',
    week: 4,
    teamKpiDetailId: 2,
    teamGoalId: 1,
    teamKpiName: '과제 제출률',
    submitDate: '2025-01-24T22:30:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '완벽합니다! 모든 과제를 기한 내에 제출해주셨네요.',
    actualValue: 100,
    targetValue: 100,
    unit: '%',
    evidence: '이번 주 과제 10개 모두 제출 완료했습니다.',
    evidenceFiles: [
      { name: '과제_제출_완료_인증.png', url: 'https://example.com/assignments-complete.png', size: '178KB' }
    ],
    evidenceLinks: [
      { title: '제출 완료 페이지', url: 'https://lms.example.com/my-assignments' }
    ],
    note: '이번 주는 계획적으로 과제를 진행해서 모두 완료할 수 있었습니다.',
    reviewedAt: '2025-01-25T10:00:00',
  },
  // 팀B - 프로젝트 진행률
  {
    id: 15,
    type: 'team',
    studentId: 6,
    studentName: '강수진',
    teamId: 2,
    teamName: '팀B',
    programId: 2,
    programName: '하나유니브',
    week: 4,
    teamKpiDetailId: 3,
    teamGoalId: 2,
    teamKpiName: '프로젝트 진행률',
    submitDate: '2025-01-25T19:00:00',
    status: 'pending',
    coachId: 10,
    coachName: '김코치',
    actualValue: 65,
    targetValue: 100,
    unit: '%',
    evidence: '프로젝트 기획안 작성 완료, UI/UX 디자인 50% 완료, 개발 착수 준비 중',
    evidenceFiles: [
      { name: '프로젝트_기획안_v2.pdf', url: 'https://example.com/project-plan-v2.pdf', size: '1.2MB' },
      { name: 'UI_디자인_시안.fig', url: 'https://figma.com/project-design', size: '456KB' }
    ],
    evidenceLinks: [
      { title: 'Notion 프로젝트 관리', url: 'https://notion.so/project-team-b' },
      { title: 'GitHub Repository', url: 'https://github.com/team-b/project' }
    ],
    note: '이번 주는 기획과 디자인에 집중했습니다. 다음 주부터 본격적으로 개발을 시작합니다.',
  },
  {
    id: 16,
    type: 'team',
    studentId: 7,
    studentName: '윤서연',
    teamId: 2,
    teamName: '팀B',
    programId: 2,
    programName: '하나유니브',
    week: 4,
    teamKpiDetailId: 3,
    teamGoalId: 2,
    teamKpiName: '프로젝트 진행률',
    submitDate: '2025-01-26T11:30:00',
    status: 'approved',
    coachId: 10,
    coachName: '김코치',
    feedback: '진행 속도가 좋습니다. 디자인도 훌륭하네요!',
    actualValue: 75,
    targetValue: 100,
    unit: '%',
    evidence: '기획안 완료, UI/UX 디자인 80% 완료, 프론트엔드 개발 환경 세팅 완료',
    evidenceFiles: [
      { name: '디자인_시스템.pdf', url: 'https://example.com/design-system.pdf', size: '678KB' }
    ],
    evidenceLinks: [
      { title: 'Figma 디자인', url: 'https://figma.com/design-yoon' }
    ],
    note: '디자인에 많은 시간을 투자했고, 다음 주에는 개발에 집중하겠습니다.',
    reviewedAt: '2025-01-26T14:00:00',
  },
];

// 필터링 헬퍼 함수들
export function getAssignedStudents(): Student[] {
  return mockStudents.filter(s => currentCoach.assignedStudents.includes(s.id));
}

export function getAssignedTeams(): Team[] {
  return mockTeams.filter(t => currentCoach.assignedTeams.includes(t.id));
}

export function getStudentsByTeam(teamId: number): Student[] {
  return mockStudents.filter(s => s.teamId === teamId && currentCoach.assignedStudents.includes(s.id));
}

export function getAssignmentSubmissions(): AssignmentSubmission[] {
  return mockAssignmentSubmissions.filter(s => currentCoach.assignedStudents.includes(s.studentId));
}

export function getKPISubmissions(): KPISubmission[] {
  return mockKPISubmissions.filter(s => currentCoach.assignedStudents.includes(s.studentId));
}

export function getPendingAssignments(): AssignmentSubmission[] {
  return getAssignmentSubmissions().filter(s => s.status === 'pending');
}

export function getPendingKPIs(): KPISubmission[] {
  return getKPISubmissions().filter(s => s.status === 'pending');
}

// 학습 기록 Mock 데이터
export const mockLearningRecords: LearningRecord[] = [
  // 홍길동 (학생 ID: 1) 학습 기록
  { id: 1, studentId: 1, type: 'vod', title: '사업계획서 작성법', date: '2025-01-25T10:30:00', duration: 45, progress: 100, status: 'completed' },
  { id: 2, studentId: 1, type: 'vod', title: '고객 분석 방법론', date: '2025-01-24T14:20:00', duration: 60, progress: 100, status: 'completed' },
  { id: 3, studentId: 1, type: 'assignment', title: '사업계획서 1차 초안', date: '2025-01-25T09:30:00', status: 'pending', details: '초안 작성 완료' },
  { id: 4, studentId: 1, type: 'attendance', title: '1주차 세션', date: '2025-01-22T10:00:00', status: 'completed', details: '출석' },
  { id: 5, studentId: 1, type: 'vod', title: '시장 조사 기법', date: '2025-01-23T16:00:00', duration: 50, progress: 100, status: 'completed' },
  { id: 6, studentId: 1, type: 'kpi', title: '주간 목표 달성률', date: '2025-01-26T18:00:00', status: 'approved', score: 90, feedback: '우수함' },
  { id: 7, studentId: 1, type: 'vod', title: '재무 계획 수립', date: '2025-01-21T11:00:00', duration: 55, progress: 80, status: 'in_progress' },
  { id: 8, studentId: 1, type: 'attendance', title: '2주차 세션', date: '2025-01-29T10:00:00', status: 'completed', details: '출석' },

  // 김철수 (학생 ID: 2) 학습 기록
  { id: 9, studentId: 2, type: 'vod', title: '사업계획서 작성법', date: '2025-01-24T09:00:00', duration: 45, progress: 100, status: 'completed' },
  { id: 10, studentId: 2, type: 'assignment', title: '사업계획서 1차 초안', date: '2025-01-24T14:20:00', status: 'approved', score: 85, feedback: '고객 분석이 우수합니다.' },
  { id: 11, studentId: 2, type: 'attendance', title: '1주차 세션', date: '2025-01-22T10:00:00', status: 'completed', details: '출석' },
  { id: 12, studentId: 2, type: 'vod', title: '고객 분석 방법론', date: '2025-01-23T13:30:00', duration: 60, progress: 70, status: 'in_progress' },

  // 이영희 (학생 ID: 3) 학습 기록
  { id: 13, studentId: 3, type: 'vod', title: '사업계획서 작성법', date: '2025-01-25T08:00:00', duration: 45, progress: 100, status: 'completed' },
  { id: 14, studentId: 3, type: 'vod', title: '고객 분석 방법론', date: '2025-01-24T10:00:00', duration: 60, progress: 100, status: 'completed' },
  { id: 15, studentId: 3, type: 'vod', title: '시장 조사 기법', date: '2025-01-23T15:00:00', duration: 50, progress: 100, status: 'completed' },
  { id: 16, studentId: 3, type: 'assignment', title: '사업계획서 1차 초안', date: '2025-01-25T08:15:00', status: 'pending', details: '제출 완료' },
  { id: 17, studentId: 3, type: 'attendance', title: '1주차 세션', date: '2025-01-22T10:00:00', status: 'completed', details: '출석' },
  { id: 18, studentId: 3, type: 'attendance', title: '2주차 세션', date: '2025-01-29T10:00:00', status: 'completed', details: '출석' },

  // 박민수 (학생 ID: 4) 학습 기록
  { id: 19, studentId: 4, type: 'vod', title: '사업계획서 작성법', date: '2025-01-23T14:00:00', duration: 45, progress: 100, status: 'completed' },
  { id: 20, studentId: 4, type: 'assignment', title: '사업계획서 1차 초안', date: '2025-01-23T16:45:00', status: 'approved', score: 95, feedback: '매우 우수합니다!' },
  { id: 21, studentId: 4, type: 'attendance', title: '1주차 세션', date: '2025-01-22T10:00:00', status: 'completed', details: '출석' },
  { id: 22, studentId: 4, type: 'vod', title: '고객 분석 방법론', date: '2025-01-24T11:00:00', duration: 60, progress: 80, status: 'in_progress' },

  // 최지은 (학생 ID: 5) 학습 기록
  { id: 23, studentId: 5, type: 'vod', title: '사업계획서 작성법', date: '2025-01-24T15:00:00', duration: 45, progress: 100, status: 'completed' },
  { id: 24, studentId: 5, type: 'vod', title: '고객 분석 방법론', date: '2025-01-23T09:00:00', duration: 60, progress: 100, status: 'completed' },
  { id: 25, studentId: 5, type: 'assignment', title: '사업계획서 1차 초안', date: '2025-01-25T10:00:00', status: 'pending', details: '제출 완료' },
  { id: 26, studentId: 5, type: 'attendance', title: '1주차 세션', date: '2025-01-22T10:00:00', status: 'completed', details: '출석' },
];

// 특정 학생의 학습 기록 조회
export function getStudentLearningRecords(studentId: number): LearningRecord[] {
  return mockLearningRecords
    .filter(record => record.studentId === studentId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// 과제 코멘트 Mock 데이터
export const mockAssignmentComments: AssignmentComment[] = [
  // 제출물 ID: 1 (홍길동)
  { id: 1, submissionId: 1, authorId: 10, authorName: '김코치', authorType: 'coach', content: '초안 작성 수고하셨습니다. 시장 조사 부분을 좀 더 보완해주세요.', createdAt: '2025-01-25T10:30:00' },
  { id: 2, submissionId: 1, authorId: 1, authorName: '홍길동', authorType: 'student', content: '알겠습니다. 추가 자료를 조사해서 보완하겠습니다!', createdAt: '2025-01-25T11:00:00' },

  // 제출물 ID: 2 (김철수)
  { id: 3, submissionId: 2, authorId: 10, authorName: '김코치', authorType: 'coach', content: '고객 분석이 매우 우수합니다. 특히 페르소나 설정이 잘 되어 있네요.', createdAt: '2025-01-24T15:00:00' },

  // 제출물 ID: 3 (이영희)
  { id: 4, submissionId: 3, authorId: 10, authorName: '김코치', authorType: 'coach', content: '발표자료가 잘 정리되어 있습니다. 재무 계획 부분을 좀 더 구체화하면 좋겠어요.', createdAt: '2025-01-25T09:00:00' },
  { id: 5, submissionId: 3, authorId: 3, authorName: '이영희', authorType: 'student', content: '재무 계획 부분 수정해서 다시 올리겠습니다.', createdAt: '2025-01-25T09:30:00' },
  { id: 6, submissionId: 3, authorId: 10, authorName: '김코치', authorType: 'coach', content: '네, 수정본 기다리겠습니다!', createdAt: '2025-01-25T09:35:00' },

  // 제출물 ID: 6 (강수진)
  { id: 7, submissionId: 6, authorId: 10, authorName: '김코치', authorType: 'coach', content: '인터뷰 대상자 선정 기준을 명확히 해주세요.', createdAt: '2025-01-24T14:00:00' },

  // 제출물 ID: 7 (윤서연)
  { id: 8, submissionId: 7, authorId: 10, authorName: '김코치', authorType: 'coach', content: '녹취록까지 첨부해주셔서 좋습니다. 인터뷰 내용이 풍부하네요.', createdAt: '2025-01-25T14:00:00' },
  { id: 9, submissionId: 7, authorId: 7, authorName: '윤서연', authorType: 'student', content: '감사합니다! 인터뷰에서 많은 인사이트를 얻었습니다.', createdAt: '2025-01-25T14:30:00' },
];

// 특정 제출물의 코멘트 조회
export function getAssignmentComments(submissionId: number): AssignmentComment[] {
  return mockAssignmentComments
    .filter(comment => comment.submissionId === submissionId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}
