import React, { useState } from 'react';
import { Server, Database, Zap, Code, Monitor, Settings, Play, Terminal } from 'lucide-react';

export const BackendHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rust' | 'nodejs' | 'architecture' | 'monitoring'>('rust');
  const [terminalOutput, setTerminalOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const runCommand = (command: string) => {
    setIsRunning(true);
    setTerminalOutput(prev => prev + `$ ${command}\n`);
    
    // Simulate command execution
    setTimeout(() => {
      const outputs = {
        'cargo new my-api': 'Created binary (application) `my-api` package\n',
        'cargo run': 'Compiling my-api v0.1.0\n    Finished dev [unoptimized + debuginfo] target(s) in 2.34s\n     Running `target/debug/my-api`\nServer running on http://127.0.0.1:8080\n',
        'npm init -y': 'Wrote to package.json\n',
        'npm start': 'Server running on port 3000\n'
      };
      
      setTerminalOutput(prev => prev + (outputs[command as keyof typeof outputs] || 'Command executed successfully\n'));
      setIsRunning(false);
    }, 1500);
  };

  const rustExamples = [
    {
      title: 'High-Performance Web Server',
      description: 'Build a concurrent web server with Tokio',
      code: `use tokio::net::TcpListener;
use tokio::io::{AsyncReadExt, AsyncWriteExt};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let listener = TcpListener::bind("127.0.0.1:8080").await?;
    println!("Server running on http://127.0.0.1:8080");
    
    loop {
        let (mut socket, _) = listener.accept().await?;
        
        tokio::spawn(async move {
            let mut buf = [0; 1024];
            
            match socket.read(&mut buf).await {
                Ok(n) if n == 0 => return,
                Ok(n) => {
                    let response = "HTTP/1.1 200 OK\\r\\n\\r\\nHello, World!";
                    let _ = socket.write_all(response.as_bytes()).await;
                }
                Err(_) => return,
            }
        });
    }
}`,
      language: 'rust'
    },
    {
      title: 'Database Connection Pool',
      description: 'Efficient database connections with connection pooling',
      code: `use sqlx::{PgPool, Row};
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
struct User {
    id: i32,
    name: String,
    email: String,
}

async fn get_users(pool: &PgPool) -> Result<Vec<User>, sqlx::Error> {
    let rows = sqlx::query("SELECT id, name, email FROM users")
        .fetch_all(pool)
        .await?;
    
    let users: Vec<User> = rows
        .iter()
        .map(|row| User {
            id: row.get("id"),
            name: row.get("name"),
            email: row.get("email"),
        })
        .collect();
    
    Ok(users)
}

async fn create_user(pool: &PgPool, user: User) -> Result<User, sqlx::Error> {
    let row = sqlx::query_as!(
        User,
        "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name, email",
        user.name,
        user.email
    )
    .fetch_one(pool)
    .await?;
    
    Ok(row)
}`,
      language: 'rust'
    }
  ];

  const nodejsExamples = [
    {
      title: 'Express API with TypeScript',
      description: 'RESTful API with Express and TypeScript',
      code: `import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/users', async (req: Request, res: Response) => {
  try {
    // Simulate database query
    const users = await getUsersFromDB();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(\`Server running on port \${PORT}\`);
});`,
      language: 'typescript'
    },
    {
      title: 'WebSocket Real-time Server',
      description: 'Real-time communication with Socket.IO',
      code: `import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import Redis from 'ioredis';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const redis = new Redis(process.env.REDIS_URL);

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join-room', (room) => {
    socket.join(room);
    socket.to(room).emit('user-joined', socket.id);
  });
  
  socket.on('message', async (data) => {
    // Store message in Redis
    await redis.lpush(\`messages:\${data.room}\`, JSON.stringify({
      id: socket.id,
      message: data.message,
      timestamp: Date.now()
    }));
    
    // Broadcast to room
    io.to(data.room).emit('message', {
      id: socket.id,
      message: data.message,
      timestamp: Date.now()
    });
  });
  
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
      language: 'typescript'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Backend Development Hub</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Master backend technologies with Rust, Node.js, and scalable architecture patterns
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('rust')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'rust'
              ? 'bg-white text-orange-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Rust
        </button>
        <button
          onClick={() => setActiveTab('nodejs')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'nodejs'
              ? 'bg-white text-green-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Node.js
        </button>
        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'architecture'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Architecture
        </button>
        <button
          onClick={() => setActiveTab('monitoring')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'monitoring'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Monitoring
        </button>
      </div>

      {activeTab === 'rust' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {rustExamples.map((example, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Server className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{example.title}</h3>
                    <p className="text-sm text-gray-600">{example.description}</p>
                  </div>
                </div>
                
                <div className="bg-gray-900 rounded-lg p-4 mb-4">
                  <pre className="text-green-400 text-sm overflow-x-auto">
                    <code>{example.code}</code>
                  </pre>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => runCommand('cargo run')}
                    className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Run
                  </button>
                  <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <Code className="w-4 h-4" />
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Terminal className="w-5 h-5 text-gray-600" />
              <h3 className="font-semibold text-gray-900">Terminal</h3>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 mb-4 min-h-[200px]">
              <div className="text-green-400 font-mono text-sm whitespace-pre-wrap">
                {terminalOutput || 'Ready for commands...'}
                {isRunning && <span className="animate-pulse">_</span>}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => runCommand('cargo new my-api')}
                className="bg-gray-700 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 transition-colors"
              >
                cargo new
              </button>
              <button
                onClick={() => runCommand('cargo run')}
                className="bg-gray-700 text-white px-3 py-1 rounded text-sm hover:bg-gray-600 transition-colors"
              >
                cargo run
              </button>
              <button
                onClick={() => setTerminalOutput('')}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
              >
                clear
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'nodejs' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {nodejsExamples.map((example, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{example.title}</h3>
                  <p className="text-sm text-gray-600">{example.description}</p>
                </div>
              </div>
              
              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <pre className="text-green-400 text-sm overflow-x-auto">
                  <code>{example.code}</code>
                </pre>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => runCommand('npm start')}
                  className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Run
                </button>
                <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <Code className="w-4 h-4" />
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'architecture' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Server className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Microservices</h3>
              <p className="text-gray-600 text-sm mb-4">Design scalable microservice architectures</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Service discovery</li>
                <li>• API gateways</li>
                <li>• Load balancing</li>
                <li>• Circuit breakers</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Database Design</h3>
              <p className="text-gray-600 text-sm mb-4">Optimize database performance and scaling</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Schema design</li>
                <li>• Indexing strategies</li>
                <li>• Replication</li>
                <li>• Sharding</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Performance</h3>
              <p className="text-gray-600 text-sm mb-4">High-performance backend optimization</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Caching strategies</li>
                <li>• Connection pooling</li>
                <li>• Async processing</li>
                <li>• Memory management</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">System Architecture Diagram</h3>
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🏗️</div>
              <p className="text-gray-600">Interactive architecture diagrams coming soon!</p>
              <p className="text-sm text-gray-500 mt-2">Design and visualize your system architecture</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'monitoring' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <Monitor className="w-8 h-8 text-blue-600" />
                <span className="text-2xl font-bold text-green-600">99.9%</span>
              </div>
              <h3 className="font-semibold text-gray-900">Uptime</h3>
              <p className="text-sm text-gray-600">Last 30 days</p>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <Zap className="w-8 h-8 text-yellow-600" />
                <span className="text-2xl font-bold text-blue-600">45ms</span>
              </div>
              <h3 className="font-semibold text-gray-900">Response Time</h3>
              <p className="text-sm text-gray-600">Average latency</p>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <Server className="w-8 h-8 text-green-600" />
                <span className="text-2xl font-bold text-purple-600">1.2k</span>
              </div>
              <h3 className="font-semibold text-gray-900">Requests/min</h3>
              <p className="text-sm text-gray-600">Current load</p>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <Settings className="w-8 h-8 text-red-600" />
                <span className="text-2xl font-bold text-orange-600">0</span>
              </div>
              <h3 className="font-semibold text-gray-900">Errors</h3>
              <p className="text-sm text-gray-600">Last hour</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Monitoring Tools</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Prometheus</h4>
                <p className="text-sm text-gray-600">Metrics collection and alerting</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Grafana</h4>
                <p className="text-sm text-gray-600">Visualization and dashboards</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Jaeger</h4>
                <p className="text-sm text-gray-600">Distributed tracing</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};