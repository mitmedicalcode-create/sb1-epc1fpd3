export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'super_admin' | 'admin' | 'moderator' | 'instructor';
  avatar?: string;
  lastLogin: Date;
  permissions: string[];
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  joinDate: Date;
  lastActive: Date;
  status: 'active' | 'inactive' | 'suspended' | 'banned';
  coursesEnrolled: number;
  coursesCompleted: number;
  totalTimeSpent: number;
  level: number;
  achievements: number;
  subscription: 'free' | 'premium' | 'enterprise';
  location?: string;
}

export interface CourseManagement {
  id: string;
  title: string;
  instructor: string;
  category: string;
  status: 'draft' | 'published' | 'archived';
  enrollments: number;
  completionRate: number;
  rating: number;
  createdAt: Date;
  lastUpdated: Date;
  revenue: number;
}

export interface SystemMetrics {
  totalUsers: number;
  activeUsers: number;
  totalCourses: number;
  totalRevenue: number;
  serverUptime: number;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  apiRequests: number;
  errorRate: number;
}

export interface ContentReport {
  id: string;
  type: 'course' | 'comment' | 'post' | 'user';
  contentId: string;
  reportedBy: string;
  reason: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface AnalyticsData {
  userGrowth: { date: string; users: number }[];
  courseEnrollments: { course: string; enrollments: number }[];
  revenueData: { month: string; revenue: number }[];
  userActivity: { hour: number; activeUsers: number }[];
  topCourses: { title: string; enrollments: number; rating: number }[];
  userRetention: { week: number; retention: number }[];
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  targetUsers: 'all' | 'premium' | 'instructors' | 'specific';
  specificUsers?: string[];
  scheduledAt?: Date;
  sentAt?: Date;
  status: 'draft' | 'scheduled' | 'sent';
}

export interface AdminSettings {
  platform: {
    name: string;
    description: string;
    logo: string;
    primaryColor: string;
    secondaryColor: string;
    maintenanceMode: boolean;
    registrationEnabled: boolean;
  };
  features: {
    aiLab: boolean;
    codePractice: boolean;
    community: boolean;
    achievements: boolean;
    certificates: boolean;
  };
  limits: {
    maxUsersPerCourse: number;
    maxCoursesPerUser: number;
    maxFileSize: number;
    apiRateLimit: number;
  };
  integrations: {
    emailProvider: string;
    paymentProvider: string;
    analyticsProvider: string;
    storageProvider: string;
  };
}