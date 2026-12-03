# Arsitektur Frontend

## 1. Gambaran

```
Browser
  └─ React SPA (Vite + TypeScript)
       ├─ pages/        → route tipis
       ├─ features/     → komponen + hook + skema per fitur
       ├─ services/     → fungsi pemanggil REST API
       └─ lib/http.ts   → Axios (cookie Sanctum, CSRF, error normalizer)
              │  HTTPS / JSON
              ▼
        Laravel REST API  /api/v1   (dibangun terpisah)
```

Mode pengembangan:
- `VITE_USE_MOCK=true` → **MSW** mencegat request, memakai data in-memory (`src/mocks`). Frontend jalan tanpa backend.
- `VITE_USE_MOCK=false` → request diteruskan (proxy Vite) ke Laravel `http://localhost:8000`.

## 2. Stack & Daftar Dependency (final)

| Kebutuhan | Pilihan | Catatan |
|---|---|---|
| Build | **Vite** + **React 18** + **TypeScript** (strict) | |
| Routing | **react-router-dom** v6+ | `createBrowserRouter` |
| Server state | **@tanstack/react-query** | polling, invalidasi, cache |
| HTTP | **axios** | satu instance |
| Form | **react-hook-form** + **zod** + **@hookform/resolvers** | |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | token di `@theme`. Jika bermasalah, v3.4 boleh — catat di progress |
| Font | `@fontsource-variable/bricolage-grotesque`, `@fontsource-variable/figtree` | lokal, tanpa CDN |
| Ikon | **lucide-react** | |
| Toast | **sonner** | |
| Tanggal | **date-fns** | locale `id` |
| Mock | **msw** v2 | hanya dev |
| Util kelas | `clsx` + `tailwind-merge` → helper `cn()` | |
| Lint/format | ESLint + Prettier | |
| Test (opsional) | **vitest** | hanya fungsi murni (format, permissions, validator) |

**Tidak dipakai:** Redux/Zustand, Next.js, komponen library besar (MUI/Ant/Chakra), Storybook, i18n library, form library lain, animasi library (framer-motion), chart library. Tambah dependency di luar daftar → catat di `progress.md` → *Keputusan Teknis*.

### Script `package.json`
```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview",
  "typecheck": "tsc --noEmit -p tsconfig.app.json",
  "lint": "eslint .",
  "test": "vitest run"
}
```

## 3. Struktur Folder

```
frontend/
├─ AGENTS.md
├─ docs/                      # dokumen ini
├─ public/
│  └─ mockServiceWorker.js    # dihasilkan `npx msw init public/`
├─ .env.example
├─ vite.config.ts             # proxy /api & /sanctum → localhost:8000, alias @ → src
└─ src/
   ├─ main.tsx                # bootstrap (+ start MSW jika mock)
   ├─ index.css               # @import tailwind + @theme (token dari design.md)
   ├─ app/
   │  ├─ router.tsx           # definisi route (lihat pages-and-routes.md)
   │  ├─ providers.tsx        # QueryClientProvider, Toaster
   │  └─ guards.tsx           # RequireAuth, RequireRole, GuestOnly
   ├─ components/
   │  ├─ ui/                  # primitif: Button, Input, Select, Textarea, FormField, Card,
   │  │                       #   Badge, Modal, Tabs, Table, Pagination, Spinner, Skeleton, Accordion
   │  ├─ shared/              # MoneyText, DateText, StatusBadge, Countdown, EmptyState, ErrorState,
   │  │                       #   ForbiddenState, NotFoundState, ConfirmDialog, ReasonDialog,
   │  │                       #   FileUpload, FileLink, PriceTag, PageHeader, ModuleTile,
   │  │                       #   UrgencyChip, ImportanceMark, SectionHeader, Legend,
   │  │                       #   RichRow, SummaryPanel, StickyActionBar, ModuleEmptyIllustration
   │  └─ layout/              # PublicLayout, DashboardLayout, Navbar, Sidebar, BottomTabBar, Footer
   ├─ config/
   │  ├─ env.ts               # baca import.meta.env, tervalidasi
   │  ├─ constants.ts         # APP_NAME, MAX_FILE_MB, ALLOWED_FILE_TYPES, POLL_INTERVAL_MS, label enum
   │  └─ navigation.ts        # menu per peran
   ├─ features/
   │  ├─ auth/                # useMe, useLogin, useRegister, useLogout, schemas.ts, komponen form
   │  ├─ profile/
   │  ├─ jobs/                # hooks, JobCard, JobForm, JobFilters, JobInfo, schemas.ts
   │  ├─ bids/                # BidPanel, BidForm, BidList (evaluasi), AwardDialog, MyBidsTable
   │  ├─ contracts/           # ContractSummary, ApprovalStatus, ContractStepper, permissions.ts
   │  ├─ work/                # WorkUpdateTimeline, WorkUpdateForm, CompletionForm, RevisionDialog
   │  ├─ payments/            # PaymentPanel, RecordPaymentDialog, ConfirmRejectActions
   │  ├─ dashboard/           # widget per peran
   │  └─ notifications/       # (opsional)
   ├─ pages/
   │  ├─ public/              # HomePage, JobsPage, JobDetailPage, LoginPage, RegisterPage, NotFoundPage
   │  ├─ requester/           # Dashboard, Jobs, JobForm, JobDetail, Contracts, ContractDetail, Payments, History
   │  ├─ vendor/              # Dashboard, MyBids, Contracts, ContractDetail, Payments, History
   │  └─ shared/              # ProfilePage, NotificationsPage
   ├─ services/               # api per domain: auth.ts, jobs.ts, bids.ts, contracts.ts, payments.ts, dashboard.ts, notifications.ts
   ├─ lib/
   │  ├─ http.ts              # instance Axios + interceptor
   │  ├─ serverTime.ts        # serverOffset, getServerNow()
   │  ├─ errors.ts            # normalizeError(), applyFieldErrors(), pesan per error_code
   │  ├─ format.ts            # formatRupiah, formatDate, formatDateTime, formatRelative
   │  ├─ queryClient.ts       # QueryClient default + queryKeys
   │  └─ cn.ts
   ├─ hooks/                  # hook umum (useDebounce, useCountdown)
   ├─ types/
   │  └─ api.ts               # salinan api-contract.md §2
   └─ mocks/
      ├─ browser.ts           # setupWorker
      ├─ db.ts                # state in-memory + helper
      ├─ seed.ts
      └─ handlers/            # auth.ts, jobs.ts, bids.ts, contracts.ts, payments.ts, dashboard.ts
```

Aturan struktur:
- `pages/*` hanya: ambil param route → panggil hook → susun komponen fitur + layout. **Tanpa logika bisnis.**
- `features/*` boleh mengimpor `components/*`, `services/*`, `lib/*`, `types/*`. **Tidak** saling mengimpor fitur lain kecuali lewat `components/shared` atau `permissions.ts`.
- `services/*` hanya fungsi async yang memanggil `http` dan mengembalikan `data` bertipe. Tanpa React.

## 4. Routing

Definisi lengkap di `pages-and-routes.md`. Prinsip:
- `createBrowserRouter`, layout bersarang: `PublicLayout` (publik) dan `DashboardLayout` (`/requester/*`, `/vendor/*`).
- `RequireAuth` → `RequireRole role="requester"` membungkus subtree peran. Pengguna beda peran yang membuka route peran lain diarahkan ke dashboard miliknya.
- Lazy-loading `React.lazy` **tidak wajib**.
- Prefix `/requester` & `/vendor` hanya UX; backend tetap yang berwenang.

## 5. Data Fetching (TanStack Query)

- Satu `QueryClient`: `staleTime: 30_000`, `retry: 1` (tidak retry untuk 401/403/404/422), `refetchOnWindowFocus: false` (kecuali halaman lelang).
- **Query keys terpusat** di `lib/queryClient.ts`:
  ```ts
  export const qk = {
    me: ['me'] as const,
    categories: ['categories'] as const,
    jobs: (p?: object) => ['jobs', p ?? {}] as const,
    job: (id: number) => ['job', id] as const,
    jobBids: (id: number) => ['job', id, 'bids'] as const,
    myBids: (p?: object) => ['my-bids', p ?? {}] as const,
    contracts: (p?: object) => ['contracts', p ?? {}] as const,
    contract: (id: number) => ['contract', id] as const,
    payments: (contractId: number) => ['contract', contractId, 'payments'] as const,
    dashboard: (role: string) => ['dashboard', role] as const,
    notifications: ['notifications'] as const,
  };
  ```
- Satu file `hooks.ts` per fitur: `useJobs`, `useJob`, `usePublishJob`, `usePlaceBid`, dst. Mutation memanggil `invalidateQueries` untuk key terkait lalu menampilkan toast sukses.
- **Polling pengganti real-time:** `useJob(id)` memakai `refetchInterval: POLL_INTERVAL_MS` (10_000) **hanya** bila `status === 'open'`; berhenti otomatis saat status berubah. Daftar bid pemilik pekerjaan ikut polling saat `open`.
- Setelah aksi apa pun yang mengubah status (approve, accept, confirm…) → invalidate `contract(id)`, `payments(id)`, `contracts`, `dashboard`.

## 6. Autentikasi (Sanctum SPA, cookie)

1. Axios: `baseURL = VITE_API_BASE_URL`, `withCredentials: true`, `withXSRFToken: true`, `xsrfCookieName: 'XSRF-TOKEN'`, `xsrfHeaderName: 'X-XSRF-TOKEN'`.
2. Login/register: `await http.get('/sanctum/csrf-cookie', { baseURL: '' })` (override base URL karena path ini ada di root backend, bukan `/api/v1`; proxy Vite meneruskannya) → lalu `POST /auth/login`.
3. Status login = hasil `GET /me` (`useMe`). 200 → login; 401 → tamu. **Tidak ada token/sesi di `localStorage`.**
4. Logout: `POST /auth/logout` → `queryClient.clear()` → ke `/`.
5. Interceptor respons: normalisasi error (`ApiError`), tangani 401 (arahkan ke login), 419 (ambil csrf-cookie & ulangi sekali), baca `meta.timestamp` untuk offset waktu server.
6. Setelah login: arahkan ke `redirect` param (jika path internal & sesuai peran) atau `/requester/dashboard` / `/vendor/dashboard`.

## 7. Form & Validasi

- Satu skema Zod per form di `features/<x>/schemas.ts`. Pesan validasi dalam Bahasa Indonesia.
- Input uang: field teks dengan `inputMode="numeric"`, tampilan berpemisah ribuan, **nilai form = integer**. Komponen `MoneyInput` (di `components/ui`) mengurus ini.
- Error 422 dari server → `applyFieldErrors(error, setError)` memetakan `errors[field][0]` ke field form; `message` → `Alert` form-level.
- Tombol submit: `disabled` + spinner saat `isPending` untuk mencegah klik ganda (penting untuk bid & pembayaran).

## 8. Upload File

- Komponen `FileUpload`: validasi tipe (`pdf/jpg/jpeg/png`) & ukuran (≤ `MAX_FILE_MB`) sebelum kirim, tampilkan nama file + tombol hapus, preview gambar kecil bila image.
- Kirim `FormData` (jangan set `Content-Type` manual).
- Tampilkan file existing lewat `FileLink` (`*_url` dari API).

## 9. Format & Util (`lib/format.ts`)

```ts
export const formatRupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`;      // Rp1.250.000
export const formatDate = (iso: string) => /* "10 Des 2026" (date-fns id) */;
export const formatDateTime = (iso: string) => /* "5 Des 2026, 10.00" zona waktu pengguna */;
```
Aturan: **tidak ada** operasi float pada uang. Parsing input: `Number(raw.replace(/\D/g, ''))`.

## 10. Countdown Lelang

`useCountdown(endsAt)` menghitung sisa waktu dari `getServerNow()` tiap 1 detik. Saat mencapai 0: refetch `job` sekali dan tampilkan "Lelang ditutup". Warna: normal → brand; < 1 jam → warning; < 10 menit → danger.

## 11. Environment

`.env.example`:
```
VITE_APP_NAME=Kontrakia
VITE_USE_MOCK=true
VITE_API_BASE_URL=/api/v1
VITE_POLL_INTERVAL_MS=10000
```
`vite.config.ts` (dev proxy, hindari CORS):
```ts
server: { proxy: { '/api': 'http://localhost:8000', '/sanctum': 'http://localhost:8000' } }
```

## 12. Aksesibilitas & Kualitas (lantai minimum)

- Semua input berlabel; fokus keyboard terlihat; kontras sesuai token; tombol ikon punya `aria-label`.
- Dialog: fokus terkunci, ESC menutup, `aria-modal`.
- Hormati `prefers-reduced-motion`.
- Tidak ada `console.log` tertinggal; tidak ada `any`; tidak ada `// @ts-ignore` tanpa alasan.

## 13. Hal yang Sengaja TIDAK Dibuat (jaga tetap sederhana)

SSR, PWA, i18n multi-bahasa, dark mode, unit test menyeluruh, E2E test, Storybook, analytics, optimasi bundle lanjutan, role/permission engine umum.
