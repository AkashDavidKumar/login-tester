# 🔐 Authentication QA Tester

An advanced, developer-first Authentication QA & API Testing Dashboard built with **React**, **Vite**, **TailwindCSS**, **Framer Motion**, and **Axios**. 

This application is **NOT a production login page**. It is a dedicated, open-source-grade **Authentication QA Test Dashboard** for frontend developers, backend developers, and QA engineers to quickly verify, test, and debug backend authentication APIs.

---

## 🌟 Overview

When building authentication systems, backend teams need a reliable, transparent way to test login flows, error states, token persistence, and edge-case status codes without setting up full production client apps.

**Authentication QA Tester** provides a complete test suite with:
- Live Postman-style network logs
- cURL command auto-generation
- Client-side JWT claim inspection
- Funny 2-second celebration & failure animations
- In-depth error classification (400, 401, 403, 404, 409, 422, 429, 500, 503, Offline, Timeout)
- Configurable backend URLs and request timeouts without rebuilding the application

---

## ✨ Features

- 🔑 **Login Flow**: Verify `POST /api/auth/login` with email, password, Remember Me, show/hide password toggle, and a **Fill Test User** quick-fill button.
- 📝 **Registration Flow**: Test `POST /api/auth/register` with Name, Email, Password, and Confirm Password (compatible with backend Admin schema defaults).
- 📩 **Forgot Password Flow**: Verify `POST /api/auth/forgot-password` with email validation.
- 🔄 **Reset Password Flow**: Test `POST /api/auth/reset-password` with token parameter support and new password confirmation.
- 🎭 **Funny 2-Second Result Animations**:
  - **Success**: Celebration animations (Happy Dancing Potato 🥔, Rocket Launch 🚀, Sunglasses Emoji 😎, Dancing Frog 🐸).
  - **Failure**: Funny error animations (Crying Potato 😭, Penguin Slip 🐧, Monkey Cover Face 🙈, System Crash 😵).
  - **Instant Skip**: Toggle "Skip Funny Animations" in Dev Settings for instant response testing.
- 🟢 **Backend Health Monitor**: Live header status badge (`🟢 Backend Online` / `🔴 Backend Offline`) auto-pinging the server every 15 seconds.
- 📜 **Request History Drawer**: Live Postman-like network logger tracking Method, Endpoint, Status, Latency, Headers, Payload, Response Body, and cURL commands. Export logs as **JSON** or **TXT**.
- 🔍 **JWT Inspector**: Local client-side base64 JWT decoder displaying User ID, Email, Role, Issued At (`iat`), Expiration (`exp`), and JSON header/payload claims.
- ⚙️ **Developer Settings Modal**:
  - Live Editable Backend Base URL (persisted in `localStorage`).
  - Configurable Axios Timeout (1000ms, 3000ms, 5000ms, 10000ms).
  - Animation Toggle.
- 🛠️ **Developer API Tester Suite**: 11-endpoint interactive test suite on the dashboard to test Ping, Login, Register, Forgot Password, Reset Password, Current User, Refresh Token, Logout, Protected Route, Expired Token, and Invalid JWT.
- 🎨 **Glassmorphism UI**: Modern dark theme with glowing neon accents, responsive cards, and dark/light mode toggle.
- 📋 **Copy Tools & Retry**: Copy Response, Copy JSON, Copy Error, Copy cURL, and in-place **Retry Request** without reloading the page.

---

## 🛠️ Tech Stack

- **Framework**: [React 19 / 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [TailwindCSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **HTTP Client**: [Axios](https://axios-http.com/) (with custom request/response logging interceptors)
- **Routing**: [React Router DOM](https://reactrouter.com/)
- **Form Management**: [React Hook Form](https://react-hook-form.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toasts**: [React Hot Toast](https://react-hot-toast.com/)

---

## 📁 Folder Structure

```
src/
├── api/
│   └── auth.js             # Axios instance, dynamic base URL, interceptors & logger
├── components/
│   ├── AnimatedButton.jsx  # Framer motion interactive button with loading state
│   ├── ApiTesterPanel.jsx  # 11-endpoint interactive developer API test suite
│   ├── AuthLayout.jsx      # Glassmorphic page wrapper with ambient neon lighting
│   ├── DevSettingsModal.jsx# Modal for URL override, timeout & animation toggles
│   ├── ErrorCard.jsx       # Status code error breakdown (cause, fix, copy, retry)
│   ├── FunnyResultAnimation.jsx # 2-second funny celebration & failure animations
│   ├── Header.jsx          # Header with health status badge, theme & history triggers
│   ├── JsonViewer.jsx      # Syntax-highlighted collapsible JSON viewer
│   ├── JwtInspector.jsx    # Client-side base64 JWT decoder & claim inspector
│   ├── LoadingOverlay.jsx  # Blur loading overlay preventing duplicate requests
│   ├── PasswordInput.jsx   # Input field with show/hide password toggle
│   ├── RequestHistoryDrawer.jsx # Postman-like live request history drawer
│   └── SuccessAnimation.jsx     # Confetti celebration completion graphic
├── config/
│   └── env.js              # Environment variables & runtime settings helpers
├── context/
│   ├── AuthContext.jsx     # User authentication state & token management
│   └── DevContext.jsx      # Live request logs, theme mode, & health checker
├── hooks/
│   ├── useAuth.js          # Auth state custom hook
│   └── useDev.js           # Developer settings & history custom hook
├── pages/
│   ├── Dashboard.jsx       # Auth confirmation page with JWT inspector & tester
│   ├── ForgotPassword.jsx  # Password reset request flow
│   ├── Login.jsx           # Login page with quick-fill test credentials
│   ├── Register.jsx        # Registration form (schema compliant)
│   └── ResetPassword.jsx   # Reset password token verification page
├── routes/
│   └── ProtectedRoute.jsx  # Route guard protecting /dashboard
├── services/
│   └── authService.js      # Endpoint service methods (login, register, etc.)
├── utils/
│   ├── curlGenerator.js   # Generates curl commands from Axios request options
│   ├── exportLogs.js      # Downloads request logs as JSON or TXT
│   ├── jwtDecoder.js      # Safe base64 JSON payload decoder for JWTs
│   ├── storage.js          # Token storage (localStorage/sessionStorage)
│   └── validators.js       # Client-side input validation rules
├── App.jsx                 # Main application routes & global providers
├── index.css               # Tailwind directives & glassmorphism CSS utilities
└── main.jsx                # React root entry point
```

---

## ⚡ Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/AkashDavidKumar/login-tester.git
   cd login-tester
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or copy `.env.example`):
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## ⚙️ Environment Variables

The application relies on a single primary environment variable for backend connectivity:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

> 💡 **Developer Tip**: You can also override the Backend Base URL at runtime directly from the UI by opening **Developer Settings** (Gear icon in the header). The setting is saved to `localStorage` and immediately updates Axios requests without requiring a rebuild!

---

## 🧪 How to Test

### 1. Login Test
1. Navigate to `/login`.
2. Click **Fill Test User** (populates `admin@example.com` / `password123`) or enter custom credentials.
3. Click **Authenticate & Login**.
4. Observe the loading overlay preventing duplicate submissions.
5. Watch the 2-second funny celebration animation (e.g. Happy Dancing Potato 🥔 or Rocket Launch 🚀).
6. Verify redirect to `/dashboard` and inspect your JWT token in the **JWT Inspector**.

### 2. Invalid Login (Error Flow)
1. Enter an incorrect password or unregistered email.
2. Click **Authenticate & Login**.
3. Watch the 2-second funny failure animation (e.g. Crying Potato 😭 or Penguin Slip 🐧).
4. After 2 seconds, inspect the detailed **ErrorCard** showing the exact HTTP status (401 Unauthorized), backend message, possible cause, suggested fix, and **Retry Request** button.

### 3. Register Test
1. Navigate to `/register`.
2. Enter Name, Email, Password (min 6 chars per schema), and Confirm Password.
3. Submit and observe backend registration response.

### 4. Forgot & Reset Password
1. Navigate to `/forgot-password`, enter your email, and click **Send Reset Token Request**.
2. Copy the token issued by your backend and navigate to `/reset-password?token=YOUR_TOKEN`.
3. Submit your new password and verify success.

---

## 📡 Expected Backend API Endpoints

The frontend connects to standard authentication endpoints:

| Method | Endpoint | Description | Expected Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Server Health Ping | None |
| `POST` | `/auth/login` | User Login | `{ "email": "...", "password": "..." }` |
| `POST` | `/auth/register` | User Registration | `{ "name": "...", "email": "...", "password": "..." }` |
| `POST` | `/auth/forgot-password` | Request Reset Token | `{ "email": "..." }` |
| `POST` | `/auth/reset-password` | Set New Password | `{ "token": "...", "newPassword": "..." }` |
| `POST` | `/auth/refresh-token` | Refresh Access Token | Authorization Bearer Header |
| `POST` | `/auth/logout` | Revoke Session | Authorization Bearer Header |
| `GET` | `/auth/me` | Current Logged User | Authorization Bearer Header |
| `GET` | `/auth/protected-test` | Protected Route Test | Authorization Bearer Header |

---

## 🗄️ Backend Model Compatibility

This frontend is designed for MongoDB / Mongoose authentication backends utilizing an **Admin** schema structure:

```javascript
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const adminSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        minlength: 6
    },
    role: {
        type: String,
        enum: ["superadmin", "editor"],
        default: "editor"
    },
    lastLogin: Date
}, {
    timestamps: true
});
```

---

## 💡 Developer Notes

- **API Request History**: Click the **History** button in the header to view a live Postman-style log of all requests, responses, latencies, and cURL commands. Click **JSON** or **TXT** to export logs.
- **Console Network Logs**: Open browser DevTools (F12) -> Console to view colored, grouped request and response logs with timestamps and latencies.
- **JWT Inspector**: On the `/dashboard` page, use the **JWT Inspector** to view decoded claims (`id`, `email`, `role`, `iat`, `exp`) client-side.
- **Skip Animations**: Open **Developer Settings** (Gear icon) and check **Skip Funny 2-Second Animations** for instant QA testing.

---

## 🗺️ Roadmap & Future Improvements

- [ ] Refresh Token Rotation Interceptor
- [ ] OAuth 2.0 / Social Login Testing (Google, GitHub)
- [ ] Email Verification Code Tester
- [ ] Multi-Factor Authentication (MFA / TOTP) Tester
- [ ] Postman Collection & OpenAPI Schema Importer
- [ ] Docker & Docker Compose Setup
- [ ] Vitest Unit Tests & Playwright End-to-End Tests

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

Developed by **Akash David Kumar**  
GitHub: [https://github.com/AkashDavidKumar](https://github.com/AkashDavidKumar)  
Repository: [https://github.com/AkashDavidKumar/login-tester](https://github.com/AkashDavidKumar/login-tester.git)
