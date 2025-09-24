import { Challenge, Project, AIModel, Achievement, CommunityPost } from '../types/practice';

export const challenges: Challenge[] = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    description: 'Given an array of integers and a target sum, return indices of two numbers that add up to the target.',
    difficulty: 'easy',
    category: 'algorithms',
    language: 'python',
    starterCode: `def two_sum(nums, target):
    """
    Find two numbers in the array that add up to target
    Args:
        nums: List of integers
        target: Target sum
    Returns:
        List of two indices
    """
    # Your code here
    pass`,
    solution: `def two_sum(nums, target):
    num_map = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in num_map:
            return [num_map[complement], i]
        num_map[num] = i
    return []`,
    testCases: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        expectedOutput: '[0,1]',
        description: 'Basic case: 2 + 7 = 9'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        expectedOutput: '[1,2]',
        description: 'Different indices: 2 + 4 = 6'
      }
    ],
    hints: [
      'Use a hash map to store numbers and their indices',
      'For each number, check if its complement exists in the map'
    ],
    completed: false,
    attempts: 0,
    timeSpent: 0
  },
  {
    id: 'neural-network',
    title: 'Build a Simple Neural Network',
    description: 'Implement a basic neural network from scratch using NumPy for binary classification.',
    difficulty: 'medium',
    category: 'ai-ml',
    language: 'python',
    starterCode: `import numpy as np

class NeuralNetwork:
    def __init__(self, input_size, hidden_size, output_size):
        # Initialize weights and biases
        self.W1 = np.random.randn(input_size, hidden_size) * 0.01
        self.b1 = np.zeros((1, hidden_size))
        self.W2 = np.random.randn(hidden_size, output_size) * 0.01
        self.b2 = np.zeros((1, output_size))
    
    def sigmoid(self, z):
        # Implement sigmoid activation
        pass
    
    def forward(self, X):
        # Implement forward propagation
        pass
    
    def train(self, X, y, epochs=1000, learning_rate=0.01):
        # Implement training loop
        pass`,
    solution: `import numpy as np

class NeuralNetwork:
    def __init__(self, input_size, hidden_size, output_size):
        self.W1 = np.random.randn(input_size, hidden_size) * 0.01
        self.b1 = np.zeros((1, hidden_size))
        self.W2 = np.random.randn(hidden_size, output_size) * 0.01
        self.b2 = np.zeros((1, output_size))
    
    def sigmoid(self, z):
        return 1 / (1 + np.exp(-np.clip(z, -250, 250)))
    
    def forward(self, X):
        self.z1 = np.dot(X, self.W1) + self.b1
        self.a1 = self.sigmoid(self.z1)
        self.z2 = np.dot(self.a1, self.W2) + self.b2
        self.a2 = self.sigmoid(self.z2)
        return self.a2
    
    def train(self, X, y, epochs=1000, learning_rate=0.01):
        for i in range(epochs):
            # Forward propagation
            output = self.forward(X)
            
            # Backward propagation
            m = X.shape[0]
            dz2 = output - y
            dW2 = (1/m) * np.dot(self.a1.T, dz2)
            db2 = (1/m) * np.sum(dz2, axis=0, keepdims=True)
            
            dz1 = np.dot(dz2, self.W2.T) * self.a1 * (1 - self.a1)
            dW1 = (1/m) * np.dot(X.T, dz1)
            db1 = (1/m) * np.sum(dz1, axis=0, keepdims=True)
            
            # Update weights
            self.W2 -= learning_rate * dW2
            self.b2 -= learning_rate * db2
            self.W1 -= learning_rate * dW1
            self.b1 -= learning_rate * db1`,
    testCases: [
      {
        input: 'XOR problem: X = [[0,0],[0,1],[1,0],[1,1]], y = [[0],[1],[1],[0]]',
        expectedOutput: 'Accuracy > 90%',
        description: 'Should learn XOR function'
      }
    ],
    hints: [
      'Use sigmoid activation function',
      'Implement backpropagation for gradient descent',
      'Clip values to prevent overflow in sigmoid'
    ],
    completed: false,
    attempts: 0,
    timeSpent: 0
  },
  {
    id: 'rust-web-server',
    title: 'Async Web Server in Rust',
    description: 'Build a high-performance async web server using Tokio and handle concurrent requests.',
    difficulty: 'hard',
    category: 'backend',
    language: 'rust',
    starterCode: `use tokio::net::{TcpListener, TcpStream};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use std::collections::HashMap;

struct HttpServer {
    routes: HashMap<String, Box<dyn Fn() -> String + Send + Sync>>,
}

impl HttpServer {
    fn new() -> Self {
        // Initialize server
    }
    
    fn route<F>(&mut self, path: &str, handler: F) 
    where F: Fn() -> String + Send + Sync + 'static {
        // Add route handler
    }
    
    async fn handle_connection(&self, mut stream: TcpStream) {
        // Handle HTTP request
    }
    
    async fn start(&self, addr: &str) -> Result<(), Box<dyn std::error::Error>> {
        // Start server and accept connections
    }
}`,
    solution: `use tokio::net::{TcpListener, TcpStream};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use std::collections::HashMap;

struct HttpServer {
    routes: HashMap<String, Box<dyn Fn() -> String + Send + Sync>>,
}

impl HttpServer {
    fn new() -> Self {
        Self {
            routes: HashMap::new(),
        }
    }
    
    fn route<F>(&mut self, path: &str, handler: F) 
    where F: Fn() -> String + Send + Sync + 'static {
        self.routes.insert(path.to_string(), Box::new(handler));
    }
    
    async fn handle_connection(&self, mut stream: TcpStream) {
        let mut buffer = [0; 1024];
        if let Ok(n) = stream.read(&mut buffer).await {
            let request = String::from_utf8_lossy(&buffer[..n]);
            let path = self.parse_path(&request);
            
            let response = if let Some(handler) = self.routes.get(&path) {
                format!("HTTP/1.1 200 OK\\r\\n\\r\\n{}", handler())
            } else {
                "HTTP/1.1 404 NOT FOUND\\r\\n\\r\\n404 Not Found".to_string()
            };
            
            let _ = stream.write_all(response.as_bytes()).await;
        }
    }
    
    fn parse_path(&self, request: &str) -> String {
        request.lines()
            .next()
            .and_then(|line| line.split_whitespace().nth(1))
            .unwrap_or("/")
            .to_string()
    }
    
    async fn start(&self, addr: &str) -> Result<(), Box<dyn std::error::Error>> {
        let listener = TcpListener::bind(addr).await?;
        println!("Server running on {}", addr);
        
        loop {
            let (stream, _) = listener.accept().await?;
            let server = std::sync::Arc::new(self);
            
            tokio::spawn(async move {
                server.handle_connection(stream).await;
            });
        }
    }
}`,
    testCases: [
      {
        input: 'GET / HTTP/1.1',
        expectedOutput: 'HTTP/1.1 200 OK',
        description: 'Should handle basic GET request'
      }
    ],
    hints: [
      'Use Arc for sharing server state across tasks',
      'Parse HTTP request to extract path',
      'Spawn new task for each connection'
    ],
    completed: false,
    attempts: 0,
    timeSpent: 0
  }
];

export const projects: Project[] = [
  {
    id: 'ai-chatbot',
    title: 'AI-Powered Chatbot',
    description: 'Build a complete chatbot with React frontend, Node.js backend, and AI integration.',
    difficulty: 'intermediate',
    category: 'Full-Stack AI',
    technologies: ['React', 'Node.js', 'OpenAI API', 'WebSocket', 'MongoDB'],
    estimatedTime: '2-3 weeks',
    steps: [
      {
        id: 'setup-frontend',
        title: 'Setup React Frontend',
        description: 'Create a responsive chat interface with real-time messaging',
        completed: false
      },
      {
        id: 'backend-api',
        title: 'Build Backend API',
        description: 'Implement REST API with WebSocket support for real-time chat',
        completed: false
      },
      {
        id: 'ai-integration',
        title: 'Integrate AI Model',
        description: 'Connect to AI service and implement streaming responses',
        completed: false
      },
      {
        id: 'database-setup',
        title: 'Setup Database',
        description: 'Store chat history and user sessions in MongoDB',
        completed: false
      },
      {
        id: 'deployment',
        title: 'Deploy Application',
        description: 'Deploy to cloud platform with CI/CD pipeline',
        completed: false
      }
    ],
    completed: false,
    progress: 0
  },
  {
    id: 'ml-pipeline',
    title: 'Machine Learning Pipeline',
    description: 'Create an end-to-end ML pipeline with data processing, training, and deployment.',
    difficulty: 'advanced',
    category: 'MLOps',
    technologies: ['Python', 'TensorFlow', 'Docker', 'Kubernetes', 'MLflow'],
    estimatedTime: '3-4 weeks',
    steps: [
      {
        id: 'data-pipeline',
        title: 'Data Processing Pipeline',
        description: 'Build automated data ingestion and preprocessing',
        completed: false
      },
      {
        id: 'model-training',
        title: 'Model Training & Validation',
        description: 'Implement training loop with hyperparameter tuning',
        completed: false
      },
      {
        id: 'model-serving',
        title: 'Model Serving API',
        description: 'Create REST API for model inference',
        completed: false
      },
      {
        id: 'monitoring',
        title: 'Model Monitoring',
        description: 'Implement model performance monitoring and alerting',
        completed: false
      },
      {
        id: 'cicd-pipeline',
        title: 'CI/CD Pipeline',
        description: 'Automate testing, building, and deployment',
        completed: false
      }
    ],
    completed: false,
    progress: 0
  }
];

export const aiModels: AIModel[] = [
  {
    id: 'text-classifier',
    name: 'Text Sentiment Classifier',
    description: 'Binary sentiment classification model for product reviews',
    type: 'classification',
    framework: 'tensorflow',
    parameters: [
      { name: 'learning_rate', type: 'number', value: 0.001, min: 0.0001, max: 0.1 },
      { name: 'batch_size', type: 'select', value: '32', options: ['16', '32', '64', '128'] },
      { name: 'epochs', type: 'number', value: 10, min: 1, max: 100 },
      { name: 'dropout_rate', type: 'number', value: 0.2, min: 0, max: 0.8 }
    ],
    trainingData: 'Amazon Product Reviews (50k samples)',
    accuracy: 0.89,
    status: 'ready'
  },
  {
    id: 'image-classifier',
    name: 'Image Classification CNN',
    description: 'Convolutional neural network for image classification',
    type: 'computer-vision',
    framework: 'pytorch',
    parameters: [
      { name: 'architecture', type: 'select', value: 'resnet50', options: ['resnet18', 'resnet50', 'efficientnet'] },
      { name: 'learning_rate', type: 'number', value: 0.01, min: 0.001, max: 0.1 },
      { name: 'weight_decay', type: 'number', value: 0.0001, min: 0, max: 0.01 },
      { name: 'augmentation', type: 'boolean', value: true }
    ],
    trainingData: 'CIFAR-10 Dataset',
    accuracy: 0.94,
    status: 'training'
  },
  {
    id: 'text-generator',
    name: 'GPT-style Text Generator',
    description: 'Transformer model for text generation',
    type: 'generative',
    framework: 'huggingface',
    parameters: [
      { name: 'model_size', type: 'select', value: 'small', options: ['small', 'medium', 'large'] },
      { name: 'max_length', type: 'number', value: 512, min: 128, max: 2048 },
      { name: 'temperature', type: 'number', value: 0.8, min: 0.1, max: 2.0 },
      { name: 'top_p', type: 'number', value: 0.9, min: 0.1, max: 1.0 }
    ],
    status: 'deployed'
  }
];

export const achievements: Achievement[] = [
  {
    id: 'first-course',
    title: 'Getting Started',
    description: 'Complete your first course',
    icon: '🎯',
    category: 'learning',
    requirement: 'Complete 1 course',
    progress: 1,
    maxProgress: 1,
    unlocked: true,
    unlockedAt: new Date('2024-01-15'),
    rarity: 'common'
  },
  {
    id: 'coding-streak',
    title: 'Code Warrior',
    description: 'Maintain a 7-day coding streak',
    icon: '🔥',
    category: 'streak',
    requirement: 'Code for 7 consecutive days',
    progress: 5,
    maxProgress: 7,
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'ai-master',
    title: 'AI Master',
    description: 'Complete all AI/ML courses',
    icon: '🧠',
    category: 'learning',
    requirement: 'Complete all AI courses',
    progress: 2,
    maxProgress: 5,
    unlocked: false,
    rarity: 'epic'
  },
  {
    id: 'full-stack-hero',
    title: 'Full-Stack Hero',
    description: 'Build and deploy 5 full-stack projects',
    icon: '🚀',
    category: 'projects',
    requirement: 'Deploy 5 full-stack applications',
    progress: 1,
    maxProgress: 5,
    unlocked: false,
    rarity: 'legendary'
  },
  {
    id: 'community-helper',
    title: 'Community Helper',
    description: 'Help 50 fellow developers',
    icon: '🤝',
    category: 'community',
    requirement: 'Answer 50 questions in community',
    progress: 23,
    maxProgress: 50,
    unlocked: false,
    rarity: 'rare'
  },
  {
    id: 'speed-coder',
    title: 'Speed Coder',
    description: 'Solve 10 coding challenges in under 30 minutes',
    icon: '⚡',
    category: 'coding',
    requirement: 'Fast problem solving',
    progress: 7,
    maxProgress: 10,
    unlocked: false,
    rarity: 'epic'
  }
];

export const communityPosts: CommunityPost[] = [
  {
    id: 'post-1',
    author: {
      id: 'user-1',
      name: 'Sarah Chen',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
      level: 15,
      title: 'AI Engineer'
    },
    title: 'How to optimize neural network training for large datasets?',
    content: 'I\'m working on a computer vision project with 100k+ images. Training is taking forever even with GPU. Any tips for optimization?',
    category: 'question',
    tags: ['machine-learning', 'optimization', 'computer-vision'],
    likes: 24,
    replies: 8,
    createdAt: new Date('2024-01-20T10:30:00'),
    liked: false
  },
  {
    id: 'post-2',
    author: {
      id: 'user-2',
      name: 'Alex Rodriguez',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100',
      level: 22,
      title: 'Full-Stack Developer'
    },
    title: 'Built a real-time chat app with Rust and React!',
    content: 'Just finished my latest project - a high-performance chat application using Rust backend with WebSocket streaming and React frontend. Handles 1000+ concurrent users!',
    category: 'showcase',
    tags: ['rust', 'react', 'websockets', 'full-stack'],
    likes: 156,
    replies: 23,
    createdAt: new Date('2024-01-19T15:45:00'),
    liked: true
  },
  {
    id: 'post-3',
    author: {
      id: 'user-3',
      name: 'Maya Patel',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100',
      level: 18,
      title: 'ML Engineer'
    },
    title: 'Best practices for MLOps in production?',
    content: 'Starting to deploy ML models in production. What are the essential tools and practices for MLOps? Looking for recommendations on monitoring, versioning, and CI/CD.',
    category: 'discussion',
    tags: ['mlops', 'production', 'devops', 'best-practices'],
    likes: 89,
    replies: 15,
    createdAt: new Date('2024-01-18T09:20:00'),
    liked: false
  },
  {
    id: 'post-4',
    author: {
      id: 'user-4',
      name: 'David Kim',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100',
      level: 12,
      title: 'Backend Developer'
    },
    title: 'Tutorial: Building microservices with Docker and Kubernetes',
    content: 'Step-by-step guide to containerizing your applications and orchestrating them with Kubernetes. Includes practical examples and best practices.',
    category: 'tutorial',
    tags: ['docker', 'kubernetes', 'microservices', 'devops'],
    likes: 203,
    replies: 31,
    createdAt: new Date('2024-01-17T14:10:00'),
    liked: true
  }
];