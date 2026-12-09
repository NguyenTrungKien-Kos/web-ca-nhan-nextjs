# Personal Portfolio — Nguyen Trung Kien (Next.js App Router)

Phiên bản nâng cấp đa trang (multi-page) của trang web cá nhân được chuyển đổi từ React + Vite sang **Next.js App Router + TypeScript + Tailwind CSS v4**, đáp ứng yêu cầu đồ án cá nhân học phần **Phát triển ứng dụng web (`PHY10615`)**.

- **GitHub Repository:** https://github.com/NguyenTrungKien-Kos/web-ca-nhan-nextjs
- **Live Demo (Vercel):** https://web-ca-nhan-nextjs.vercel.app/

## Tech Stack

| Thành phần | Công nghệ / Phiên bản | Vai trò |
|---|---|---|
| Framework | Next.js `16.5.1` (App Router, `cacheComponents`, `partialPrefetching`) | Routing đa trang, Server/Client Components, Streaming SSR, SEO Metadata |
| UI Library | React `19.3.1` | Thành phần giao diện & tương tác client |
| Ngôn ngữ | TypeScript `^5` | Định kiểu dữ liệu (`Project`, `Song`, `BlogPost`, `GithubRepo`, `ContactRequestBody`, `ContactResponse`) |
| Styling | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) | Responsive layout & giao diện dark neon (`#270d54` / `#cb41c6`) |
| Icons & Fonts | `lucide-react`, `next/font/google` (`Geist`, `Geist_Mono`, `Press_Start_2P`) | Hệ thống icon & tối ưu tải font |
| CI/CD & Hosting | GitHub Actions, Vercel | Tự động chạy `npm ci`, `npm run lint`, `npm run build` với Node.js `22` và deploy nhánh `main` |

## Kiến trúc & Các trang (App Router)

```text
src/
├── app/
│   ├── layout.tsx              # RootLayout: Google Fonts, SEO metadata, Header, Footer, NeonClickEffect
│   ├── globals.css             # Tailwind v4, nền tùy chỉnh, focus-visible & prefers-reduced-motion
│   ├── loading.tsx             # Loading UI cấp ứng dụng
│   ├── error.tsx               # Error Boundary ('use client') kèm nút Try again (retry/reset)
│   ├── not-found.tsx           # Trang 404 tùy chỉnh
│   ├── page.tsx                # (/) Trang chủ tổng quan: Hero, dự án nổi bật, bài viết mới
│   ├── projects/
│   │   ├── page.tsx            # (/projects) Danh sách dự án + bộ lọc + GitHub Repos (<Suspense>)
│   │   ├── loading.tsx         # Loading skeleton riêng cho /projects
│   │   └── [slug]/page.tsx     # (/projects/[slug]) Chi tiết dự án (generateStaticParams + generateMetadata)
│   ├── blog/
│   │   ├── page.tsx            # (/blog) Danh sách bài viết kỹ thuật
│   │   └── [slug]/page.tsx     # (/blog/[slug]) Chi tiết bài viết (generateStaticParams + generateMetadata)
│   ├── music/
│   │   └── page.tsx            # (/music) Trình phát nhạc carousel 3D + điều khiển bàn phím
│   ├── contact/
│   │   └── page.tsx            # (/contact) Thông tin liên hệ & form gửi tin nhắn
│   └── api/
│       └── contact/route.ts    # Route Handler POST /api/contact (validation phía server)
├── components/                 # Tách rõ Server Components & Client Components ('use client')
├── data/portfolioData.ts       # Dữ liệu tĩnh chuẩn TypeScript cho projects, songs, blogs
└── types/portfolio.ts          # Khai báo TypeScript interfaces/types
```

## Tính năng chính

- **Tách biệt Server & Client Components:** Giảm bundle JavaScript phía client; chỉ đánh dấu `'use client'` cho các component có state/browser API (`Header`, `NeonClickEffect`, `ProjectsFilter`, `MusicPlayerSection`, `ContactForm`, `error.tsx`).
- **Dynamic Routes & SEO:** `/projects/[slug]` và `/blog/[slug]` dùng `await params`, `generateStaticParams()`, `generateMetadata()`, và `notFound()`.
- **Streaming SSR & Route Handler:** `GithubReposSection` gọi GitHub REST API phía server và bọc trong `<Suspense fallback={<GithubReposSkeleton />}>`; `ContactForm` gửi `POST /api/contact` với validation cả client lẫn server.
- **Accessibility (WCAG AA):** Thẻ HTML5 ngữ nghĩa, skip link `"Skip to main content"`, `:focus-visible`, `aria-current="page"`, `aria-pressed`, `aria-invalid`, `role="alert"`, hỗ trợ bàn phím (`Tab`, `Enter`, `Escape`, `ArrowLeft`/`ArrowRight`/`Space`) và `prefers-reduced-motion`.

## Hướng dẫn chạy cục bộ (Local Development)

Yêu cầu **Node.js >= 20** (CI chạy trên Node.js `22`).

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy server phát triển
npm run dev
```

Mở http://localhost:3000 trên trình duyệt để xem ứng dụng.

### Các lệnh kiểm tra chất lượng

```bash
# Kiểm tra ESLint
npm run lint

# Kiểm tra kiểu TypeScript
npx tsc --noEmit

# Build production & chạy thử bản production
npm run build
npm run start
```