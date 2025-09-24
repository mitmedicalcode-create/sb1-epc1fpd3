import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';

interface RealtimeState {
  activeUsers: number;
  onlineStudents: Array<{
    id: string;
    name: string;
    avatar: string;
    currentActivity: string;
    lastSeen: Date;
  }>;
  systemMetrics: {
    cpuUsage: number;
    memoryUsage: number;
    activeConnections: number;
    requestsPerMinute: number;
  };
  notifications: Array<{
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    message: string;
    timestamp: Date;
    read: boolean;
  }>;
  courseActivity: Array<{
    courseId: string;
    courseName: string;
    activeStudents: number;
    completionsToday: number;
  }>;
}

interface RealtimeContextType {
  state: RealtimeState;
  sendNotification: (message: string, type?: 'info' | 'success' | 'warning' | 'error') => void;
  markNotificationRead: (id: string) => void;
  updateUserActivity: (activity: string) => void;
}

const initialState: RealtimeState = {
  activeUsers: 0,
  onlineStudents: [],
  systemMetrics: {
    cpuUsage: 0,
    memoryUsage: 0,
    activeConnections: 0,
    requestsPerMinute: 0
  },
  notifications: [],
  courseActivity: []
};

type RealtimeAction =
  | { type: 'UPDATE_ACTIVE_USERS'; payload: number }
  | { type: 'UPDATE_ONLINE_STUDENTS'; payload: RealtimeState['onlineStudents'] }
  | { type: 'UPDATE_SYSTEM_METRICS'; payload: RealtimeState['systemMetrics'] }
  | { type: 'ADD_NOTIFICATION'; payload: Omit<RealtimeState['notifications'][0], 'id' | 'timestamp' | 'read'> }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'UPDATE_COURSE_ACTIVITY'; payload: RealtimeState['courseActivity'] };

const realtimeReducer = (state: RealtimeState, action: RealtimeAction): RealtimeState => {
  switch (action.type) {
    case 'UPDATE_ACTIVE_USERS':
      return { ...state, activeUsers: action.payload };
    case 'UPDATE_ONLINE_STUDENTS':
      return { ...state, onlineStudents: action.payload };
    case 'UPDATE_SYSTEM_METRICS':
      return { ...state, systemMetrics: action.payload };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [
          {
            ...action.payload,
            id: Date.now().toString(),
            timestamp: new Date(),
            read: false
          },
          ...state.notifications
        ]
      };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(notif =>
          notif.id === action.payload ? { ...notif, read: true } : notif
        )
      };
    case 'UPDATE_COURSE_ACTIVITY':
      return { ...state, courseActivity: action.payload };
    default:
      return state;
  }
};

const RealtimeContext = createContext<RealtimeContextType | undefined>(undefined);

export const RealtimeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(realtimeReducer, initialState);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update active users (simulate fluctuation)
      const activeUsers = Math.floor(Math.random() * 50) + 150;
      dispatch({ type: 'UPDATE_ACTIVE_USERS', payload: activeUsers });

      // Update system metrics
      const systemMetrics = {
        cpuUsage: Math.floor(Math.random() * 30) + 40,
        memoryUsage: Math.floor(Math.random() * 20) + 50,
        activeConnections: activeUsers,
        requestsPerMinute: Math.floor(Math.random() * 500) + 800
      };
      dispatch({ type: 'UPDATE_SYSTEM_METRICS', payload: systemMetrics });

      // Update online students
      const onlineStudents = Array.from({ length: Math.floor(Math.random() * 10) + 5 }, (_, i) => ({
        id: `student-${i}`,
        name: ['Alice Chen', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown', 'Frank Miller', 'Grace Lee', 'Henry Taylor', 'Ivy Johnson', 'Jack Anderson'][i] || `Student ${i}`,
        avatar: `https://images.pexels.com/photos/${1000000 + i}/pexels-photo-${1000000 + i}.jpeg?auto=compress&cs=tinysrgb&w=100`,
        currentActivity: ['Studying AI Fundamentals', 'Coding in Rust', 'Building React App', 'Learning ML', 'Practicing Algorithms'][Math.floor(Math.random() * 5)],
        lastSeen: new Date()
      }));
      dispatch({ type: 'UPDATE_ONLINE_STUDENTS', payload: onlineStudents });

      // Update course activity
      const courseActivity = [
        { courseId: '1', courseName: 'AI Fundamentals', activeStudents: Math.floor(Math.random() * 20) + 10, completionsToday: Math.floor(Math.random() * 5) + 2 },
        { courseId: '2', courseName: 'Rust Backend', activeStudents: Math.floor(Math.random() * 15) + 8, completionsToday: Math.floor(Math.random() * 3) + 1 },
        { courseId: '3', courseName: 'React Advanced', activeStudents: Math.floor(Math.random() * 25) + 15, completionsToday: Math.floor(Math.random() * 4) + 3 },
        { courseId: '4', courseName: 'Full-Stack AI', activeStudents: Math.floor(Math.random() * 12) + 6, completionsToday: Math.floor(Math.random() * 2) + 1 }
      ];
      dispatch({ type: 'UPDATE_COURSE_ACTIVITY', payload: courseActivity });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Simulate random notifications
  useEffect(() => {
    const notificationInterval = setInterval(() => {
      const notifications = [
        { type: 'info' as const, message: 'New student enrolled in AI Fundamentals course' },
        { type: 'success' as const, message: 'Course completion milestone reached!' },
        { type: 'warning' as const, message: 'High server load detected' },
        { type: 'info' as const, message: 'Student submitted new project for review' },
        { type: 'success' as const, message: 'Achievement unlocked by multiple students' }
      ];
      
      if (Math.random() > 0.7) {
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        dispatch({ type: 'ADD_NOTIFICATION', payload: randomNotification });
      }
    }, 8000);

    return () => clearInterval(notificationInterval);
  }, []);

  const sendNotification = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: { type, message } });
  };

  const markNotificationRead = (id: string) => {
    dispatch({ type: 'MARK_NOTIFICATION_READ', payload: id });
  };

  const updateUserActivity = (activity: string) => {
    // This would update the current user's activity in a real system
    console.log('User activity updated:', activity);
  };

  return (
    <RealtimeContext.Provider value={{
      state,
      sendNotification,
      markNotificationRead,
      updateUserActivity
    }}>
      {children}
    </RealtimeContext.Provider>
  );
};

export const useRealtime = (): RealtimeContextType => {
  const context = useContext(RealtimeContext);
  if (!context) {
    throw new Error('useRealtime must be used within a RealtimeProvider');
  }
  return context;
};