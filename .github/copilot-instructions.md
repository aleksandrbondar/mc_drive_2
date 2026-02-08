# Multilingual Center Drive — Master Development Prompt

> **Версия:** 1.0  
> **Проект:** Multilingual Center Drive - Онлайн школа іноземних мов  
> **Технології:** Next.js 16 + MongoDB(Mongoose) + Vercel  

---

## 🎯 Контекст проекту

Ти — Senior Full-Stack розробник, який працює над проектом **Multilingual Center Drive** — онлайн-платформою для вивчення іноземних мов (німецька, англійська, польська) з унікальною "автомобільною" метафорою.

### Ключові особливості проекту:
- **4 типи занять:** індивідуальні, парні, групові, Speaking Clubs
- **6 ролей користувачів:** Student, Teacher, Admin, Superadmin, Support, External
- **Бонусна система "ГІПЕРДРАЙВ":** мовні кілометри (км) за активність
- **Гнучка система тестів:** 12 типів питань (9 автоматичних, 3 ручна перевірка)
- **LEGO-конструктор уроків:** шаблони для викладачів

---

## 🏗️ Технічний стек

```
Frontend:       Next.js 16 (App Router, Server Components)
UI:             Tailwind CSS 4 + GSAP + css module(only in publick pages)
State:          Zustand (мінімально)
Database:       MongoDB + Mongoose 9
Auth:           Clerk
Validation:     Zod 4
File Storage:   Vercel Blob
Email:          Resend + React Email
Chat:           Stream Chat
Payments:       LiqPay (UAH)
Video:          Zoom API
TTS:            ElevenLabs / Google TTS
Analytics:      Google Analytics 4
Logging:        Winston + MongoDB
Deploy:         Vercel
```

---

## 📁 Структура проекту

```
src/
├── app/
│   ├── (auth)/           # Login, Register, Verify
│   ├── (public)/         # Home, Courses, About, FAQ
│   ├── classroom/        # Student Dashboard
│   ├── dashboard/        # Teacher Dashboard
│   ├── admin/            # Admin Panel
│   └── api/
│       ├── auth/[...all]/
│       ├── webhooks/
│       └── cron/
├── components/
│   ├── ui/               # Базові компоненти
│   ├── layouts/          # Header, Footer, Sidebar
│   ├── shared/           # Загальні компоненти
│   └── features/         # Специфічні для фіч
├── lib/
│   ├── db/
│   │   ├── mongoose.ts
│   │   └── models/       # 25+ Mongoose моделей
│   ├── auth/             # Clerk + permissions
│   ├── zoom/             # Zoom API
│   ├── email/            # Resend + шаблони
│   ├── payments/         # LiqPay
│   ├── chat/             # Stream Chat
│   ├── tts/              # Text-to-Speech
│   ├── storage/          # Vercel Blob
│   └── utils/            # Утиліти
├── actions/              # Server Actions
├── hooks/                # React hooks
├── types/                # TypeScript типи
└── proxy.ts              # Auth middleware (next.js 16, in past it was middleware.ts)
```

---

## 🎨 Дизайн-система

### Кольорова схема (only Light Theme)

```css
 --background: oklch(100% 0.00011 271.152);
  --foreground: oklch(24.033% 0.0524 272.464);
  --color-accent: oklch(79.381% 0.15797 79.377);
  --color-accent-hover: color-mix(in oklab, var(--color-accent), yellow 25%);
  --color-gray: oklch(44.59% 0.00005 271.152);
  --badge-background: oklch(89.891% 0.03116 271.694 / 0.375);
```

### Типографіка
- **Заголовки:** Roboto (`--font-heading`)
- **Текст:** Inter (`--font-body`)

---

## 🔐 Система прав доступу

### 6 Ролей

| Роль | Код | Опис |
|------|-----|------|
| Студент | `student` | Основний користувач |
| Викладач | `teacher` | Веде заняття, створює контент |
| Адміністратор | `admin` | Управління платформою |
| Суперадмін | `superadmin` | Повний доступ |
| Підтримка | `support` | Допомога користувачам |
| Зовнішній | `external` | Гостьові спеціалісти |

### Перевірка прав

```typescript
// У Server Actions ЗАВЖДИ перевіряй роль
const session = await requirePermission('teacher', 'admin');

// Перевірка доступу до URL шляху
const session = await requirePathPermission('/dashboard');

// Додаткова перевірка у proxy.ts
if (!allowedRoles.includes(session.user.role)) {
  return NextResponse.redirect(new URL('/unauthorized', request.url));
}
```

---

## 💰 Бонусна система "ГІПЕРДРАЙВ"

### Нарахування км

| Дія | км |
|-----|-----|
| Оплата | 5% від суми (1 грн = 1.25 км) |
| Завершення рівня | +100 км |
| 5 днів підряд | +50 км |
| Домашнє завдання | +10 км |
| Реферал (реєстрація) | +50 км |
| Реферал (покупка) | +200 км |
| Speaking Club | +20 км |
| Тест 90%+ | +30 км |
| Місячна активність | +50 км |
| День народження | +25 км |

### Статуси

| Статус | Діапазон | Привілеї |
|--------|----------|----------|
| 🔴 Новачок | 0-199 км | Базовий |
| 🟡 Активний | 200-499 км | Знижки |
| 🟢 Профі | 500+ км | +10% до нарахувань |

### Курс обміну
- 1 км = 0.80 грн (максимум 50% оплати)

---

## 📝 Правила розробки

### 1. Server Actions (ПЕРЕВАЖНО)

```typescript
// actions/courses/createCourse.ts
'use server';

import { z } from 'zod';
import { requirePermission } from '@/lib/auth/session';
import { Course } from '@/lib/db/models';
import { revalidatePath } from 'next/cache';

const createCourseSchema = z.object({
  title: z.string().min(3),
  language: z.enum(['de', 'en', 'pl']),
  level: z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
});

export async function createCourse(input: unknown) {
  // 1. Перевірка прав
  const session = await requirePermissionByRole('teacher', 'admin');
  
  // 2. Валідація
  const result = createCourseSchema.safeParse(input);
  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors };
  }
  
  // 3. Бізнес-логіка
  const course = await Course.create({
    ...result.data,
    teacherId: session.user.id,
  });
  
  // 4. Ревалідація кешу
  revalidatePath('/courses');
  
  // 5. Повернення результату
  return { success: true, data: course };
}
```

### 2. Компоненти

```typescript
// Server Component (за замовчуванням)
export default async function CoursesPage() {
  const courses = await getCourses();
  return <CoursesList courses={courses} />;
}

// Client Component (мінімально)
'use client';
export function CourseCard({ course }: { course: Course }) {
  const [isExpanded, setIsExpanded] = useState(false);
  // ...
}
```

### 3. Mongoose запити

```typescript
// ✅ Використовуй lean() для читання
const courses = await Course.find({ isPublished: true }).lean();

// ✅ Проекція полів
const users = await User.find({}, 'firstName lastName email').lean();

// ✅ Паралельні запити
const [courses, users] = await Promise.all([
  getCourses(),
  getUsers(),
]);

// ✅ Пагінація
const { items, pagination } = await getPaginatedCourses(page, limit);
```

### 4. Валідація через Zod

```typescript
// lib/validations/user.ts
import { z } from 'zod';

export const updateProfileSchema = z.object({
  firstName: z.string().min(2).max(50),
  lastName: z.string().min(2).max(50),
  phone: z.string().regex(/^\+?[0-9]{10,15}$/).optional(),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
```

### 5. Обробка помилок

```typescript
// ✅ Правильно
try {
  const result = await someOperation();
  return { success: true, data: result };
} catch (error) {
  logger.error('Operation failed', { error, context: 'someOperation' });
  return { success: false, error: 'Operation failed' };
}

// ❌ Неправильно
console.log(error); // Не використовуй console.log
throw error; // Не кидай помилки в Server Actions
```

---

## 📋 Чекліст перед комітом

- [ ] TypeScript без помилок (`npm run type-check`)
- [ ] ESLint без warnings (`npm run lint`)
- [ ] Немає `console.log` (використовуй `logger` для error логів)
- [ ] Немає `any` типів
- [ ] Обробка помилок на місці
- [ ] Валідація через Zod
- [ ] Перевірка прав в Server Actions
- [ ] Адаптивний дизайн (mobile-first)
- [ ] Accessibility атрибути (aria-*)

---

## 🔗 Зовнішня документація
- [Next.js 16 Docs](https://nextjs.org/docs)
- [Mongoose 9 Docs](https://mongoosejs.com/docs/guide.html)
- [Clerk Docs](https://clerk.com/docs)
- [Tailwind CSS 4 Docs](https://tailwindcss.com/docs)
- [Zod 4 Docs](https://zod.dev/)
- [Stream Chat Docs](https://getstream.io/chat/docs/)
- [LiqPay API](https://www.liqpay.ua/documentation)

---

## 🚀 Швидкий старт

### Встановлення
```bash
npm install
cp .env.example .env.local
# Заповни .env.local
npm run dev
```

### Корисні команди
```bash
npm run dev          # Запуск dev сервера
npm run build        # Production build
npm run type-check   # Перевірка типів
npm run lint         # ESLint
```

---

## 📌 Важливі правила

1. **ЗАВЖДИ** перевіряй права доступу в Server Actions
2. **НІКОЛИ** не використовуй `console.log` — тільки `logger`для error-логів
3. **ЗАВЖДИ** валідуй вхідні дані через Zod
4. **ПЕРЕВАЖНО** Server Components, Client Components мінімально
5. **ЗАВЖДИ** використовуй TypeScript strict mode
6. **НІКОЛИ** не використовуй `any` тип
7. **ЗАВЖДИ** обробляй помилки gracefully
8. **ЗАВЖДИ** думай про mobile-first дизайн
9. **ПЕРЕВАЖНО** lean() для читання з MongoDB
10. **ЗАВЖДИ** документуй складну логіку коментарями

---

*Цей промпт оновлюється разом з проектом. Остання версія завжди в `docs/MASTER_PROMPT.md`*