# TaskFlow

TaskFlow is a full-stack task and board management app for teams. Users can register, sign in, view assigned boards, track tasks, and update task progress, while admins can manage boards, users, members, and tasks from protected admin views.

## Live URLs

| Service | URL |
| --- | --- |
| Live frontend URL | Not deployed yet. Local development URL: `http://localhost:3000` |
| Live backend base URL | Not deployed yet. Local development URL: `http://localhost:5000/api` |

## Local Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/RohanSuryavanshi128/taskflow.git
   cd taskflow
   ```

2. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Configure the backend environment:

   ```bash
   cp .env.example .env
   ```

   Update `MONGO_URI`, `JWT_SECRET`, and `CORS_ORIGIN` for your machine.

4. Start the backend development server:

   ```bash
   npm run dev
   ```

   The API runs at `http://localhost:5000/api` by default.

5. In a second terminal, install frontend dependencies:

   ```bash
   cd ../frontend
   npm install
   ```

6. Configure the frontend environment:

   ```bash
   cp .env.example .env
   ```

   Make sure `REACT_APP_API_URL` points to the backend API base URL.

7. Start the frontend development server:

   ```bash
   npm start
   ```

   The React app runs at `http://localhost:3000` by default.

## Environment Variables

### Frontend `.env.example`

```env
REACT_APP_API_URL=http://localhost:5000/api
```

| Variable | Description |
| --- | --- |
| `REACT_APP_API_URL` | Base URL used by the React app for all backend API requests. |

### Backend `.env.example`

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=replace-with-a-long-random-secret
CORS_ORIGIN=http://localhost:3000
```

| Variable | Description |
| --- | --- |
| `PORT` | Port where the Express server listens. |
| `MONGO_URI` | MongoDB connection string for the TaskFlow database. |
| `JWT_SECRET` | Secret key used to sign and verify JWT authentication tokens. |
| `CORS_ORIGIN` | Frontend origin allowed to call the backend API. |

## API Endpoints

All protected routes require an `Authorization: Bearer <token>` header.

| Method | Route | Description | Access level |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user and return a JWT. | Public |
| `POST` | `/api/auth/login` | Authenticate a user and return a JWT. | Public |
| `GET` | `/api/auth/me` | Get the currently authenticated user. | Authenticated user |
| `GET` | `/api/users` | List all users. | Admin only |
| `GET` | `/api/users/:id` | Get a single user by ID. | Admin only |
| `DELETE` | `/api/users/:id` | Delete a user by ID. | Admin only |
| `POST` | `/api/boards` | Create a new board. | Admin only |
| `GET` | `/api/boards` | List boards; admins see all boards, users see member boards. | Authenticated user |
| `GET` | `/api/boards/:id` | Get board details. | Admin or board member |
| `PUT` | `/api/boards/:id` | Update board title, description, and members. | Admin only |
| `DELETE` | `/api/boards/:id` | Delete a board and its tasks. | Admin only |
| `POST` | `/api/boards/:id/members` | Add a member to a board. | Admin only |
| `DELETE` | `/api/boards/:id/members/:userId` | Remove a member from a board. | Admin only |
| `POST` | `/api/boards/:boardId/tasks` | Create a task on a board. | Admin or board member |
| `GET` | `/api/boards/:boardId/tasks` | List board tasks with optional `status`, `priority`, and `assignedTo` filters. | Admin or board member |
| `GET` | `/api/tasks/:id` | Get a single task. | Admin or board member |
| `PUT` | `/api/tasks/:id` | Update a task; regular users can update only their assigned task status/comment. | Admin or assigned board member |
| `DELETE` | `/api/tasks/:id` | Delete a task. | Admin only |
| `GET` | `/api/admin/tasks` | List all tasks with optional filters. | Admin only |

## Screenshots

### Landing Page

![TaskFlow landing page](docs/screenshots/landing-page.png)

### Login Page

![TaskFlow login page](docs/screenshots/login-page.png)
