<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## گردش‌کار ثابت: افزودن پرامپت‌های جدید 21st.dev

کاربر هر بار پرامپت یا کامپوننت جدیدی را از 21st.dev به‌صورت فایل `.md` در پوشه‌ی `21st-prompts/` می‌گذارد. هر کامپوننت باید به فارسی و راست‌به‌چپ (RTL) تبدیل شود و کاربر هم «کپی پرامپت» و هم کامپوننت reusable را در سایت داشته باشد.

### ۱. شناسایی موارد جدید

- با `git status --porcelain 21st-prompts/` و `git diff` (و `git diff --cached`) فایل‌های جدید یا تغییرکرده را پیدا کن. slug هر مورد نام فایل بدون `.md` است.
- مواردی را که قبلاً در `lib/registry.ts` ثبت شده‌اند دوباره نساز؛ فقط جدیدها را انجام بده.
- فایل‌های پرامپت حاوی تصویرهای base64 بزرگ‌اند: آن‌ها را با `sed`/اسکریپت استخراج کن و کامل در مجموعه‌ی کانتکست نخوان.

### ۲. کارهایی که برای هر مورد جدید انجام می‌شود

1. **کامپوننت**: سورس را از پرامپت (بلوک `tsx` اول) در `components/ui/<نام>.tsx` بگذار.
   - همه‌ی متن‌های قابل‌مشاهده را فارسی کن؛ ارقام را فارسی (`۰-۹`) بنویس.
   - `dir="rtl"` را روی ریشه بگذار. اگر هندسه یا حرکت (مدار، کشیدن، gsap، transform) به چپ‌به‌راست وابسته است، `dir="ltr"` بگذار ولی متن‌ها را فارسی/RTL نگه دار و در نوت رجیستری بگو چرا.
   - کلاس‌های فیزیکی `left/right/ml/pl/text-left/rounded-l` را در صورت امکان به `start/end/ms/ps/text-start/rounded-s` تبدیل کن؛ پیکان‌ها و جهت اسلاید را آینه کن.
   - `letter-spacing` منفی و `text-transform: uppercase` روی متن فارسی را حذف کن (حروف را می‌شکند).
   - فونت فارسی: `var(--font-app), Vazirmatn, Tahoma, ...`.
2. **دمو**: بلوک `demo.tsx` پرامپت را با محتوای فارسی در `components/demos/<slug>.tsx` بگذار. تصویرهای base64 را دست‌نخورده نگه دار.
3. **ثبت در دمو**: در `components/demo-view.tsx` یک `dynamic(() => import("@/components/demos/<slug>"), { ssr: false })` به `DEMOS` اضافه کن (به ترتیب الفبا).
4. **رجیستری**: در `lib/registry.ts` یک `ComponentDoc` کامل (به ترتیب الفبای slug) و هم‌سبک ورودی‌های قبلی اضافه کن: `slug`، `promptFile`، `name`، `nameFa`، `summary`، `description`، `tags`، `file`، `extraFiles`، `dependencies`، `usage`، `props`، `types`، `notes` (همه فارسی). این ورودی کامل باشد چون `buildPrompt()` در `lib/prompt.ts` از روی آن خودکار «کپی پرامپت» فارسی را می‌سازد و مسیرهای raw/سورس کامپوننت را فعال می‌کند. `extraFiles` را از importهای پروژه‌ای (مثل `lib/utils.ts`) و `dependencies` را از پکیج‌های npm پر کن.
5. **وابستگی‌ها**: پکیج‌های npm لازم را با `pnpm add <pkg>` نصب کن (مثلاً `gsap`, `motion`, `lucide-react`).
6. **پیش‌نمایش**: `pnpm dev` را در پس‌زمینه اجرا کن و از `/preview/<slug>` عکس بگیر:
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --screenshot=<png> --window-size=1280,800 --virtual-time-budget=5000 --hide-scrollbars http://localhost:3000/preview/<slug>`
   سپس `sips -s format jpeg -s formatOptions 80 <png> --out public/previews/<slug>.jpg` (حدود ۵۰ تا ۱۵۰ کیلوبایت). عکس را ببین تا مطمئن شوی خالی یا خطا نیست. بعد سرور dev را ببند.
7. **راستی‌آزمایی**: `pnpm exec tsc --noEmit` و `pnpm lint` را اجرا کن و خطاهای فایل‌های جدید را درست کن. commit نکن مگر کاربر بخواهد.

### ۳. گزارش به کاربر

کوتاه بگو چه کامپوننت‌هایی اضافه شد، کدام وابستگی‌ها نصب شد، و اگر جایی RTL کامل نشد (مثلاً به‌خاطر هندسه‌ی چپ‌به‌راست) دلیلش چیست.
