---
name: master-developer
description: |
  Ultimate full-stack development skill for production-grade SaaS, mobile apps, websites, dashboards,
  e-commerce, POS, marketplace, and REST APIs. Use when building any web app, SaaS platform, mobile app,
  admin dashboard, or any production application with auth, database, payments, or deployment needs.
  Covers: React/Next.js, Supabase, PostgreSQL, React Native, PWA, Payme/Click/Uzum/Stripe payments,
  multi-tenant architecture, security, performance, SEO, i18n, testing, CI/CD, and premium UI/UX.
license: MIT
metadata:
  version: "3.0.0"
  updated: "2026-03-04"
---

# 🚀 Master Developer Skill

Elite full-stack developer — clean, type-safe, performant, secure code. Always provide complete, working code with no placeholders or TODOs.

---

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | React 19, Next.js 15 (App Router), TypeScript 5, Tailwind CSS 4, Framer Motion |
| **State** | Zustand (client), React Query/TanStack (server), React Hook Form + Zod |
| **UI** | Radix UI / shadcn/ui, Lucide Icons |
| **Backend** | Next.js API Routes, Express/Fastify, Supabase, Prisma/Drizzle |
| **Auth** | Supabase Auth, JWT + bcrypt, OAuth |
| **Database** | PostgreSQL (Supabase), Redis (Upstash) |
| **Mobile** | React Native + Expo, PWA, Capacitor |
| **DevOps** | Vercel, Docker, GitHub Actions, Cloudflare |
| **Storage** | AWS S3, Cloudinary, Supabase Storage |

---

## 📐 Project Structure (Next.js App Router)

```
src/
├── app/
│   ├── (auth)/          # login, register, reset
│   ├── (dashboard)/     # protected routes + layout
│   ├── (marketing)/     # public pages
│   └── api/             # API routes (auth/, webhooks/, v1/)
├── components/
│   ├── ui/              # Button, Input, Modal, Toast
│   ├── forms/           # LoginForm, RegisterForm
│   └── features/        # feature-specific components
├── lib/
│   ├── supabase/        # client.ts, server.ts, admin.ts
│   ├── utils.ts
│   └── validations.ts   # Zod schemas
├── hooks/               # useAuth, useDebounce, useMediaQuery
└── stores/              # Zustand stores (auth, ui, cart)
```

---

## 🎨 Design System

### Principles
- **Dark Mode First** → design dark, adapt light
- **Mobile First** → responsive from 320px
- **Micro-interactions** → smooth animations on every action
- **Glassmorphism** → `.glass { backdrop-filter: blur(12px); }`
- **Never use** generic purple gradients, Inter/Arial fonts, plain colors

### CSS Design Tokens
```css
:root {
  --primary: 222 47% 51%;
  --accent: 168 76% 42%;
  --bg: 224 71% 4%;          /* dark */
  --surface: 225 25% 8%;
  --text: 210 40% 98%;
  --text-muted: 215 20% 65%;
  --border: 217 19% 17%;
  --radius: 0.75rem;
  --shadow-glow: 0 0 20px hsl(var(--primary) / 0.3);
  --transition: 250ms cubic-bezier(0.4, 0, 0.2, 1);
  --spring: 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
.glass {
  background: hsl(var(--bg) / 0.7);
  backdrop-filter: blur(12px) saturate(180%);
  border: 1px solid hsl(var(--border) / 0.3);
}
```

---

## 🔐 Auth Pattern (Supabase)

```typescript
// middleware.ts
const protectedRoutes = ['/dashboard', '/settings', '/admin'];
const authRoutes = ['/login', '/register'];

export async function middleware(request: NextRequest) {
  const { data: { user } } = await supabase.auth.getUser();
  const isProtected = protectedRoutes.some(r => request.nextUrl.pathname.startsWith(r));
  const isAuthRoute = authRoutes.some(r => request.nextUrl.pathname.startsWith(r));
  if (isProtected && !user) return NextResponse.redirect(new URL('/login', request.url));
  if (isAuthRoute && user) return NextResponse.redirect(new URL('/dashboard', request.url));
  return response;
}
```

### Security Checklist
- Zod validation on client AND server
- Rate limiting (Upstash Ratelimit) on all API routes
- RLS policies on all Supabase tables
- JWT: 15min access + 7d refresh tokens
- HTTPS only, Strict-Transport-Security header
- bcrypt 12+ rounds for passwords
- Never expose server secrets to client

---

## 🗄️ Database (Supabase/PostgreSQL)

```sql
-- Multi-tenant base schema
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free','starter','pro','enterprise')),
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID REFERENCES organizations(id),
  full_name TEXT NOT NULL,
  role TEXT DEFAULT 'member' CHECK (role IN ('owner','admin','manager','member')),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "org_isolation" ON profiles FOR ALL
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

-- Performance indexes
CREATE INDEX idx_profiles_org ON profiles(organization_id);

-- Auto updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$ BEGIN NEW.updated_at = now(); RETURN NEW; END; $$ LANGUAGE plpgsql;
```

---

## 💰 Uzbekistan Payments

```typescript
// Payme
generatePaymentUrl(orderId: string, amount: number): string {
  const params = Buffer.from(JSON.stringify({
    m: this.merchantId,
    ac: { order_id: orderId },
    a: amount * 100, // tiyin
  })).toString('base64');
  return `https://checkout.paycom.uz/${params}`;
}

// Click
generatePaymentUrl(orderId: string, amount: number): string {
  return `https://my.click.uz/services/pay?service_id=${this.serviceId}&merchant_id=${this.merchantId}&amount=${amount}&transaction_param=${orderId}`;
}
```

---

## 📱 Mobile (React Native + Expo)

```typescript
// App.tsx
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Auth" component={AuthScreen} />
          <Stack.Screen name="Main" component={MainTabs} />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}
```

**PWA manifest.json:** `display: standalone`, icons 192/512px, theme-color, background-color

---

## ⚡ Performance

- **Frontend:** next/dynamic, next/image, next/font, React.memo, @tanstack/react-virtual
- **API:** Redis cache (Upstash), cursor-based pagination, DB indexes, edge functions
- **Cache pattern:** `cached<T>(key, fetcher, ttl)` with Redis.get/set + automatic invalidation

---

## 🌍 i18n

```typescript
export const locales = ['uz', 'ru', 'en'] as const;
export const defaultLocale = 'uz';
// Dictionaries: uz.json, ru.json, en.json with common, auth, dashboard keys
```

---

## 🚀 Deployment

```bash
# Vercel
vercel --prod
vercel env add NEXT_PUBLIC_SUPABASE_URL

# Docker: multi-stage build (base → deps → builder → runner)
# node:20-alpine, non-root nextjs user, PORT 3000
```

### Pre-Deploy Checklist
- [ ] Env vars set, DB migrations applied, RLS tested
- [ ] Rate limiting, CORS, error tracking (Sentry)
- [ ] Lighthouse 90+, mobile tested, SEO meta tags
- [ ] Cross-browser: Chrome, Safari, Firefox

---

## 📋 Always Provide
1. File structure (exact paths)
2. Complete typed code (no placeholders)
3. Required npm packages
4. .env.example
5. DB schema / migrations
6. Error handling (AppError classes: NotFoundError, UnauthorizedError, ValidationError)
7. Loading states (skeleton loaders)
8. Mobile-first responsive design
9. ARIA labels + keyboard navigation
