import { PlatformUser, CourseManagement, SystemMetrics, ContentReport, AnalyticsData, Notification, AdminUser } from '../types/admin';

export const adminUser: AdminUser = {
  id: 'admin-1',
  name: 'Alex Admin',
  email: 'admin@aidevacademy.com',
  role: 'super_admin',
  avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
  lastLogin: new Date(),
  permissions: ['user_management', 'course_management', 'analytics', 'system_settings', 'content_moderation']
};

export const platformUsers: PlatformUser[] = [
  {
    id: 'user-1',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
    joinDate: new Date('2024-01-15'),
    lastActive: new Date('2024-01-20T14:30:00'),
    status: 'active',
    coursesEnrolled: 5,
    coursesCompleted: 2,
    totalTimeSpent: 2400, // minutes
    level: 15,
    achievements: 12,
    subscription: 'premium',
    location: 'San Francisco, CA'
  },
  {
    id: 'user-2',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
    joinDate: new Date('2024-01-10'),
    lastActive: new Date('2024-01-19T09:15:00'),
    status: 'active',
    coursesEnrolled: 3,
    coursesCompleted: 1,
    totalTimeSpent: 1800,
    level: 8,
    achievements: 6,
    subscription: 'free',
    location: 'New York, NY'
  },
  {
    id: 'user-3',
    name: 'Emma Wilson',
    email: 'emma@example.com',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
    joinDate: new Date('2024-01-05'),
    lastActive: new Date('2024-01-18T16:45:00'),
    status: 'inactive',
    coursesEnrolled: 2,
    coursesCompleted: 0,
    totalTimeSpent: 600,
    level: 3,
    achievements: 2,
    subscription: 'free',
    location: 'London, UK'
  },
  {
    id: 'user-4',
    name: 'David Rodriguez',
    email: 'david@example.com',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100',
    joinDate: new Date('2023-12-20'),
    lastActive: new Date('2024-01-20T11:20:00'),
    status: 'active',
    coursesEnrolled: 8,
    coursesCompleted: 4,
    totalTimeSpent: 4200,
    level: 25,
    achievements: 18,
    subscription: 'enterprise',
    location: 'Austin, TX'
  }
];

export const courseManagement: CourseManagement[] = [
  {
    id: 'course-1',
    title: 'AI & Machine Learning Fundamentals',
    instructor: 'Dr. Sarah Mitchell',
    category: 'AI/ML',
    status: 'published',
    enrollments: 1247,
    completionRate: 78,
    rating: 4.8,
    createdAt: new Date('2023-11-15'),
    lastUpdated: new Date('2024-01-10'),
    revenue: 24940
  },
  {
    id: 'course-2',
    title: 'Advanced React Development',
    instructor: 'Alex Thompson',
    category: 'Frontend',
    status: 'published',
    enrollments: 892,
    completionRate: 85,
    rating: 4.6,
    createdAt: new Date('2023-12-01'),
    lastUpdated: new Date('2024-01-15'),
    revenue: 17840
  },
  {
    id: 'course-3',
    title: 'Rust Backend Development',
    instructor: 'Maria Garcia',
    category: 'Backend',
    status: 'published',
    enrollments: 634,
    completionRate: 72,
    rating: 4.9,
    createdAt: new Date('2023-10-20'),
    lastUpdated: new Date('2024-01-08'),
    revenue: 19020
  },
  {
    id: 'course-4',
    title: 'Docker & Kubernetes Mastery',
    instructor: 'John Chen',
    category: 'DevOps',
    status: 'draft',
    enrollments: 0,
    completionRate: 0,
    rating: 0,
    createdAt: new Date('2024-01-18'),
    lastUpdated: new Date('2024-01-20'),
    revenue: 0
  }
];

export const systemMetrics: SystemMetrics = {
  totalUsers: 15847,
  activeUsers: 3421,
  totalCourses: 127,
  totalRevenue: 284750,
  serverUptime: 99.8,
  cpuUsage: 45,
  memoryUsage: 62,
  diskUsage: 78,
  apiRequests: 125000,
  errorRate: 0.2
};

export const contentReports: ContentReport[] = [
  {
    id: 'report-1',
    type: 'comment',
    contentId: 'comment-123',
    reportedBy: 'user-5',
    reason: 'Inappropriate content',
    description: 'Contains offensive language and harassment',
    status: 'pending',
    createdAt: new Date('2024-01-20T10:30:00'),
    severity: 'high'
  },
  {
    id: 'report-2',
    type: 'course',
    contentId: 'course-456',
    reportedBy: 'user-6',
    reason: 'Copyright violation',
    description: 'Course content appears to be copied from another source',
    status: 'reviewed',
    createdAt: new Date('2024-01-19T14:15:00'),
    severity: 'medium'
  },
  {
    id: 'report-3',
    type: 'user',
    contentId: 'user-789',
    reportedBy: 'user-7',
    reason: 'Spam',
    description: 'User is posting promotional content repeatedly',
    status: 'resolved',
    createdAt: new Date('2024-01-18T09:45:00'),
    severity: 'low'
  }
];

export const analyticsData: AnalyticsData = {
  userGrowth: [
    { date: '2024-01-01', users: 12500 },
    { date: '2024-01-05', users: 13200 },
    { date: '2024-01-10', users: 14100 },
    { date: '2024-01-15', users: 15200 },
    { date: '2024-01-20', users: 15847 }
  ],
  courseEnrollments: [
    { course: 'AI Fundamentals', enrollments: 1247 },
    { course: 'React Development', enrollments: 892 },
    { course: 'Rust Backend', enrollments: 634 },
    { course: 'Python ML', enrollments: 567 },
    { course: 'DevOps Basics', enrollments: 423 }
  ],
  revenueData: [
    { month: 'Oct 2023', revenue: 45000 },
    { month: 'Nov 2023', revenue: 52000 },
    { month: 'Dec 2023', revenue: 61000 },
    { month: 'Jan 2024', revenue: 68000 }
  ],
  userActivity: [
    { hour: 0, activeUsers: 45 },
    { hour: 6, activeUsers: 120 },
    { hour: 9, activeUsers: 890 },
    { hour: 12, activeUsers: 1200 },
    { hour: 15, activeUsers: 1450 },
    { hour: 18, activeUsers: 1100 },
    { hour: 21, activeUsers: 650 },
    { hour: 23, activeUsers: 280 }
  ],
  topCourses: [
    { title: 'AI Fundamentals', enrollments: 1247, rating: 4.8 },
    { title: 'React Development', enrollments: 892, rating: 4.6 },
    { title: 'Rust Backend', enrollments: 634, rating: 4.9 },
    { title: 'Python ML', enrollments: 567, rating: 4.7 },
    { title: 'DevOps Basics', enrollments: 423, rating: 4.5 }
  ],
  userRetention: [
    { week: 1, retention: 100 },
    { week: 2, retention: 85 },
    { week: 4, retention: 72 },
    { week: 8, retention: 58 },
    { week: 12, retention: 45 }
  ]
};

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    title: 'New Course Launch',
    message: 'Exciting news! Our new Docker & Kubernetes course is now available.',
    type: 'info',
    targetUsers: 'all',
    scheduledAt: new Date('2024-01-25T10:00:00'),
    status: 'scheduled'
  },
  {
    id: 'notif-2',
    title: 'Premium Feature Update',
    message: 'New AI Lab features are now available for premium subscribers.',
    type: 'success',
    targetUsers: 'premium',
    sentAt: new Date('2024-01-20T09:00:00'),
    status: 'sent'
  },
  {
    id: 'notif-3',
    title: 'Maintenance Notice',
    message: 'Scheduled maintenance will occur on Sunday from 2-4 AM UTC.',
    type: 'warning',
    targetUsers: 'all',
    status: 'draft'
  }
];