import { Course, LearningPath } from '../types/learning';

export const courses: Course[] = [
  {
    id: 'ai-fundamentals',
    title: 'AI & Machine Learning Fundamentals',
    description: 'Master the core concepts of AI, ML algorithms, and neural networks from scratch.',
    category: 'ai-ml',
    difficulty: 'beginner',
    duration: '8 weeks',
    prerequisites: ['Basic Python', 'Mathematics'],
    technologies: ['Python', 'TensorFlow', 'PyTorch', 'NumPy', 'Pandas'],
    thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 0,
    enrolled: false,
    lessons: [
      {
        id: 'intro-ai',
        title: 'Introduction to Artificial Intelligence',
        description: 'Understanding AI, ML, and Deep Learning concepts',
        type: 'theory',
        content: 'Comprehensive overview of AI landscape and applications',
        completed: false,
        duration: '45 min'
      },
      {
        id: 'neural-networks',
        title: 'Neural Networks Basics',
        description: 'Building your first neural network',
        type: 'code',
        content: 'Hands-on implementation of neural networks',
        codeExample: {
          language: 'python',
          code: `import numpy as np
import tensorflow as tf

# Simple Neural Network
model = tf.keras.Sequential([
    tf.keras.layers.Dense(128, activation='relu', input_shape=(784,)),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(10, activation='softmax')
])

model.compile(optimizer='adam',
              loss='sparse_categorical_crossentropy',
              metrics=['accuracy'])`,
          explanation: 'This creates a basic neural network with one hidden layer for image classification.',
          runnable: true
        },
        completed: false,
        duration: '60 min'
      }
    ]
  },
  {
    id: 'rust-backend',
    title: 'High-Performance Rust Backend Development',
    description: 'Build scalable, concurrent backends with Rust for AI applications.',
    category: 'backend',
    difficulty: 'intermediate',
    duration: '10 weeks',
    prerequisites: ['Basic Programming', 'System Concepts'],
    technologies: ['Rust', 'Tokio', 'Actix-web', 'PostgreSQL', 'Redis'],
    thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 0,
    enrolled: false,
    lessons: [
      {
        id: 'rust-basics',
        title: 'Rust Fundamentals',
        description: 'Memory safety, ownership, and borrowing',
        type: 'code',
        content: 'Core Rust concepts for systems programming',
        codeExample: {
          language: 'rust',
          code: `use tokio::net::TcpListener;
use tokio::io::{AsyncReadExt, AsyncWriteExt};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    
    loop {
        let (mut socket, _) = listener.accept().await?;
        
        tokio::spawn(async move {
            let mut buf = [0; 1024];
            
            match socket.read(&mut buf).await {
                Ok(n) if n == 0 => return,
                Ok(n) => {
                    if socket.write_all(&buf[0..n]).await.is_err() {
                        return;
                    }
                }
                Err(_) => return,
            }
        });
    }
}`,
          explanation: 'Async TCP server handling concurrent connections with Tokio runtime.',
          runnable: false
        },
        completed: false,
        duration: '90 min'
      }
    ]
  },
  {
    id: 'react-advanced',
    title: 'Advanced React & Modern Frontend',
    description: 'Master React, TypeScript, and modern frontend architecture patterns.',
    category: 'frontend',
    difficulty: 'intermediate',
    duration: '6 weeks',
    prerequisites: ['JavaScript ES6+', 'HTML/CSS'],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Zustand'],
    thumbnail: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 0,
    enrolled: false,
    lessons: [
      {
        id: 'react-hooks',
        title: 'Advanced React Hooks',
        description: 'Custom hooks and performance optimization',
        type: 'code',
        content: 'Building reusable and performant React components',
        codeExample: {
          language: 'typescript',
          code: `import { useState, useEffect, useCallback } from 'react';

interface UseWebSocketProps {
  url: string;
  onMessage: (data: any) => void;
}

export const useWebSocket = ({ url, onMessage }: UseWebSocketProps) => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(() => {
    const ws = new WebSocket(url);
    
    ws.onopen = () => setIsConnected(true);
    ws.onclose = () => setIsConnected(false);
    ws.onmessage = (event) => onMessage(JSON.parse(event.data));
    
    setSocket(ws);
  }, [url, onMessage]);

  const sendMessage = useCallback((message: any) => {
    if (socket && isConnected) {
      socket.send(JSON.stringify(message));
    }
  }, [socket, isConnected]);

  useEffect(() => {
    connect();
    return () => socket?.close();
  }, [connect]);

  return { isConnected, sendMessage, connect };
};`,
          explanation: 'Custom hook for WebSocket connections with automatic reconnection.',
          runnable: true
        },
        completed: false,
        duration: '75 min'
      }
    ]
  },
  {
    id: 'ai-deployment',
    title: 'AI Model Deployment & MLOps',
    description: 'Deploy AI models at scale with Docker, Kubernetes, and cloud platforms.',
    category: 'devops',
    difficulty: 'advanced',
    duration: '12 weeks',
    prerequisites: ['ML Fundamentals', 'Docker', 'Cloud Basics'],
    technologies: ['Docker', 'Kubernetes', 'AWS', 'MLflow', 'Prometheus'],
    thumbnail: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 0,
    enrolled: false,
    lessons: [
      {
        id: 'model-containerization',
        title: 'Containerizing AI Models',
        description: 'Docker containers for ML model deployment',
        type: 'code',
        content: 'Creating production-ready containers for AI applications',
        completed: false,
        duration: '120 min'
      }
    ]
  },
  {
    id: 'fullstack-ai-app',
    title: 'Full-Stack AI Application Development',
    description: 'Build complete AI applications from frontend to deployment.',
    category: 'fullstack',
    difficulty: 'advanced',
    duration: '16 weeks',
    prerequisites: ['React', 'Backend Development', 'AI Fundamentals'],
    technologies: ['React', 'Rust', 'Python', 'PostgreSQL', 'Docker', 'AWS'],
    thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    progress: 0,
    enrolled: false,
    lessons: [
      {
        id: 'architecture-design',
        title: 'System Architecture Design',
        description: 'Designing scalable AI application architecture',
        type: 'theory',
        content: 'Best practices for full-stack AI applications',
        completed: false,
        duration: '90 min'
      }
    ]
  }
];

export const learningPaths: LearningPath[] = [
  {
    id: 'ai-engineer-path',
    title: 'AI Engineer Career Path',
    description: 'Complete journey from beginner to AI engineer with hands-on projects',
    courses: ['ai-fundamentals', 'rust-backend', 'ai-deployment', 'fullstack-ai-app'],
    estimatedTime: '8-12 months',
    difficulty: 'beginner'
  },
  {
    id: 'fullstack-developer-path',
    title: 'Full-Stack Developer Path',
    description: 'Master modern web development with React, Rust, and cloud deployment',
    courses: ['react-advanced', 'rust-backend', 'ai-deployment'],
    estimatedTime: '6-9 months',
    difficulty: 'intermediate'
  },
  {
    id: 'ml-engineer-path',
    title: 'ML Engineer Specialization',
    description: 'Focus on machine learning, model deployment, and MLOps practices',
    courses: ['ai-fundamentals', 'ai-deployment', 'fullstack-ai-app'],
    estimatedTime: '10-14 months',
    difficulty: 'intermediate'
  }
];