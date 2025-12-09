# Task Management System - Full-stack Challenge

A collaborative task management system built with a microservices architecture using NestJS, React, RabbitMQ, and WebSockets.

## Architecture

```
┌─────────────┐
│   Web App   │ (React + TanStack Router)
│  Port 3000  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ API Gateway │ (NestJS HTTP + Swagger + Rate Limiting)
│  Port 3001  │
└──────┬──────┘
       │
       ├──────────────┬──────────────┬──────────────┐
       ▼              ▼              ▼              ▼
┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
│   Auth   │   │  Tasks   │   │ Notifs   │   │ RabbitMQ │
│ Service  │   │ Service  │   │ Service  │   │  Broker  │
│ Port 3002│   │ Port 3003│   │ Port 3004│   │ 5672/15672│
└────┬─────┘   └────┬─────┘   └────┬─────┘   └──────────┘
     │              │              │
     └──────────────┴──────────────┘
                    │
                    ▼
              ┌──────────┐
              │PostgreSQL│
              │ Port 5432│
              └──────────┘
```

## Tech Stack

### Frontend
- **React 19** with **TanStack Router**
- **Tailwind CSS** for styling
- **Axios** for HTTP requests
- **Socket.io-client** for real-time updates

### Backend
- **NestJS** microservices architecture
- **TypeORM** with **PostgreSQL**
- **RabbitMQ** for inter-service communication
- **Socket.io** for WebSocket connections
- **JWT** authentication with **bcrypt**
- **Swagger/OpenAPI** documentation
- **Throttler** for Rate Limiting

### Infrastructure
- **Docker & Docker Compose**
- **Turborepo** monorepo management
- **pnpm** package manager

## Project Structure

```
my-turborepo/
├── apps/
│   ├── web/                      
│   ├── api-gateway/              
│   ├── auth-service/             
│   ├── tasks-service/            
│   └── notifications-service/    
├── packages/
│   ├── eslint-config/
│   ├── typescript-config/
│   └── ui/
├── docker-compose.yml
└── turbo.json
```

## Setup & Installation

### Prerequisites
- **Node.js** >= 18
- **pnpm** >= 9.0.0
- **Docker** & **Docker Compose**

### 1. Clone and Install Dependencies

```bash
pnpm install
```

### 2. Start with Docker Compose

```bash
docker compose up -d
```

### Services will be available at:
- **Web App**: http://localhost:3000
- **API Gateway**: http://localhost:3001
- **Swagger Docs**: http://localhost:3001/api/docs
- **RabbitMQ Management**: http://localhost:15672 (admin/admin)

## API Endpoints

### Authentication
```
POST   /api/auth/register    
POST   /api/auth/login       
POST   /api/auth/refresh     
```

### Tasks
```
GET    /api/tasks?page=1&size=10    
POST   /api/tasks                   
GET    /api/tasks/:id               
PUT    /api/tasks/:id              
DELETE /api/tasks/:id               
```

### Comments
```
POST   /api/tasks/:id/comments                
GET    /api/tasks/:id/comments?page=1&size=10
```

## WebSocket Events

Connect to `http://localhost:3004` with query param `userId` to receive real-time notifications:

- `task:created` - New task created
- `task:updated` - Task updated
- `task:assigned` - Task assigned to user
- `comment:new` - New comment added

## Database Schema

### User Entity
- `id` (UUID)
- `email` (unique)
- `username` (unique)
- `password` (hashed)
- `createdAt`, `updatedAt`

### Task Entity
- `id` (UUID)
- `title`, `description`, `deadline`
- `priority` (LOW, MEDIUM, HIGH, URGENT)
- `status` (TODO, IN_PROGRESS, REVIEW, DONE)
- `assigneeIds` (array)
- `comments` (relation)
- `createdAt`, `updatedAt`

### Task History (Audit Log)
- `id` (UUID)
- `taskId`
- `action` (CREATED, UPDATED, COMMENT_ADDED)
- `changes` (JSON)
- `userId`
- `createdAt`

### Comment Entity
- `id` (UUID)
- `content`
- `userId`
- `taskId`
- `createdAt`

### Access Swagger Documentation
Visit http://localhost:3001/api/docs for interactive API documentation.

## Known Issues & Improvements

### Current Limitations
1. **WebSocket Authentication**: Basic user mapping via query param, no strict JWT validation on WS connection.
2. **TypeORM synchronize**: Using `synchronize: true` instead of migrations for development speed.
3. **Task Assignment UI**: Backend logic exists, but UI for assigning users is minimal.
4. **Audit Log UI**: Backend stores history, but no UI to view it yet.
5. **Error Handling**: Basic error handling, could be more robust.

### Recommended Improvements
- Implement proper WebSocket authentication with JWT
- Add unit and integration tests

## Time Spent

- **Infrastructure Setup**: ~1 hour
- **Backend Services**: ~4 hours
- **API Gateway**: ~1.5 hours
- **Frontend**: ~2 hours
- **Debugging & Integration**: ~1.5 hours
- **Documentation**: ~30 minutes

**Total**: ~10.5 hours