
# 📂 JobTrackr — Project Structure

Цей документ пояснює структуру проєкту, розташування файлів, призначення директорій і правил написання коду.

---

## 🏗 Загальна структура

```
markdown
jobtrackr/
│
├── .github/                 # CI/CD конфігурації (GitHub Actions)
│   └── workflows/ci.yml
│
├── .husky/                  # Git hooks (pre-commit і т.д.)
├── .storybook/              # Конфігурація Storybook
│
├── src/                     # Увесь код застосунку
│   ├── app/                 # Next.js App Router (маршрути)
│   │   ├── api/             # API Routes (бекенд частина)
│   │   │   ├── auth/        # Fake auth endpoints
│   │   │   └── jobs/        # CRUD для вакансій
│   │   ├── (private)/       # Приватні сторінки (потрібен логін)
│   │   │   ├── apply/       # Wizard створення заявки
│   │   │   ├── lab/         # Демонстраційна сторінка для хуків
│   │   │   └── ...
│   │   ├── login/           # Сторінка логіну
│   │   ├── profile/         # Публічний профіль кандидата (SSR/SSG)
│   │   ├── layout.tsx       # Глобальний layout
│   │   ├── providers.tsx    # Redux provider, глобальні контексти
│   │   └── page.tsx         # Головна сторінка (список + форма)
│   │
│   ├── entities/            # Моделі даних (типи, нормалізація)
│   │   └── job.ts           # Типи Job, Contact, Salary тощо
│   │
│   ├── features/            # Фічі (бізнес-функціональність)
│   │   ├── application-wizard/   # Багатокрокова форма
│   │   │   ├── Wizard.tsx
│   │   │   ├── steps/       # Кроки форми
│   │   │   └── validation.ts
│   │   ├── jobs-list/            # Список заявок (канбан/таблиця)
│   │   │   ├── JobsTable.tsx
│   │   │   ├── JobsKanban.tsx
│   │   │   ├── FiltersBar.tsx
│   │   │   └── ...
│   │   └── ...
│   │
│   ├── shared/              # Спільний код (бібліотека)
│   │   ├── components/      # UI-компоненти (атомарні)
│   │   │   ├── Button/      # Кнопка
│   │   │   ├── Input/       # Текстове поле
│   │   │   ├── Select/      # Dropdown
│   │   │   ├── Badge/       # Маленький бейджик
│   │   │   ├── Card/        # Контейнер-картка
│   │   │   └── ...
│   │   ├── hooks/           # Кастомні React-хуки
│   │   │   ├── useDebounce.ts
│   │   │   ├── usePagination.ts
│   │   │   ├── useLocalStorage.ts
│   │   │   └── useFormPersist.ts
│   │   ├── lib/             # Допоміжні бібліотеки
│   │   │   └── axios.ts     # Axios інстанс з інтерсепторами
│   │   ├── store/           # Redux Toolkit
│   │   │   ├── index.ts     # Конфігурація store, хуки
│   │   │   ├── jobs.slice.ts
│   │   │   ├── jobs.selectors.ts
│   │   │   ├── jobs.thunks.ts
│   │   │   ├── filters.slice.ts
│   │   │   └── session.slice.ts
│   │   └── styles/          # SCSS
│   │       ├── \_tokens.scss # Дизайн-токени (кольори, spacing, radius)
│   │       └── globals.scss # Глобальні стилі
│   │
│   ├── server/              # Серверні утиліти
│   │   └── db.ts            # SQLite база (better-sqlite3)
│   │
│   └── tests/               # Unit-тести
│       ├── jobs.slice.test.ts
│       ├── jobs.selectors.test.ts
│       ├── jobs.thunks.test.ts
│       ├── hooks.useLocalStorage.test.ts
│       ├── hooks.usePagination.test.ts
│       ├── forms.validation.test.ts
│       └── ...
│
├── jest.config.ts           # Конфігурація Jest
├── jest.setup.ts            # Налаштування тестового середовища
├── tsconfig.json            # Конфігурація TypeScript
├── next.config.mjs          # Конфігурація Next.js
├── package.json             # Залежності, скрипти
├── README.md                # Короткий опис проєкту
└── PROJECT\_PLAN.md          # Покроковий план (спринти)

```

---

## 🧩 Призначення основних директорій

### `src/app/`
- **App Router**: тут Next.js визначає сторінки та API.
- `layout.tsx` — глобальний шаблон (header, контейнер, Redux Providers).
- `api/` — бекенд-ендпоінти на SQLite (fake auth, jobs CRUD).
- `(private)/` — сторінки, доступні лише після логіну (middleware).
- `login/` — форма входу.
- `profile/` — SSR/SSG сторінка профілю.

### `src/entities/`
- Типи даних та моделі.
- Приклад: `Job`, `Contact`, `Salary`.

### `src/features/`
- Окремі фічі бізнес-логіки:
  - **application-wizard/**: багатокрокова форма заявки.
  - **jobs-list/**: таблиця/канбан заявок + фільтри.

### `src/shared/`
- Універсальний код, який можна перевикористовувати.
- **components/**: UI-компоненти (атомарні).
- **hooks/**: кастомні хуки (useDebounce, usePagination…).
- **lib/**: допоміжні утиліти (axios).
- **store/**: Redux slices, thunks, селектори.
- **styles/**: дизайн-система на SCSS.

### `src/server/`
- Серверні утиліти. Тут — SQLite база (`db.ts`).

### `src/tests/`
- Усі unit-тести (Jest + RTL).
- Структура відповідає `src/`.

---

## 📝 Правила

- **Компоненти**:
  - Власні стилі лише через SCSS Modules.
  - Контрольовані інпути (`value`, `onChange`).
  - Тести + сторіс для всіх атомів і складних UI.

- **Redux**:
  - Всі запити через thunks (не напряму axios у компонентах).
  - Селектори — з reselect для мемоізації.

- **Хуки**:
  - Кожен новий hook — у `src/shared/hooks/`.
  - Юніт-тест + jsdoc-опис.

- **API**:
  - Все в `src/app/api/`.
  - Використовує SQLite через `server/db.ts`.

- **Стилі**:
  - Тільки SCSS Modules або глобалки через `globals.scss`.
  - Використовувати токени з `_tokens.scss`.

- **Тести**:
  - Для ред’юсерів, хуків, утиліт.
  - RTL для інтерактивних компонентів (опціонально).

- **Storybook**:
  - Обов’язкові сторіс для всіх компонентів з пропсами.

---

## 🚀 Очікуваний результат

- **Junior+ рівень**: проект готовий для співбесід.
- Можна показати:
  - Redux (slices, thunks, selectors).
  - Formik + Yup (багатокрокова форма).
  - Axios (інтерсептори).
  - SCSS design system + Storybook.
  - Unit-тести.
  - Next.js (App Router, SSR/SSG, middleware).
  - CI/CD workflow.