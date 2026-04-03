# Lab 09 – JWT, MongoDB & React Routing

## Structure

```
Lab 09/
├── Task1_authentication/   ← Tasks 1–4 (Express + MongoDB + JWT)
├── Task5/                  ← Task 5: React DOM Manipulation (done)
├── Task6/                  ← Task 6: Profile Card Generator (done)
└── Task7_routing/          ← Task 7: React Router (Home/Profile/404)
```

---

## Tasks 1–4: Express Backend (Task1_authentication)

### Setup

1. Make sure MongoDB is running locally (`mongod`)
2. Create a `.env` file (already provided) and set:
   ```
   MONGO_URI=mongodb://localhost:27017/fitness_app
   JWT_SECRET=your_super_secret_key_here
   PORT=3000
   ```
3. Install dependencies:
   ```bash
   cd Task1_authentication
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Task 1 – Authentication (JWT)

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| POST   | `/api/auth/register`  | Register a new user   |
| POST   | `/api/auth/login`     | Login and get JWT     |

**Register body:**
```json
{ "username": "fit_user", "email": "fituser@example.com", "password": "password123", "role": "trainee" }
```

**Login body:**
```json
{ "email": "fituser@example.com", "password": "password123" }
```

### Task 2 – Password Reset

| Method | Endpoint                              | Description               |
|--------|---------------------------------------|---------------------------|
| POST   | `/api/auth/forgot-password`           | Generate reset token      |
| POST   | `/api/auth/reset-password/:token`     | Reset password with token |

**Forgot password body:** `{ "email": "fituser@example.com" }`  
**Reset password body:** `{ "newPassword": "newpassword123" }`

### Task 3 – RBAC (Role-Based Access Control)

Add `Authorization: Bearer <JWT_TOKEN>` header to all requests.

| Method | Endpoint                   | Allowed Roles                        |
|--------|----------------------------|--------------------------------------|
| GET    | `/api/admin/system-stats`  | admin only                           |
| GET    | `/api/creator/upload-video`| content creator, admin               |
| GET    | `/api/viewer/stream-video` | all authenticated users              |

**Roles:** `admin`, `content creator`, `viewer`, `coach`, `trainee`

### Task 4 – Library CRUD

| Method | Endpoint               | Description                           |
|--------|------------------------|---------------------------------------|
| POST   | `/api/categories`      | Add a category                        |
| GET    | `/api/categories`      | Get all categories                    |
| DELETE | `/api/categories/:id`  | Delete category (cascades to books)   |
| POST   | `/api/books`           | Add a book (pass `category` ID)       |
| GET    | `/api/books`           | Get all books (category populated)    |
| GET    | `/api/books/:id`       | Get a single book                     |
| PUT    | `/api/books/:id`       | Update a book                         |
| DELETE | `/api/books/:id`       | Delete a book                         |

---

## Task 7 – React Routing

### Setup

```bash
cd Task7_routing
npm install
npm run dev
```

Visit `http://localhost:5173`

**Routes:**
- `/` → Home page
- `/profile` → User Profile page  
- `*` → 404 Not Found page

---

## Environment Variables

| Variable     | Description                        | Used in             |
|--------------|------------------------------------|---------------------|
| `MONGO_URI`  | MongoDB connection string          | Task1_authentication |
| `JWT_SECRET` | Secret key for signing JWT tokens  | Task1_authentication |
| `PORT`       | Server port (default: 3000)        | Task1_authentication |
