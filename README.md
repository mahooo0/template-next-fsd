# Next.js + FSD Template

A production-ready Next.js template implementing Feature-Sliced Design (FSD) architecture with JWT authentication using Server Actions.

## Architecture (Feature-Sliced Design)

```
src/
├── app/                 # Next.js App Router
│   ├── login/
│   ├── register/
│   └── dashboard/
│
├── features/            # User interactions
│   └── auth/            # Authentication forms
│       └── ui/
│
├── entities/            # Business entities
│   └── user/            # User entity & auth actions
│       ├── model/
│       └── api/
│
├── shared/              # Reusable code
│   ├── config/          # Environment config
│   └── lib/             # Utilities (cookies)
│
└── middleware.ts        # Route protection
```

## Features

- Feature-Sliced Design architecture
- Next.js 14+ with App Router
- JWT Authentication with httpOnly cookies
- Server Actions for auth operations
- Middleware for route protection
- Tailwind CSS styling
- TypeScript

## Getting Started

### Prerequisites

- Node.js 20+
- Backend API running (use template-nestjs-clean-arch)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mahooo0/template-next-fsd.git
cd template-next-fsd
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NEXT_PUBLIC_API_URL | Backend API URL | http://localhost:3000 |

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Lint code
```

## Pages

| Path | Component | Auth Required |
|------|-----------|---------------|
| / | HomePage | No |
| /login | LoginPage | No (redirects if authenticated) |
| /register | RegisterPage | No (redirects if authenticated) |
| /dashboard | DashboardPage | Yes |

## Authentication Flow

1. **Login/Register**: Forms call Server Actions that interact with the backend API
2. **Token Storage**: Access and refresh tokens stored in httpOnly cookies
3. **Route Protection**: Middleware checks cookie presence before allowing access
4. **Token Refresh**: Automatic refresh when access token expires
5. **Logout**: Server Action clears cookies and redirects

## Pairing with Backend

This template is designed to work with `template-nestjs-clean-arch`:

1. Start the backend:
```bash
cd template-nestjs-clean-arch
docker-compose up -d postgres
npm run start:dev
```

2. Start the frontend:
```bash
cd template-next-fsd
npm run dev
```

3. Open http://localhost:3000

## License

MIT
