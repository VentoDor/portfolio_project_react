# Спринт 1 (Тиждень 1) — Базис, дизайн-система, стандарти

## Цілі

* Запустити проєкт без помилок.
* Створити мінімальну бібліотеку UI-компонентів у Storybook.
* Налаштувати Redux-слайс під роботу зі списком заявок і покрити unit-тестами.

## Задачі та де робити

### 1) Старт і гілки

* **Створи** репозиторій, запуш боїлер, створи гілку: `feature/s1-setup`.
* **Увімкни** захист `main` (PR only).

### 2) UI Атоми + Storybook

* **Додай компоненти**:

  * `src/shared/components/Input/Input.tsx` + `Input.module.scss`
  * `src/shared/components/Select/Select.tsx` + `Select.module.scss`
  * `src/shared/components/Badge/Badge.tsx` + `Badge.module.scss`
  * `src/shared/components/Card/Card.tsx` + `Card.module.scss`
* **Сторіс**:

  * `Input.stories.tsx`, `Select.stories.tsx`, `Badge.stories.tsx`, `Card.stories.tsx`
* **Вимоги до компонентів**:

  * Працюють як **контрольовані**, приймають `value`, `onChange`.
  * Підтримують `aria-*` атрибути, мають пропси `id`, `name`.
  * SCSS Modules, **без** інлайнових стилів.
* **Токени/глобалки**: якщо треба, розшир `src/shared/styles/_tokens.scss` (наприклад, шрифт, відступи).

### 3) Redux jobs.slice розширення + тести

* Розшир `src/shared/store/jobs.slice.ts`:

  * Додай екшени:

    * `updateJob(state, action: PayloadAction<Partial<Job> & { id: string }>)`
    * `setStatus(state, action: PayloadAction<{ id: string; status: Job['status'] }>)`
    * `clearAll(state)`
* **Тести**:

  * `src/tests/jobs.slice.test.ts`: додай кейси на `updateJob`, `setStatus`, `clearAll`.

### 4) Головна сторінка уточнення

* У `src/app/page.tsx`:

  * Замінити інпути на **твій `Input`** та кнопку з бібліотеки (`Button` уже є).
  * Додати `Select` для статусу при створенні (applied/interview/offer/rejected).

## Очікуваний результат

* `pnpm dev`, `pnpm storybook`, `pnpm test` — зелені.
* У Storybook є сторіс для **Button, Input, Select, Badge, Card** (мінімум по 1 Primary story).
* На головній сторінці форма створення заявки використовує твої Input/Select.
* Тести на `jobs.slice`: покриті всі CRUD-екшени.

## PR чекліст

* Гілка: `feature/s1-setup` → PR у `develop`.
* Опис: скріни Storybook і головної сторінки.
* Пройти `lint`, `test`, `build`.

---

# Спринт 2 (Тиждень 2) — React хуки + кастомні хуки

## Цілі

* Показати вміння з базовими та кастомними хуками.
* Додати пошук по списку з debounce.

## Задачі та де робити

### 1) Пісочниця хуків

* Створи директорію: `src/app/(private)/lab/`
* Додай сторінку-димку: `src/app/(private)/lab/page.tsx`

  * Демонструє: `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, `useReducer`, `useLayoutEffect`, `useImperativeHandle` (через `forwardRef` у маленькому `FancyInput` у `lab`).
  * Це може бути набір невеликих блоків із короткими прикладами.

### 2) Кастомні хуки (прод)

* Додай:

  * `src/shared/hooks/usePagination.ts`

    ```ts
    export type Pagination = { page: number; pageSize: number; total: number; setPage: (p:number)=>void; setPageSize:(s:number)=>void; };
    ```
  * `src/shared/hooks/useLocalStorage.ts`

    ```ts
    export function useLocalStorage<T>(key:string, initial:T): [T,(v:T)=>void];
    ```
  * **Використай** уже наявний `useDebounce` для пошуку.

### 3) Пошук на головній

* У `src/app/page.tsx`:

  * Додай поле пошуку `Input` над списком.
  * Стан `query`, пропусти через `useDebounce(query, 300)`.
  * Фільтруй `jobs` по `title`/`company` прямо у компоненті (тимчасово).

### 4) Юніт-тести хуків

* Створи: `src/tests/hooks.useLocalStorage.test.ts`, `src/tests/hooks.usePagination.test.ts`

  * Тести на ініціалізацію, зміну станів, крайні значення (page < 1, > max).

## Очікуваний результат

* Сторінка `lab` із прикладами працює (ручна перевірка).
* Пошук на головній працює з дебаунсом.
* Тести на 2 кастомні хуки — зелені.

## PR чекліст

* Гілка: `feature/s2-hooks`
* Додай GIF демонстрації `lab`.

---

# Спринт 3 (Тиждень 3) — Redux Toolkit: entity adapter, селектори, thunk

## Цілі

* Нормалізувати `jobs`, зробити селектори й асинхронні thunks до API.

## Задачі та де робити

### 1) Модель і adapter

* Онови тип:

  * `Job` → додай поля: `createdAt: string`, `tags: string[]`, `contact?: { name: string; email?: string }`, `salary?: { min?: number; max?: number; currency: 'USD'|'EUR' }`
* Переведи slice на `createEntityAdapter`:

  * Файл: `src/shared/store/jobs.slice.ts`
  * Експортуй селектори adapter-а: `selectById`, `selectAll`, `selectIds`.

### 2) Reselect-селектори

* Новий файл: `src/shared/store/jobs.selectors.ts`

  * `selectJobsByStatus(status)`
  * `selectJobsByQuery(query)`
  * `selectJobsSorted(sortBy: 'createdAt'|'title', order:'asc'|'desc')`
  * Комбінований: `selectVisibleJobs({status, query, sort})`

### 3) Thunks (axios)

* Новий файл: `src/shared/store/jobs.thunks.ts`

  * `fetchJobs()`, `createJob(payload)`, `updateJob(payload)`, `deleteJob(id)`
  * Інтегруй у slice `extraReducers` (status: `'idle'|'loading'|'succeeded'|'failed'`, `error:string|null`).

### 4) Використання в UI

* У `src/app/page.tsx`:

  * При mount — `dispatch(fetchJobs())`.
  * Submit форми → `dispatch(createJob(values))` замість прямого axios.
  * Список — використовуй **комбінований селектор** для фільтру/сорту.

### 5) Юніт-тести

* `src/tests/jobs.selectors.test.ts`
* `src/tests/jobs.thunks.test.ts` (замоки axios, перевірка ланцюга `pending/fulfilled/rejected`).

## Очікуваний результат

* Дані тягнуться з `/api/jobs`, створення заявок іде через thunk.
* Селектори не перераховуються без зміни залежностей (перевір через 2 послідовні виклики).
* Тести на селектори й thunks зелені.

## PR чекліст

* Гілка: `feature/s3-redux-advanced`
* Опис: діаграма потоку (load → select → render).

---

# Спринт 4 (Тиждень 4) — Formik + Yup: Wizard, автосейв

## Цілі

* Реалізувати багатокрокову форму заявки з валідацією та автосейвом.

## Задачі та де робити

### 1) Компоненти форми

* Директорія: `src/features/application-wizard/`

  * `Wizard.tsx` (вміщує кроки, прогрес, кнопки Next/Back/Submit)
  * Кроки:

    * `steps/BasicStep.tsx` (title, company, status)
    * `steps/DetailsStep.tsx` (location, work type)
    * `steps/CompensationStep.tsx` (salary min/max, currency)
    * `steps/NotesStep.tsx` (free text, tags)
  * Валідації: `validation.ts` (Yup-схеми на кожен крок)
  * Хук: `useFormPersist.ts` — поверх `useLocalStorage` з дебаунсом.

### 2) Інтеграція у роут

* Сторінка: `src/app/(private)/apply/page.tsx`

  * Вміщує `<Wizard />`.
  * On submit → `dispatch(createJob(...))`, очищає чернетку.

### 3) Доступність і UX

* Для помилок — `aria-describedby`, підсвітка полів.
* Кнопка Next disabled, якщо крок не валідний.

### 4) Юніт-тести

* `src/tests/forms.validation.test.ts` — крайні кейси (мін/макс, обов’язкові).
* `src/tests/useFormPersist.test.ts` — запис/відновлення/очищення.

## Очікуваний результат

* Кроки проходяться, валідації спрацьовують, сабміт створює job.
* Чернетка відновлюється при поверненні, зникає після успіху.

## PR чекліст

* Гілка: `feature/s4-formik-wizard`
* Додай GIF з проходженням кроків.

---

# Спринт 5 (Тиждень 5) — Fake auth, guard’и, інтерсептори

## Цілі

* Обмежити приватні маршрути авторизацією.
* Уніфікувати поведінку 401.

## Задачі та де робити

### 1) Логаут і middleware

* Додай `src/app/api/auth/logout/route.ts` — видаляє cookie `token`.
* Створи `src/middleware.ts`:

  * Пропускає `/login`, `/`, `/profile`, static.
  * Для `/app/(private)/**` — перевіряє cookie `token`; без неї редиректить на `/login`.

### 2) Сторінка логіну UX

* `src/app/login/page.tsx`: після успішного логіну → `router.push('/apply')` або `/` (приватна зона).

### 3) Axios інтерсептор

* `src/shared/lib/axios.ts`:

  * На `401` → `window.location.href = '/login?from='+encodeURIComponent(location.pathname)`.

### 4) Сесійний slice

* Додай `src/shared/store/session.slice.ts` (опціонально, флаг `isAuthenticated` на клієнті).
* Юніт-тести: `src/tests/session.slice.test.ts`

## Очікуваний результат

* Приватні маршрути закриті від гостей.
* 401 автоматично веде на логін.

## PR чекліст

* Гілка: `feature/s5-auth-guards`
* В PR — опис захищених шляхів.

---

# Спринт 6 (Тиждень 6) — Канбан/Таблиця, продуктивність

## Цілі

* Реалізувати ефективний список заявок: фільтри, сортування, пагінація, без зайвих ререндерів.

## Задачі та де робити

### 1) Представлення

* Створи фічу: `src/features/jobs-list/`

  * `JobsTable.tsx` **або** `JobsKanban.tsx`
  * Пропси: бере дані через селектори (`selectVisibleJobs`)
  * Елементи рядків/карток — **`React.memo`**
* Виведи компонент на `src/app/page.tsx` (правий стовпець у гріді) замість ручного списку.

### 2) Контроли фільтра/сорту

* Компонент `FiltersBar.tsx` у тій же фічі:

  * `Input` для пошуку, `Select` для статусу, `Select` для сорту.
  * Локальний стан → диспатч у slice фільтрів (створи `filters.slice.ts` у `src/shared/store/`).

### 3) Продуктивність

* Селектори з reselect повертають **стабільні посилання** (мемо).
* Для 200+ елементів скролл плавний. (Опціонально — віртуалізація пізніше.)

### 4) Юніт-тести

* `src/tests/jobs.filters.selectors.test.ts` — на комбіновані селектори.
* `src/tests/jobs.table.memo.test.tsx` — перевірка, що рядок не ререндериться, якщо пропси не змінилися (через лічильник renderCount у компоненті).

## Очікуваний результат

* Керований список із фільтрами/сортом/пагінацією, швидкий рендер.
* Мінімум зайвих ререндерів (зафіксуй у PR, як перевіряв).

## PR чекліст

* Гілка: `feature/s6-list-perf`
* Скрінкаст із великим списком.

---

# Спринт 7 (Тиждень 7) — Storybook-документація, CI-заготовка, профіль

## Цілі

* Довести проєкт до рівня «можна показувати на співбесіді».
* Додати профіль-кандидата (SSR/SSG), впорядкувати доки.

## Задачі та де робити

### 1) Storybook доповнення

* Додай історії для:

  * `JobsTable`/`JobsKanban` (стейти: empty/loading/error/filled).
  * `Application Wizard` (кожен крок окремо, з `args`).
* Якщо компонент приймає функції — зроби `onSubmit`, `onChange` як `action()`.

### 2) CI (заготовка є)

* Переконайся, що `.github/workflows/ci.yml` працює на PR.
* Додай бейдж у `README.md`:

  ```
  ![CI](https://img.shields.io/github/actions/workflow/status/<USER>/<REPO>/ci.yml?branch=main)
  ```

### 3) Профіль кандидата (SSR/SSG)

* Сторінка: `src/app/profile/page.tsx`

  * SSR/SSG (App Router metadata використай), простий профіль з даними (можна хардкод/мок).
  * OG-теги: в `export const metadata = { ... }`.
* Лінк на профіль у хедері.

### 4) Завершення

* README: скріни UI і Storybook, короткий pitch, інструкції запуску.
* Теги: `v0.1.0`.

## Очікуваний результат

* Повний Storybook зі зрозумілими прикладами.
* CI проходить; README готовий; сторінка профілю віддається сервером.

## PR чекліст

* Гілка: `feature/s7-docs-profile`
* У PR — посилання на прев’ю (якщо будеш деплоїти на Vercel).

---

## Загальні правила (як ми працюємо)

* **Гілки:** `feature/<sprint>-<slug>`, дрібні зміни — окремими PR (≤300 рядків).
* **Коміти:** `feat(ui): add Select`, `chore(ci): fix node version`, `test(store): selectors memo`.
* **Definition of Done для кожної задачі:**

  * Є код + сторіс (для UI) + юніт-тести (для логіки).
  * **ESLint/Prettier** — чисто.
  * Немає регресій у `pnpm build`.
* **Код-рев’ю чекліст:**

  * Немає “ліпнини” у стилях, лише SCSS Modules.
  * Компоненти контрольовані, без `any` у публічних типах.
  * Селектори мемо, список не ререндериться зайвий раз.
  * Втягування даних — через thunks (не напряму axios у компонентах).