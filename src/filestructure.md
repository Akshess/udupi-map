# Source structure

```text
src/
├── app/
│   ├── (public)/
│   │   ├── events/[id]/page.tsx
│   │   ├── events/new/page.tsx
│   │   ├── events/page.tsx
│   │   ├── issues/[id]/page.tsx
│   │   ├── issues/raise/page.tsx
│   │   ├── issues/page.tsx
│   │   ├── community/page.tsx
│   │   ├── my-city/Administrative/gram-panchayats/[lgdCode]/page.tsx
│   │   ├── my-city/Administrative/gram-panchayats/page.tsx
│   │   ├── my-city/Administrative/talukas/page.tsx
│   │   ├── profile/[username]/page.tsx
│   │   ├── stories/your-story/page.tsx
│   │   ├── stories/page.tsx
│   │   ├── transportation/bus-route/page.tsx
│   │   ├── transportation/page.tsx
│   │   └── page.tsx
│   ├── (auth)/
│   │   ├── auth/callback/route.ts
│   │   ├── forgot-password/page.tsx
│   │   ├── login/page.tsx
│   │   ├── reset-password/page.tsx
│   │   └── signup/page.tsx
│   ├── profile/page.tsx
│   ├── favicon.ico
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── layout/Footer.tsx
│   ├── layout/NavBar.tsx
│   └── ui/
│       ├── AuthPrompt.tsx
│       ├── Button.tsx
│       ├── LoadingSpinner.tsx
│       ├── Map.tsx
│       ├── SearchBar.tsx
│       └── SideBar.tsx
├── data/geojson/regions.ts
├── features/
│   ├── auth/{components,hooks,services,types}/
│   ├── community/{components,services,types}/
│   ├── events/{components,services,types}/
│   ├── gram-panchayat/{components,data,services,types}/
│   ├── issues/{components,services,types}/
│   ├── maps/{components,services,types}/
│   ├── newspaper/{components,services,types}/
│   ├── profile/{components,services,types}/
│   └── stories/{components,services,types}/
├── hooks/
├── lib/supabase/{client.ts,server.ts}
├── services/regionService.ts
├── types/
└── utils/
```

The `(public)` and `(auth)` folders are Next.js route groups, so their names do not appear in the URL. Supabase Auth is implemented; project settings and email delivery must be configured. Community and story feed data still need backend services.
