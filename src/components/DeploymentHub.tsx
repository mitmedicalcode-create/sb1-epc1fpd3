import React, { useState } from 'react';
import { Cloud, Container, Settings, Monitor, Rocket, Server, Database, Shield } from 'lucide-react';

export const DeploymentHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'docker' | 'kubernetes' | 'cloud' | 'cicd'>('docker');
  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'deploying' | 'success' | 'error'>('idle');

  const startDeployment = () => {
    setDeploymentStatus('deploying');
    setTimeout(() => {
      setDeploymentStatus('success');
    }, 3000);
  };

  const dockerExamples = [
    {
      title: 'Multi-stage Dockerfile',
      description: 'Optimized Docker build for production',
      code: `# Build stage
FROM rust:1.70 as builder
WORKDIR /app
COPY Cargo.toml Cargo.lock ./
COPY src ./src
RUN cargo build --release

# Runtime stage
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y \\
    ca-certificates \\
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=builder /app/target/release/my-app ./
EXPOSE 8080
CMD ["./my-app"]`,
      language: 'dockerfile'
    },
    {
      title: 'Docker Compose',
      description: 'Multi-service application setup',
      code: `version: '3.8'
services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - DATABASE_URL=postgres://user:pass@db:5432/mydb
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: mydb
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
    volumes:
      - postgres_data:/var/lib/postgresql/data
    
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:`,
      language: 'yaml'
    }
  ];

  const kubernetesExamples = [
    {
      title: 'Deployment Configuration',
      description: 'Kubernetes deployment with scaling',
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
  labels:
    app: my-app
spec:
  replicas: 3
  selector:
    matchLabels:
      app: my-app
  template:
    metadata:
      labels:
        app: my-app
    spec:
      containers:
      - name: my-app
        image: my-app:latest
        ports:
        - containerPort: 8080
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: database-url
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10`,
      language: 'yaml'
    },
    {
      title: 'Service & Ingress',
      description: 'Load balancing and external access',
      code: `apiVersion: v1
kind: Service
metadata:
  name: my-app-service
spec:
  selector:
    app: my-app
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8080
  type: ClusterIP

---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-app-ingress
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  tls:
  - hosts:
    - myapp.example.com
    secretName: my-app-tls
  rules:
  - host: myapp.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: my-app-service
            port:
              number: 80`,
      language: 'yaml'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Deployment & DevOps Hub</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Master containerization, orchestration, and cloud deployment strategies
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg max-w-2xl mx-auto">
        <button
          onClick={() => setActiveTab('docker')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'docker'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Docker
        </button>
        <button
          onClick={() => setActiveTab('kubernetes')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'kubernetes'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Kubernetes
        </button>
        <button
          onClick={() => setActiveTab('cloud')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'cloud'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Cloud
        </button>
        <button
          onClick={() => setActiveTab('cicd')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            activeTab === 'cicd'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          CI/CD
        </button>
      </div>

      {activeTab === 'docker' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {dockerExamples.map((example, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Container className="w-5 h-5 text-blue-600" />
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
                  <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                    Build Image
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    Copy Code
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Docker Commands</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <code className="text-sm text-gray-800">docker build -t myapp .</code>
                <p className="text-xs text-gray-600 mt-1">Build image</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <code className="text-sm text-gray-800">docker run -p 8080:8080 myapp</code>
                <p className="text-xs text-gray-600 mt-1">Run container</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <code className="text-sm text-gray-800">docker-compose up -d</code>
                <p className="text-xs text-gray-600 mt-1">Start services</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <code className="text-sm text-gray-800">docker logs myapp</code>
                <p className="text-xs text-gray-600 mt-1">View logs</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'kubernetes' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {kubernetesExamples.map((example, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Settings className="w-5 h-5 text-purple-600" />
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
                  <button className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors">
                    Apply Config
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                    Validate
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Cluster Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">3</div>
                <div className="text-sm text-gray-600">Nodes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-gray-600">Pods</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">5</div>
                <div className="text-sm text-gray-600">Services</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">2</div>
                <div className="text-sm text-gray-600">Ingresses</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cloud' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Cloud className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AWS</h3>
              <p className="text-gray-600 text-sm mb-4">Deploy to Amazon Web Services</p>
              <ul className="text-sm text-gray-600 space-y-1 mb-4">
                <li>• EC2 instances</li>
                <li>• EKS clusters</li>
                <li>• RDS databases</li>
                <li>• S3 storage</li>
              </ul>
              <button className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors">
                Deploy to AWS
              </button>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Server className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Google Cloud</h3>
              <p className="text-gray-600 text-sm mb-4">Deploy to Google Cloud Platform</p>
              <ul className="text-sm text-gray-600 space-y-1 mb-4">
                <li>• Compute Engine</li>
                <li>• GKE clusters</li>
                <li>• Cloud SQL</li>
                <li>• Cloud Storage</li>
              </ul>
              <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors">
                Deploy to GCP
              </button>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Azure</h3>
              <p className="text-gray-600 text-sm mb-4">Deploy to Microsoft Azure</p>
              <ul className="text-sm text-gray-600 space-y-1 mb-4">
                <li>• Virtual Machines</li>
                <li>• AKS clusters</li>
                <li>• Azure SQL</li>
                <li>• Blob Storage</li>
              </ul>
              <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition-colors">
                Deploy to Azure
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-900">Deployment Status</h3>
              <button
                onClick={startDeployment}
                disabled={deploymentStatus === 'deploying'}
                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:opacity-50 transition-colors"
              >
                <Rocket className="w-4 h-4" />
                {deploymentStatus === 'deploying' ? 'Deploying...' : 'Deploy Now'}
              </button>
            </div>
            
            <div className="space-y-4">
              <div className={`flex items-center gap-3 p-3 rounded-lg ${
                deploymentStatus === 'success' ? 'bg-green-50 text-green-800' :
                deploymentStatus === 'error' ? 'bg-red-50 text-red-800' :
                deploymentStatus === 'deploying' ? 'bg-blue-50 text-blue-800' :
                'bg-gray-50 text-gray-600'
              }`}>
                <div className={`w-3 h-3 rounded-full ${
                  deploymentStatus === 'success' ? 'bg-green-500' :
                  deploymentStatus === 'error' ? 'bg-red-500' :
                  deploymentStatus === 'deploying' ? 'bg-blue-500 animate-pulse' :
                  'bg-gray-400'
                }`} />
                <span className="font-medium">
                  {deploymentStatus === 'success' ? 'Deployment successful!' :
                   deploymentStatus === 'error' ? 'Deployment failed' :
                   deploymentStatus === 'deploying' ? 'Deploying application...' :
                   'Ready to deploy'}
                </span>
              </div>
              
              {deploymentStatus === 'success' && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Your application is now live at:</p>
                  <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                    https://my-app.example.com
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cicd' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">CI/CD Pipeline</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Build</h4>
                  <p className="text-sm text-gray-600">Code compiled successfully</p>
                </div>
                <div className="ml-auto text-sm text-gray-500">2m 34s</div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Test</h4>
                  <p className="text-sm text-gray-600">All tests passed (127/127)</p>
                </div>
                <div className="ml-auto text-sm text-gray-500">1m 12s</div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                  <span className="text-white text-sm">•</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Deploy</h4>
                  <p className="text-sm text-gray-600">Deploying to production...</p>
                </div>
                <div className="ml-auto text-sm text-gray-500">Running</div>
              </div>
              
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg opacity-50">
                <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">•</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Monitor</h4>
                  <p className="text-sm text-gray-600">Health checks and monitoring</p>
                </div>
                <div className="ml-auto text-sm text-gray-500">Pending</div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">GitHub Actions</h3>
              <div className="bg-gray-900 rounded-lg p-4 mb-4">
                <pre className="text-green-400 text-sm overflow-x-auto">
                  <code>{`name: CI/CD Pipeline

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Rust
      uses: actions-rs/toolchain@v1
      with:
        toolchain: stable
        
    - name: Build
      run: cargo build --release
      
    - name: Test
      run: cargo test
      
    - name: Deploy
      if: github.ref == 'refs/heads/main'
      run: |
        docker build -t myapp .
        docker push myapp:latest`}</code>
                </pre>
              </div>
              <button className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors">
                Setup GitHub Actions
              </button>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Pipeline Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Success Rate</span>
                  <span className="font-semibold text-green-600">98.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Average Build Time</span>
                  <span className="font-semibold text-blue-600">3m 42s</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Deployments This Week</span>
                  <span className="font-semibold text-purple-600">23</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Failed Builds</span>
                  <span className="font-semibold text-red-600">2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};