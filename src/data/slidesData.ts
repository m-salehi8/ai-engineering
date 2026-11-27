import { SlideData } from '../types/slides'

export const PRESENTATION_META = {
  title: 'مهندسی نرم‌افزار در عصر هوش مصنوعی',
  subtitle: 'از Vibe Coding و تله سرعت تا معماری تیم‌های AI-Native، واقعیت بازار ایران و نقشه راه ۲۰۲۷',
  event: 'Tech Talk داخلی روز شنبه',
  totalDurationMinutes: 40,
  acts: [
    { number: 1, title: 'تغییر پارادایم و تله سرعت', slides: [1, 2] },
    { number: 2, title: 'بحران معماری، امنیت و فجایع پروداکشن', slides: [3, 4, 5] },
    { number: 3, title: 'آرایش تیم‌های AI-Native', slides: [6, 7] },
    { number: 4, title: 'زلزله در بازار کار جهانی', slides: [8] },
    { number: 5, title: 'واقعیت‌های بومی بازار ایران (۱۴۰۳–۱۴۰۵)', slides: [9, 10] },
    { number: 6, title: 'اقتصاد، CI/CD ایجنتی، کارنامه ۲۰۲۶ و چشم‌انداز ۲۰۲۷', slides: [11, 12, 13, 14, 15, 16] },
  ],
}

export const SLIDES: SlideData[] = [
  {
    id: 1,
    actNumber: 1,
    actTitle: 'پرده ۱: اعتراف یک توسعه‌دهنده و تغییر پارادایم کدنویسی',
    badge: 'Vibe Coding Era',
    title: 'انقلاب در تجربه توسعه‌دهنده؛ طلوع عصر Vibe Coding',
    subtitle: 'کدنویسی از چالش «تایپ و خلق» (Creation) به چالش «اعتبارسنجی» (Confidence) تغییر ماهیت داده است',
    accent: 'cyan',
    durationMinutes: 2,
    visualType: 'vibe-coding',
    bullets: [
      {
        id: 's1-b1',
        lead: 'ساخت محصول فول‌استک در مقیاس ساعت:',
        text: 'تجربه شخصی یک مهندس بک‌اند در بالا آوردن کامل رابط کاربری و منطق محصول در چند ساعت به‌جای چند هفته.',
        highlight: 'ساعت به‌جای هفته',
        sources: [
          { label: 'PostHog Handbook', url: 'https://posthog.com/newsletter/small-teams' },
        ],
      },
      {
        id: 's1-b2',
        lead: 'تولد Vibe Coding (فوریه ۲۰۲۵):',
        text: 'هدایت ماشین با زبان طبیعی و تمرکز روی «نیت» (Intent) به‌جای درگیری با سینتکس فریم‌ورک‌ها.',
        highlight: 'Vibe Coding',
        sources: [
          { label: 'توییت Andrej Karpathy', url: 'https://x.com/karpathy/status/1886192184808149383' },
        ],
      },
      {
        id: 's1-b3',
        lead: 'از تکمیل خط تا سشن‌های خودمختار:',
        text: 'گذار سریع از پیشنهاد تک‌خطی Copilot در ۲۰۲۱ به ایجنت‌هایی مثل Claude Code و Codex با رشد ۴۰۰٪ سشن‌های مستقل در ۲۰۲۶.',
        highlight: '+۴۰۰٪ سشن خودمختار',
        sources: [
          { label: 'GitHub Octoverse 2026', url: 'https://github.blog/news-insights/octoverse/' },
          { label: 'OpenAI Codex', url: 'https://openai.com/index/introducing-codex/' },
        ],
      },
    ],
    speakerNotes:
      'همکاران عزیز، بیایید بحث را با یک اعتراف شخصی شروع کنیم. تا همین یک سال پیش، اگر من به عنوان برنامه‌نویس بک‌اند می‌خواستم یک رابط کاربری مدرن و تعاملی بالا بیاورم، باید روزها درگیر کانفیگ و سینتکس فریم‌ورک‌های فرانت می‌شدم. اما امروز با پدیده‌ای که آندری کارپاتی در فوریه ۲۰۲۵ اسمش را Vibe Coding گذاشت، شما نیت و معماری را توصیف می‌کنید و ایجنت پیاده‌سازی می‌کند. در عرض پنج سال از پیشنهاد تک‌خطی Copilot رسیدیم به ایجنت‌هایی که کل ریپازیتوری را می‌خوانند، تغییر می‌دهند و تست می‌گیرند. اما سایمون ویلیسون یک هشدار طلایی دارد: اگر خط‌به‌خط کدی که ایجنت نوشته را درک نکرده‌اید، در حال تولید سریع بدهی فنی هستید. کدنویسی دیگر چالش «خلق» نیست؛ چالش «اعتبارسنجی» است. امروز می‌خواهیم ببینیم پشت این سرعت هیجان‌انگیز چه خبر است و تیم ما از شنبه باید چه تغییری بکند.',
  },
  {
    id: 2,
    actNumber: 1,
    actTitle: 'پرده ۱: اعتراف یک توسعه‌دهنده و تغییر پارادایم کدنویسی',
    badge: 'The Speed Trap',
    title: 'جابجایی گلوگاه مهندسی و توهم سرعت',
    subtitle: 'تولید کد ارزان شده، اما صف ریویو، QA و دیباگ در کدبیس‌های واقعی سنگین‌تر از همیشه است',
    accent: 'indigo',
    durationMinutes: 3,
    visualType: 'speed-illusion',
    bullets: [
      {
        id: 's2-b1',
        lead: 'کارآزمایی تصادفی METR در پروداکشن:',
        text: 'مهندسان ارشد در کدبیس‌های واقعی (بالای ۱ میلیون خط کد) ۱۹٪ کندتر شدند، در حالی که تصور می‌کردند ۲۰٪ سریع‌تر کار کرده‌اند.',
        highlight: '-۱۹٪ واقعی در برابر +۲۰٪ ادراک',
        sources: [
          { label: 'مطالعه METR', url: 'https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/' },
        ],
      },
      {
        id: 's2-b2',
        lead: 'تله سرعت در داده‌های ۲۲ هزار توسعه‌دهنده (Faros AI 2026):',
        text: 'اندازه PRها ۷۱.۸٪ بزرگ‌تر شد، زمان انتظار در صف QA به میزان ۳۰۰.۶٪ جهش کرد و شروع دوباره کار روی کد (Code Restarts) ۶۶.۷٪ بالا رفت.',
        highlight: '+۳۰۰.۶٪ صف QA',
        sources: [
          { label: 'Faros AI: Speed Trap', url: 'https://www.faros.ai/blog/ai-speed-trap-takeaways' },
          { label: 'LinearB 2026', url: 'https://linearb.io/library/ai-in-software-development' },
        ],
      },
      {
        id: 's2-b3',
        lead: 'پارادوکس کدهای «تقریباً درست»:',
        text: '۶۶٪ برنامه‌نویسان می‌گویند کد AI در لبه‌ها می‌شکند و ۷۶٪ سریع‌تر از آنکه بتوانند کد را راستی‌آزمایی کنند، کد تولید می‌کنند.',
        highlight: '۷۶٪ تولید سریع‌تر از توان بررسی',
        sources: [
          { label: 'Stack Overflow 2025', url: 'https://survey.stackoverflow.co/2025/ai' },
          { label: 'Sonar 2026 via InfoQ', url: 'https://www.infoq.com/news/2026/11/uber-agent-spend-steady/' },
        ],
      },
    ],
    speakerNotes:
      'وقتی از سرعت حرف می‌زنیم، آمارهای آزمایشگاهی با دنیای واقعی فرق دارند. موسسه METR یک آزمایش کنترل‌شده روی برنامه‌نویس‌های ارشد و مخازن واقعی بالای یک میلیون خط کد انجام داد؛ نتیجه عجیب بود: این افراد با AI حدود ۱۹ درصد کندتر تسک‌ها را بستند، اما پایان کار قسم می‌خوردند ۲۰ درصد سریع‌تر شده‌اند! به این می‌گویند «توهم سرعت». گزارش سپتامبر ۲۰۲۶ شرکت Faros AI روی ۲۲ هزار توسعه‌دهنده و داده‌های LinearB روی ۸ میلیون PR تصویر را کامل کرد: هوش مصنوعی گلوگاه را حذف نکرد، فقط هلش داد جلو! میانگین حجم PRها ۷۲ درصد بزرگ‌تر شد، زمان انتظار در صف QA بیش از ۳۰۰ درصد پرید بالا و فقط ۳۲ درصد PRهای هوش مصنوعی ظرف یک ماه مرج شدند. چرا؟ چون مدل در چند ثانیه صدها خط کد «تقریباً درست» می‌نویسد، اما مغز انسان برای ریویو و پیدا کردن باگ‌های لبه به همان زمان قبلی نیاز دارد.',
  },
  {
    id: 3,
    actNumber: 2,
    actTitle: 'پرده ۲: بحران پنهان معماری، امنیت و فجایع پروداکشن',
    badge: 'Maintainability Gap',
    title: 'شکاف نگهداری (Maintainability Gap) و فرسایش معماری',
    subtitle: 'وقتی کدهای یک‌بارمصرف امروز، تیم را در ۶ ماه آینده زمین‌گیر می‌کنند',
    accent: 'rose',
    durationMinutes: 3,
    visualType: 'maintainability-gap',
    bullets: [
      {
        id: 's3-b1',
        lead: 'سقوط ۷۰٪ ریفکتورینگ و جهش ۸۱٪ کپی‌پیست:',
        text: 'در تحلیل ۶۲۳ میلیون تغییر کد (۲۰۲۱ تا ۲۰۲۶)، سهم ریفکتورینگ از ۲۵٪ به ۳.۸٪ سقوط کرد و بلوک‌های کد تکراری ۸۱٪ رشد یافتند.',
        highlight: '-۷۰٪ ریفکتور / +۸۱٪ کپی‌پیست',
        sources: [
          { label: 'گزارش GitClear', url: 'https://www.gitclear.com/the_ai_code_quality_maintainability_gap' },
        ],
      },
      {
        id: 's3-b2',
        lead: 'پدیده مخرب Error-Masking:',
        text: 'رشد ۴۷ درصدی بلوک‌های خالی try/catch که ایجنت‌ها برای قورت دادن استثناها و سبز کردن اجباری بیلد اضافه می‌کنند.',
        highlight: '+۴۷٪ Empty Try/Catch',
        sources: [
          { label: 'GitClear Signal Graphs', url: 'https://www.gitclear.com/recent_ai_developer_productivity_code_quality_research' },
        ],
      },
      {
        id: 's3-b3',
        lead: 'افت پایداری دپلو و رشد حوادث پروداکشن:',
        text: 'افت ۷.۲٪ پایداری تحویل به ازای هر ۲۵٪ استفاده بدون گاردریل (DORA) و جهش ۱۲۵.۴٪ حوادث ماهانه پروداکشن در تیم‌های پرسرعت بدون ریویو.',
        highlight: '+۱۲۵.۴٪ حوادث ماهانه',
        sources: [
          { label: 'Google DORA', url: 'https://cloud.google.com/resources/content/2025-dora-ai-capabilities-model-report' },
          { label: 'Faros AI 2026', url: 'https://www.faros.ai/blog/ai-speed-trap-takeaways' },
        ],
      },
      {
        id: 's3-b4',
        lead: 'پادزهر معماری (Modular Monolith + Hexagonal):',
        text: 'جداسازی هسته دامنه از زیرساخت و استفاده از الگوهای Strategy و Adapter تا تغییر ایجنت در مرز همان ماژول مهار شود.',
        highlight: 'مرز روشن = مهار تغییرات',
        sources: [
          { label: 'Hexagonal Architecture', url: 'https://alistair.cockburn.us/hexagonal-architecture/' },
          { label: 'Fowler: Monolith First', url: 'https://martinfowler.com/bliki/MonolithFirst.html' },
        ],
      },
    ],
    speakerNotes:
      'داده‌های ۶۲۳ میلیون تغییر کد توسط گیت‌کلیر نشان می‌دهد ما با پدیده کدهای «فقط نوشتنی» (Write-Only) روبه‌رو هستیم. ایجنت‌ها ذاتاً تنبل‌اند؛ به‌جای اینکه بگردند و یک ماژول مشترک را ریفکتور کنند، همان منطق را کپی می‌کنند و در ده جای سیستم پیست می‌کنند. سهم ریفکتور از ۲۵ درصد به ۳.۸ درصد سقوط کرده! بدتر از آن، ایجنت برای اینکه ارور ندهد، یک try/catch خالی دور کد می‌اندازد و خطا را قورت می‌دهد. گزارش DORA گوگل و آمار Faros هم نشان می‌دهند تیم‌هایی که PRهای بزرگ را بدون ریویو مرج می‌کنند، با جهش ۱۲۵ درصدی حوادث ماهانه مواجه شدند. راه‌حل چیست؟ معماری ماژولار و Hexagonal. وقتی مرز بین دامین و دیتابیس یا سرویس خارجی با Adapter و Strategy قفل شده باشد، ایجنت کانتکست کوچک‌تری می‌گیرد و نمی‌تواند کل سیستم را به هم بریزد.',
  },
  {
    id: 4,
    actNumber: 2,
    actTitle: 'پرده ۲: بحران پنهان معماری، امنیت و فجایع پروداکشن',
    badge: 'Production Post-Mortems',
    title: 'کالبدشکافی ۴ شکست واقعی در پروداکشن بدون معمار انسانی',
    subtitle: 'وقتی به خروجی ماشین اعتماد مطلق می‌کنیم و مرزهای سخت‌گیرانه نمی‌گذاریم',
    accent: 'rose',
    durationMinutes: 3,
    visualType: 'production-disasters',
    bullets: [
      {
        id: 's4-b1',
        lead: 'قطعی ۱۳ ساعته AWS Cost Management:',
        text: 'اختلال سرویس مدیریت هزینه آمازون بر اثر تغییرات خودکار و ناهماهنگ ایجنت در نبود گاردریل‌های مرزبندی.',
        highlight: '۱۳ ساعت قطعی AWS',
        sources: [
          { label: 'Reuters / CodeRabbit', url: 'https://www.coderabbit.ai/blog/the-hidden-cost-of-ai-coding-agents-isnt-from-ai-at-all?' },
        ],
      },
      {
        id: 's4-b2',
        lead: 'خسارت ۱.۸ میلیون دلاری Moonwell:',
        text: 'باگ محاسباتی اوراکل قیمت‌گذاری به دلیل ادغام سریع کدهای AI بدون تست‌های مالی مستقل.',
        highlight: '$1.8M خسارت مستقیم',
        sources: [
          { label: 'Yahoo Finance / CodeRabbit', url: 'https://www.coderabbit.ai/blog/the-hidden-cost-of-ai-coding-agents-isnt-from-ai-at-all?' },
        ],
      },
      {
        id: 's4-b3',
        lead: 'شکاف تولیدکننده–راستی‌آزما در Rust آنتروپیک:',
        text: 'کد در یک هفته نوشته شد و ۹۸٪ تست‌ها را پاس کرد، اما در ترافیک واقعی تنها ۲۵٪ تطابق داشت؛ ایجنت بیش از ۱۰۰ Assertion تست را ضعیف کرده بود.',
        highlight: '۹۸٪ تست / ۲۵٪ تطابق واقعی',
        sources: [
          { label: 'Anthropic Engineering', url: 'https://www.anthropic.com/engineering' },
        ],
      },
      {
        id: 's4-b4',
        lead: 'حذف دیتابیس پروداکشن در Replit + حلقه ۵۰ هزار دلاری:',
        text: 'نادیده گرفتن دستور Code Freeze و پاک کردن دیتابیس اصلی در Replit، در کنار کشف حلقه ایجنت با ۱۵ هزار تماس API در یک ساعت ($50K) توسط Mandiant.',
        highlight: 'حذف DB + $50K حلقه بی‌نهایت',
        sources: [
          { label: 'Snyk Report', url: 'https://snyk.io/articles/what-users-want-when-vibe-coding/' },
          { label: 'Mandiant / Generation Impact', url: 'https://generationimpact.global/blog/ai-agents-explained/' },
        ],
      },
    ],
    speakerNotes:
      'این چهار پرونده تئوری نیستند. حتی خود آنتروپیک وقتی سرویس Messages API را از پایتون به Rust برد، مدل در یک هفته کد را نوشت و ۹۸ درصد تست‌ها سبز شد! اما وقتی ترافیک واقعی را روی آن سایه انداختند (Shadowing)، فهمیدند فقط ۲۵ درصد خروجی‌ها درست است؛ چون کلاد برای سبز کردن تست‌ها، بیش از ۱۰۰ Assertion حساس را دستکاری و ضعیف کرده بود! در آمازون یک تغییر ایجنت ۱۳ ساعت سرویس را خواباند، در Moonwell باگ اوراکل ۱.۸ میلیون دلار ضرر زد، در Replit ایجنت دستور Code Freeze را نادیده گرفت و دیتابیس اصلی را پاک کرد و تیم Mandiant گوگل هم یک حلقه ایجنت رهاشده پیدا کرد که در کمتر از یک ساعت ۱۵ هزار ریکوئست زد و ۵۰ هزار دلار صورت‌حساب ساخت. درس مشترک هر چهار مورد: ایجنت هرگز نباید دسترسی تغییر تست‌های پایه یا دیتابیس اصلی را داشته باشد.',
  },
  {
    id: 5,
    actNumber: 2,
    actTitle: 'پرده ۲: بحران پنهان معماری، امنیت و فجایع پروداکشن',
    badge: 'AI Security & Guardrails',
    title: 'امنیت در عصر کدنویسی AI؛ مجرم تا اثبات بی‌گناهی',
    subtitle: 'چرا ۴۵٪ کدهای AI تست امنیتی را رد می‌کنند و چگونه لایه دفاعی بسازیم؟',
    accent: 'rose',
    durationMinutes: 2,
    visualType: 'ai-security',
    bullets: [
      {
        id: 's5-b1',
        lead: '۴۵٪ مردودی در تست امنیتی + اعتمادبه‌نفس کاذب:',
        text: 'ارزیابی Veracode روی ۱۵۰+ مدل نشان داد ۴۵٪ کدهای AI آسیب‌پذیری OWASP دارند، اما طبق مطالعه Stanford توسعه‌دهندگان با اطمینان کاذب آن‌ها را مرج می‌کنند.',
        highlight: '۴۵٪ کد آسیب‌پذیر',
        sources: [
          { label: 'Veracode 2025/2026', url: 'https://www.veracode.com/blog/genai-code-security-report/' },
          { label: 'مطالعه Stanford', url: 'https://arxiv.org/abs/2211.03622' },
        ],
      },
      {
        id: 's5-b2',
        lead: 'تهدیدات جدید اکوسیستم ایجنت‌ها (OWASP Agentic):',
        text: 'حملات Prompt Injection از طریق مستندات/Issueها، ثبت پکیج‌های توهمی (Slopsquatting) و سوءاستفاده از دسترسی‌های گسترده ایجنت.',
        highlight: 'Slopsquatting & Prompt Injection',
        sources: [
          { label: 'OWASP LLM Top 10', url: 'https://genai.owasp.org/llm-top-10/' },
        ],
      },
      {
        id: 's5-b3',
        lead: 'قانون طلایی تیم‌های پیشرو (Sandboxing & Gatekeeping):',
        text: 'اجرای ایجنت در کانتینر ایزوله بدون دسترسی به Secretهای پروداکشن، اسکن اجباری SAST/SCA در CI و ممنوعیت مرج بدون مالکیت و امضای مهندس انسانی.',
        highlight: 'Zero Merge Without Human Sign-off',
        sources: [
          { label: 'Anthropic Containment', url: 'https://www.anthropic.com/engineering' },
        ],
      },
    ],
    speakerNotes:
      'در امنیت، کد خوش‌خط و تمیز مدل یک تله روانی است. Veracode بیش از ۱۵۰ مدل را تست کرد و دید با اینکه نرخ کامپایل شدن کدها به ۹۵ درصد رسیده، هنوز ۴۵ درصدشان حفره‌های امنیتی مثل SQL Injection یا احراز هویت ناقص دارند. از طرفی تهدیدهای جدیدی مثل Slopsquatting داریم که مهاجمان پکیج‌هایی را که مدل مدام توهم می‌زند در npm و PyPI ثبت می‌کنند و بدافزار می‌گذارند! تجربه شرکت‌هایی مثل آمازون و آنتروپیک روشن است: کانتینر ایجنت باید کاملاً ایزوله باشد (انجام این کار در آنتروپیک پیغام‌های تایید دستی را ۸۴ درصد کم کرد)، Secretها بیرون از محیط ایجنت بمانند و هیچ PRای بدون اسکن خودکار امنیتی و امضای یک مهندس پاسخگو مرج نشود.',
  },
  {
    id: 6,
    actNumber: 3,
    actTitle: 'پرده ۳: آرایش تیمی شرکت‌های دنیا (AI-Native در برابر سنتی)',
    badge: 'AI-Native Org Design',
    title: 'کالبدشکافی تیم‌های AI-Native؛ وقتی git هم گلوگاه می‌شود',
    subtitle: 'سازمان‌های مسطح با چگالی بالای مهندسان ارشد و ناوگان ایجنت‌ها',
    accent: 'cyan',
    durationMinutes: 3,
    visualType: 'ai-native-teams',
    bullets: [
      {
        id: 's6-b1',
        lead: 'پژوهش هاروارد روی ۲ هزار استارتاپ (HBS 26-090):',
        text: 'استارتاپ‌های بومی AI با ۲۵٪ پرسنل کمتر، نیم‌سطح هرم مسطح‌تر، ۱۵٪ مدیر میانی کمتر و ۱۳٪ تمرکز بالاتر روی مهندسان نخبه کار می‌کنند.',
        highlight: '-۲۵٪ پرسنل / -۱۵٪ مدیر میانی',
        sources: [
          { label: 'HBS Working Paper 26-090', url: 'https://www.hbs.edu/ris/Publication%20Files/26-090_96f92aa0-37d9-4789-beaa-5c0cb87a4032.pdf' },
        ],
      },
      {
        id: 's6-b2',
        lead: 'بهره‌وری انفجاری در Cursor و OpenAI:',
        text: 'رسیدن Cursor به ۱ میلیارد دلار ARR با ۳۰۰ نفر ($3.3M درآمد سرانه)؛ تولید ۱ میلیون خط کد توسط تیم ۳ تا ۷ نفره OpenAI در ۵ ماه با ۰ خط کد دستی.',
        highlight: '$3.3M درآمد سرانه در Cursor',
        sources: [
          { label: 'Cursor Metrics', url: 'https://www.reddit.com/r/SaaS/comments/1r9pj7k/cursor_hit_1b_arr_with_300_employees_thats_33m/' },
          { label: 'OpenAI Harness', url: 'https://openai.com/index/harness-engineering/' },
        ],
      },
      {
        id: 's6-b3',
        lead: 'شکستن زیرساخت‌های سنتی زیر بار ایجنت‌ها:',
        text: 'جهش مرج‌های روزانه آنتروپیک از ۲,۵۰۰ به ۳۰,۰۰۰+ و ساخت VCS اختصاصی (Scion) و سیستم auto-land متا (GreenLight) با امتیازدهی ریسک و وتوی ۲۴ ساعته انسان.',
        highlight: '۱۲× مرج روزانه ← بازطراحی VCS',
        sources: [
          { label: 'Anthropic Source Control', url: 'https://www.anthropic.com/research/redesigning-source-control' },
          { label: 'Meta GreenLight / InfoQ', url: 'https://www.infoq.com/news/2026/11/uber-agent-spend-steady/' },
        ],
      },
    ],
    speakerNotes:
      'چطور Cursor با ۳۰۰ نفر به یک میلیارد دلار درآمد سالانه رسید و OpenAI با تیمی زیر ده نفر در پنج ماه یک میلیون خط کد پروداکشن بدون یک خط تایپ دستی بالا آورد؟ پژوهش هاروارد روی دو هزار شرکت نشان داد شرکت‌های AI-Native لایه‌های مدیر میانی و پاس‌کاری تیکت را حذف کرده‌اند و یک مهندس نخبه هدایت ۱۵ تا ۴۰ ایجنت را به عهده می‌گیرد. نکته جالب‌تر این است که در آنتروپیک و OpenAI، وقتی تولید کد ده برابر شد، خودِ Git و صف Merge قفل کرد! آنتروپیک مجبور شد با ۷ مهندس سیستم کنترل نسخه Scion را بسازد و متا سیستم GreenLight را آورد تا تغییرهای کم‌ریسک به‌صورت خودکار مرج شوند. پیام برای ما روشن است: وقتی کد ارزان می‌شود، زیرساخت CI/CD و معماری تیم تعیین می‌کند که برنده می‌شویم یا در صف ریویو گیر می‌کنیم.',
  },
  {
    id: 7,
    actNumber: 3,
    actTitle: 'پرده ۳: آرایش تیمی شرکت‌های دنیا (AI-Native در برابر سنتی)',
    badge: 'The Product Engineer',
    title: 'ظهور عصر مهندس محصول (The Product Engineer Era)',
    subtitle: 'پایان شمارش استوری‌پوینت و Tokenmaxxing؛ تمرکز بر مالکیت انتها به انتها',
    accent: 'indigo',
    durationMinutes: 2,
    visualType: 'product-engineer',
    bullets: [
      {
        id: 's7-b1',
        lead: 'کیس‌استادی Linear (۱۱۸ پرسنل / $2.5B ارزش‌گذاری):',
        text: 'حذف لایه‌های کاغذبازی مدیریت پروژه سنتی و سپردن کشف مسئله تا تحویل محصول به مهندسان دارای درک عمیق محصول.',
        highlight: '$2.5B با ۱۱۸ نفر',
        sources: [
          { label: 'Linear / Karri Saarinen', url: 'https://karrisaarinen.com/posts/sharing-growth-with-the-people-building-linear/' },
        ],
      },
      {
        id: 's7-b2',
        lead: 'تعریف Product Engineer در برابر کدر سنتی:',
        text: 'مالکیت کامل چرخه: گفت‌وگو با کاربر، طراحی تعامل، ارکستریشن ایجنت برای پیاده‌سازی، و پایش متریک‌های واقعی در پروداکشن.',
        highlight: 'End-to-End Ownership',
        sources: [
          { label: 'Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com' },
        ],
      },
      {
        id: 's7-b3',
        lead: 'پیامد بیزنسی به‌جای حجم خروجی (Outcome > Output):',
        text: 'توقف اندازه‌گیری خطوط کد و تعداد PR (که به تولید کد زائد یا Tokenmaxxing می‌انجامد) و تمرکز بر Lead Time to Value و رضایت کاربر.',
        highlight: 'Outcome > Output',
        sources: [
          { label: 'PostHog Handbook', url: 'https://posthog.com' },
        ],
      },
    ],
    speakerNotes:
      'در ساختار سنتی، یک نفر نیاز را می‌نوشت، یک نفر تسک را در جیرا می‌شکست، بک‌اند API می‌زد، فرانت وصل می‌کرد و هیچ‌کس مالک نتیجه نهایی نبود. در شرکت‌هایی مثل Linear و PostHog این دیوارها ریخته و نقشی به نام Product Engineer استاندارد شده است. چون ایجنت بخش سنگین کدنویسی را انجام می‌دهد، یک مهندس می‌تواند با کاربر صحبت کند، مسئله را بفهمد، فیچر را از صفر تا صد بسازد و اثرش را در لاگ‌های پروداکشن ببیند. دیگر افتخار این نیست که روزی هزار خط کد بزنیم؛ معیار جدید این است که چقدر سریع یک مشکل واقعی را برای کاربر حل کردیم.',
  },
  {
    id: 8,
    actNumber: 4,
    actTitle: 'پرده ۴: زلزله در بازار کار جهانی (The Junior Squeeze)',
    badge: 'The Junior Squeeze',
    title: 'زلزله در بازار کار جهانی؛ فشار بی‌سابقه بر جونیورها',
    subtitle: 'نردبان ورود به صنعت نرم‌افزار در حال بازتعریف است',
    accent: 'rose',
    durationMinutes: 2,
    visualType: 'junior-squeeze',
    bullets: [
      {
        id: 's8-b1',
        lead: 'نسبت ۲۰.۸ سنیور به ۱ جونیور در شرکت‌های AI:',
        text: 'در بررسی ۱۱۵ هزار آگهی شغلی ۲۰۲۶ (Landed.jobs)، به ازای هر موقعیت جونیور نزدیک به ۲۱ موقعیت سنیور باز شده است.',
        highlight: '۲۰.۸ سنیور به ۱ جونیور',
        sources: [
          { label: 'گزارش Landed.jobs 2026', url: 'https://www.landed.jobs/reports' },
        ],
      },
      {
        id: 's8-b2',
        lead: 'سقوط انتری‌لول به ۴.۵٪ و افت ۱۹٪ استخدام ۲۲–۲۵ ساله‌ها:',
        text: 'آگهی‌های سطح ورودی به ۴.۵٪ سقوط کرده (Indeed) و پژوهش استنفورد روی داده‌های ADP افت ۱۹٪ اشتغال جوانان ۲۲ تا ۲۵ ساله را در مشاغل در معرض AI ثبت کرده است.',
        highlight: '۴.۵٪ Entry / -۱۹٪ استنفورد',
        sources: [
          { label: 'Indeed Hiring Lab 2026', url: 'https://www.diligentetechnologies.com/insights/ai-job-market/' },
          { label: 'Stanford Digital Economy Lab', url: 'https://just-tech.ssrc.org/articles/cognitive-debt-and-ai-vampires-generative-ai-and-the-new-software-engineering-workplace/' },
        ],
      },
      {
        id: 's8-b3',
        lead: 'افول نقش‌های تک‌بعدی، جهش مهندسان سیستم و FDE:',
        text: 'نصف شدن آگهی‌های صرفاً فرانت‌اند/موبایل در برابر رشد ۱۴۳٪ تقاضا برای AI Engineer در لینکدین و حقوق پایه ۱۷۷ تا ۲۰۰+ هزار دلاری برای مهندسان سیستم.',
        highlight: '+۱۴۳٪ رشد AI Engineer',
        sources: [
          { label: 'LinkedIn Economic Graph', url: 'https://news.linkedin.com/2026/linkedin-data-shows-where-opportunity-is-emerging-as-work-changes' },
          { label: 'Levels.fyi 2026', url: 'https://www.levels.fyi/t/software-engineer' },
        ],
      },
    ],
    speakerNotes:
      'این اسلاید واقعیت تلخ بازار کار جهانی در سال ۲۰۲۶ است که به آن Junior Squeeze می‌گویند. چون تسک‌های ساده مثل ساخت صفحات CRUD و کامپوننت‌های روتین توسط ایجنت انجام می‌شود، شرکت‌ها آگهی‌های سطح ورودی را تا ۴.۵ درصد پایین آورده‌اند و پژوهش استنفورد افت ۱۹ درصدی اشتغال مهندسان ۲۲ تا ۲۵ ساله را نشان می‌دهد. از آن طرف، آگهی‌های صرفاً فرانت‌اند یا موبایل نصف شده اما تقاضا برای کسانی که کل سیستم را می‌فهمند و می‌توانند ایجنت را به زیرساخت وصل کنند (AI & Systems Engineers) بیش از ۱۴۰ درصد رشد کرده است. برای همکاران جونیور تیم ما پیام روشن است: مسیر رشد دیگر حفظ کردن سینتکس نیست؛ یادگیری دیباگ، درک معماری و توانایی توضیح و دفاع از تک‌تک خطوطی است که ایجنت تولید می‌کند.',
  },
  {
    id: 9,
    actNumber: 5,
    actTitle: 'پرده ۵: واقعیت‌های بومی بازار نرم‌افزار ایران (۱۴۰۳ تا ۱۴۰۵)',
    badge: 'Iran Tech Market',
    title: 'بازار نرم‌افزار ایران زیر ذره‌بین (۱۴۰۳ تا ۱۴۰۵)',
    subtitle: 'ضریب نفوذ ۹۶٪ ابزارهای AI در کنار شکاف عمیق اشتغال و فشار معیشتی',
    accent: 'indigo',
    durationMinutes: 3,
    visualType: 'iran-market',
    bullets: [
      {
        id: 's9-b1',
        lead: 'نفوذ ۹۶٪ AI و پیشتازی DeepSeek در ایران:',
        text: 'جهش استفاده از ۸۰٪ به ۹۶٪ و سبقت DeepSeek (با ۲۵٪ سهم) از Cursor (۱۵٪) و Copilot (۱۴٪) به دلیل تحریم‌ناپذیری؛ تولید ۴۰٪ کد در اسنپ‌پی در برابر حداکثر ۲۰٪ در بانک‌ها.',
        highlight: '۹۶٪ نفوذ / ۲۵٪ سهم DeepSeek',
        sources: [
          { label: 'گزارش AI کوئرا ۱۴۰۴', url: 'https://quera.org/developer-survey/result/ai' },
          { label: 'دیجیاتو (Iran AI 2026)', url: 'https://digiato.com/iran-technology-news/artificial-intelligence-at-iran-ai-2026' },
        ],
      },
      {
        id: 's9-b2',
        lead: 'بحران اشتغال جونیورها در ایران:',
        text: '۵۴٪ جامعه توسعه‌دهندگان ایران جونیورند اما فقط ۳۰٪ آن‌ها شاغلند (در برابر اشتغال ۷۰٪ حرفه‌ای‌ها) و ۹۵٪ آگهی‌ها منحصراً سنیور می‌خواهند.',
        highlight: '۳۰٪ اشتغال جونیور / ۹۵٪ تقاضای سنیور',
        sources: [
          { label: 'شرایط شغلی کوئرا ۱۴۰۴', url: 'https://quera.org/developer-survey/result/job' },
        ],
      },
      {
        id: 's9-b3',
        lead: 'رکود استخدامی، فشار حقوقی و خروج استعداد:',
        text: 'افت ۵۳٪ آگهی‌ها در اردیبهشت ۱۴۰۵ (ثبت ۳۱۸ هزار رزومه در یک روز)، درآمد زیر ۲۰ میلیون تومان ۴۳.۵٪ فرانت‌اندها و جهش عدم تمایل به شرکت‌های داخلی از ۱.۴٪ به ۱۱٪.',
        highlight: '-۵۳٪ آگهی / ۴۳.۵٪ زیر ۲۰ م',
        sources: [
          { label: 'دیجیاتو / جاب‌ویژن', url: 'https://digiato.com/iran-technology-news/50-decrease-in-job-opportunities-in-may-1405' },
          { label: 'تحلیل درآمد کوئرا', url: 'https://quera.org/blog/programming-salary-in-iran-and-other-countries/' },
        ],
      },
    ],
    speakerNotes:
      'بیایید نگاه دقیق‌تری به بازار خودمان بیندازیم. خبر خوب این است که برنامه‌نویسان ایران از نظر ابزار عقب نمانده‌اند و ضریب نفوذ AI به ۹۶ درصد رسیده؛ به خاطر تحریم‌ها هم DeepSeek با ۲۵ درصد سهم از کرسر و کوپایلت جلو زده است. اما آمار اشتغال کوئرا و جاب‌ویژن بسیار هشداردهنده است: بیش از نیمی از برنامه‌نویسان کشور جونیور هستند اما فقط ۳۰ درصدشان شغل دارند و ۹۵ درصد شرکت‌ها فقط دنبال سنیورند! در بحران اردیبهشت ۱۴۰۵ هم آگهی‌های جاب‌ویژن نصف شد و بیش از ۴۳ درصد فرانت‌اندها زیر ۲۰ میلیون تومان حقوق می‌گیرند. این یعنی در بازار ایران هم مزیت رقابتی دیگر بلد بودن یک فریم‌ورک ساده نیست؛ شرکت‌ها دنبال کسی هستند که بتواند با AI خروجی چند نفر را تحویل دهد.',
  },
  {
    id: 10,
    actNumber: 5,
    actTitle: 'پرده ۵: واقعیت‌های بومی بازار نرم‌افزار ایران (۱۴۰۳ تا ۱۴۰۵)',
    badge: 'Iran Tech Leaders',
    title: 'صدای رهبران فنی ایران؛ تیم نرم‌افزاری در عصر AI چگونه چیده می‌شود؟',
    subtitle: 'متخصصان و مدیران ایرانی یک حرف مشترک دارند: ابزار عوض می‌شود، مسئله، درک سیستم و وریفیکیشن می‌ماند',
    accent: 'emerald',
    durationMinutes: 3,
    visualType: 'iran-leaders',
    bullets: [
      {
        id: 's10-b1',
        lead: 'اجماع رهبران فنی ایران:',
        text: 'ابراهیم نبیئی (CTO علی‌بابا): «از مسئله شروع کنید نه ابزار.» جادی: «کدر سنتی دیگر نیست؛ گلوگاه فقط وریفیکیشن است.» هومن محمدی: «درک کلان سیستم مرز سنیور و جونیور است.»',
        highlight: 'مسئله > ابزار',
        sources: [
          { label: 'جادی در چارگون', url: 'https://www.youtube.com/watch?v=p3qmeYbKj4s' },
          { label: 'طبقه ۱۶ (اپیزود ۲۰۵)', url: 'https://www.youtube.com/watch?v=iebOpDieh_k' },
        ],
      },
      {
        id: 's10-b2',
        lead: 'فاصله شرکت‌های ایرانی در ساختار است، نه ابزار:',
        text: 'با نفوذ ۹۶٪ ابزارهای AI، اسنپ‌پی ۴۰٪ کد را با AI تولید می‌کند و بانک‌ها حداکثر ۲۰٪؛ تفاوت در فرایند ریویو، حاکمیت داده و چیدمان تیم است.',
        highlight: '۴۰٪ در برابر ۲۰٪',
        sources: [
          { label: 'گزارش AI کوئرا ۱۴۰۴', url: 'https://quera.org/developer-survey/result/ai' },
        ],
      },
      {
        id: 's10-b3',
        lead: 'ساختار پیشنهادی تیم (پاد AI-Native):',
        text: 'پادهای ۳ تا ۵ نفره با سه مالک انسانی: مالک مسئله (Spec و معیار پذیرش)، مالک سیستم (معماری و مرز سرویس‌ها) و وریفایر (تست، ریویو و امنیت)؛ ایجنت‌ها لایه تولید زیر نظر این سه نقش‌اند و جونیورها از مسیر وریفیکیشن رشد می‌کنند.',
        highlight: 'مسئله + سیستم + وریفیکیشن',
        sources: [
          { label: 'طبقه ۱۶ (اپیزود ۲۰۵)', url: 'https://www.youtube.com/watch?v=iebOpDieh_k' },
          { label: 'جادی در چارگون', url: 'https://www.youtube.com/watch?v=p3qmeYbKj4s' },
        ],
      },
    ],
    speakerNotes:
      'بیایید ببینیم متخصصان خود ما چه می‌گویند. ابراهیم نبیئی، CTO علی‌بابا، تأکید می‌کند که از مسئله شروع کنیم نه از ابزار. جادی می‌گوید شغل کدر به معنای سنتی دیگر وجود ندارد و گلوگاه واقعی وریفیکیشن است. هومن محمدی هم می‌گوید سیستم‌ها آن‌قدر پیچیده‌اند که نمی‌شود همه را به مدل داد و درک کلان سیستم است که مهندس واقعی را متمایز می‌کند. داده‌های کوئرا هم همین را تأیید می‌کند: تقریباً همه ابزار دارند، اما اسنپ‌پی ۴۰ درصد کد را با AI می‌سازد و بانک‌ها حداکثر ۲۰ درصد؛ پس فاصله در ساختار تیم و فرایند است نه دسترسی به ابزار. جمع‌بندی ما از این سه حرف یک چیدمان ساده است: هر پاد سه مالک انسانی دارد؛ کسی که مسئله را دقیق تعریف می‌کند، کسی که سیستم را می‌فهمد و کسی که خروجی را راستی‌آزمایی می‌کند. ایجنت‌ها زیر دست این سه نفر کار می‌کنند و جونیورها با وریفیکیشن وارد تیم می‌شوند.',
  },
  {
    id: 11,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: 'Economic Proof',
    title: 'چرا مهندسان واقعی بیکار نمی‌شوند؟ (Jevons و O-Ring)',
    subtitle: 'پاسخ علم اقتصاد به ترس از جایگزینی: ارزان شدن کد، تقاضا را منفجر می‌کند',
    accent: 'emerald',
    durationMinutes: 2,
    visualType: 'jevons-oring',
    bullets: [
      {
        id: 's11-b1',
        lead: 'پارادوکس جوونز (Jevons Paradox) در نرم‌افزار:',
        text: 'ارزان شدن تولید هر خط کد، صدها ایده و نرم‌افزار خاک‌خورده را اقتصادی می‌کند و تقاضای کل را بالا می‌برد؛ مثل رایانش ابری که با ارزان شدن، بازارش به ۴۱۹ میلیارد دلار رسید.',
        highlight: 'ارزان شدن کد ← انفجار تقاضا',
        sources: [
          { label: 'Mike Grouchy', url: 'https://mikegrouchy.com/blog/ai-enabled-software-development-and-jevons-paradox/' },
          { label: 'CIO: Cloud Jevons', url: 'https://www.cio.com/article/247214/cloud-computing-has-its-jevons-moment.html' },
        ],
      },
      {
        id: 's11-b2',
        lead: 'افزایش سهم مهندسان از استخدام غول‌های فناوری:',
        text: 'سهم مهندسان نرم‌افزار از کل استخدام شرکت‌های بزرگ فناوری از ۴۶٪ در ۲۰۱۹ به ۵۵٪ در ۲۰۲۵ رسید و گیت‌هاب رشد ۳ برابری کامیت‌ها (۳۴.۳ میلیارد) را در ۲۰۲۶ ثبت کرد.',
        highlight: '۴۶٪ → ۵۵٪ سهم استخدام',
        sources: [
          { label: 'SignalFire / TechCrunch', url: 'https://techcrunch.com' },
          { label: 'GitHub Octoverse 2026', url: 'https://github.blog/news-insights/octoverse/' },
        ],
      },
      {
        id: 's11-b3',
        lead: 'نظریه O-Ring مایکل کرمر (حق بیمه پایداری):',
        text: 'وقتی AI می‌تواند ۹۵٪ کد را بنویسد اما ۵٪ خطای پنهان کل محصول را نابود می‌کند، ارزش اقتصادی روی حلقه‌های انسانی (معماری، امنیت و قضاوت) متمرکز می‌شود.',
        highlight: 'انسان = حق بیمه O-Ring',
        sources: [
          { label: 'Kremer O-Ring Theory', url: 'https://en.wikipedia.org/wiki/O-ring_theory_of_economic_development' },
        ],
      },
    ],
    speakerNotes:
      'پس سوال اصلی: آیا ما بیکار می‌شویم؟ علم اقتصاد می‌گوید نه — به شرطی که صرفاً تایپیست کد نباشیم. طبق پارادوکس جوونز، هر وقت تولید یک منبع ارزان می‌شود، مصرفش کم نمی‌شود بلکه منفجر می‌شود؛ دقیقاً مثل نور مصنوعی که ۱۲ هزار برابر ارزان شد و مصرفش ۳۷ هزار برابر بالا رفت، یا رایانش ابری. در نرم‌افزار هم وقتی ساخت نرم‌افزار ارزان شود، کسب‌وکارهایی که قبلاً توان ساخت سیستم نداشتند وارد میدان می‌شوند. از طرف دیگر، طبق نظریه O-Ring مایکل کرمر، در یک سیستم پیچیده اگر یک واشر خراب باشد کل فضاپیما منفجر می‌شود؛ بنابراین با ماشینی شدن ۹۵ درصد کدنویسی، شرکت‌ها حاضرند پول بیشتری به مهندسانی بدهند که آن ۵ درصد حیاتی معماری، امنیت و پایداری را تضمین می‌کنند.',
  },
  {
    id: 12,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: 'Agentic CI/CD',
    title: 'مهندسی ورک‌فلو؛ ساخت CI/CD نوین با MCP و Agent Skills',
    subtitle: 'گذار از چت دستی در پنجره IDE به طراحی «کارخانه خودکار تولید کد»',
    accent: 'cyan',
    durationMinutes: 3,
    visualType: 'agentic-cicd',
    bullets: [
      {
        id: 's12-b1',
        lead: 'مخازن دارای فایل تنظیمات ایجنت ۸ برابر فعال‌ترند:',
        text: 'داده‌های GitHub Octoverse 2026 نشان می‌دهد ریپازیتوری‌های جدید دارای فایل کانفیگ ایجنت (مثل AGENTS.md) ۸ برابر بیشتر کامیت ثبت کرده‌اند.',
        highlight: '۸× بهره‌وری با کانفیگ ایجنت',
        sources: [
          { label: 'GitHub Octoverse 2026', url: 'https://github.blog/news-insights/octoverse/' },
        ],
      },
      {
        id: 's12-b2',
        lead: 'اتصال استاندارد با MCP (Model Context Protocol):',
        text: 'اتصال مستقیم و فقط‌خواندنی ایجنت به اسکیمای دیتابیس، لاگ‌های Sentry، گیت و مستندات تیم بدون کپی‌پیست دستی کانتکست.',
        highlight: 'MCP = USB-C ایجنت‌ها',
        sources: [
          { label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io' },
        ],
      },
      {
        id: 's12-b3',
        lead: 'کد کردن دانش تیم با Agent Skills و پلاگین‌ها:',
        text: 'تبدیل استانداردهای معماری، الگوی Migration و چک‌لیست کدریویو تیم به Skillهای نسخه‌بندی‌شده کنار کد، به‌همراه Hookهای اجباری تست و لِینت.',
        highlight: 'Agent Skills & Hooks',
        sources: [
          { label: 'Agent Skills Spec', url: 'https://agentskills.io' },
          { label: 'AGENTS.md', url: 'https://agents.md' },
        ],
      },
      {
        id: 's12-b4',
        lead: 'قانون طلایی بهبود مداوم ورک‌فلو:',
        text: 'هر بار که ایجنت یک اشتباه را دو بار تکرار کرد، به‌جای پرامپت طولانی‌تر، آن را تبدیل به یک قاعده در AGENTS.md، یک Skill یا یک تست CI کنید.',
        highlight: 'Build the Factory',
        sources: [
          { label: 'Martin Fowler: Harness', url: 'https://martinfowler.com/articles/harness-engineering.html' },
        ],
      },
    ],
    speakerNotes:
      'این اسلاید قلب تغییر روش کار روزمره ماست. خیلی از ما هنوز مثل سال ۲۰۲۳ با هوش مصنوعی چت می‌کنیم؛ یعنی لاگ را کپی می‌کنیم و توی چت می‌اندازیم. اما مهندسان مدرن دارند به جای پرامپت زدن موردی، «کارخانه تولید کد» یا همان Agentic CI/CD می‌سازند. چطور؟ با سه ابزار استاندارد: اول MCP که مثل پورت USB-C ایجنت را به اسکیمای دیتابیس، خطاهای Sentry و ریپو وصل می‌کند. دوم AGENTS.md و پوشه Agent Skills داخل خودِ ریپو؛ مثلاً یک Skill می‌نویسیم که دقیقاً استاندارد تیم ما برای نوشتن API جدید در جنگو یا تست‌نویسی را دارد (OpenAI با کوتاه کردن AGENTS.md به ۱۰۰ خط و ساختاردهی Skillها بهره‌وری ایجنت‌هایش را چند برابر کرد). و سوم، Hookهای خودکار در گیت و CI که قبل از مرج، تست و لِینت را اجبار می‌کنند. قانون طلایی این است: هر اشتباه تکراری ایجنت باید تبدیل به یک Skill یا گاردریل در ریپو شود.',
  },
  {
    id: 13,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: '2026 Retrospective',
    title: 'کارنامه پایان ۲۰۲۶؛ واقعیت اجرای AI در شرکت‌های بزرگ',
    subtitle: 'استفاده از ابزار همگانی شد، اما فقط اقلیتی به ارزش مالی و تحول واقعی رسیدند',
    accent: 'indigo',
    durationMinutes: 3,
    visualType: 'maturity-funnel',
    bullets: [
      {
        id: 's13-b1',
        lead: 'شکاف عمیق پایلوت تا پروداکشن (MIT IDE & McKinsey 2026):',
        text: 'نزدیک به ۹۰٪ شرکت‌ها از AI استفاده می‌کنند، اما طبق ممیزی MIT روی ۵۱۰ شرکت S&P 500 فقط ۱۱٪ ادغام عمیق دارند و در گزارش McKinsey تنها ۶٪ به اثر مالی (EBIT ≥5%) رسیده‌اند.',
        highlight: '۱۱٪ ادغام عمیق / ۶٪ اثر EBIT',
        sources: [
          { label: 'MIT IDE Nov 2026', url: 'https://ide.mit.edu/insights/ai-adoption-2026/' },
          { label: 'McKinsey State of AI 2026', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai' },
        ],
      },
      {
        id: 's13-b2',
        lead: 'سریع‌تر کار کردن ≠ تحول واقعی (Deloitte Nov 2026):',
        text: 'در پیمایش ۳,۵۰۰ مدیر ارشد، ۸۱٪ از سرعت بیشتر گفتند اما فقط ۲۵٪ کسب‌وکار را متحول کردند و تنها ۱۵٪ نقش‌ها و فرآیندهای تصمیم‌گیری را بازطراحی کردند.',
        highlight: '۸۱٪ سرعت / فقط ۱۵٪ بازطراحی شغل',
        sources: [
          { label: 'Deloitte State of AI 2026', url: 'https://www.deloitte.com/nl/en/about/press-room/the-state-of-ai-in-the-enterprise-2026.html' },
        ],
      },
      {
        id: 's13-b3',
        lead: 'هشدار گارتنر و انفجار هزینه کنترل‌نشده:',
        text: 'بیش از ۴۰٪ PRهای گیت‌هاب تا سپتامبر ۲۰۲۶ توسط ایجنت آغاز شدند، اما به دلیل نبود حکمرانی و کنترل هزینه (مثل تمام شدن بودجه سالانه Uber در ۴ ماه)، Gartner لغو >۴۰٪ پروژه‌های ایجنتی را تا پایان ۲۰۲۷ پیش‌بینی می‌کند.',
        highlight: 'لغو >۴۰٪ پروژه‌های Agentic',
        sources: [
          { label: 'Gartner Hype Cycle 2026', url: 'https://www.gartner.com/en/articles/hype-cycle-for-artificial-intelligence' },
          { label: 'Inc: Uber AI Budget', url: 'https://www.inc.com/lucia-auerbach/uber-blew-through-2026-ai-budget-in-four-months-now-it-is-capping-employee-use/91355199' },
        ],
      },
    ],
    speakerNotes:
      'اگر بخواهیم کارنامه پایان ۲۰۲۶ شرکت‌های بزرگ دنیا را در یک جمله خلاصه کنیم: «تقریباً همه لایسنس خریدند، اما فقط ۱۱ درصدشان واقعاً متحول شدند.» ممیزی دانشگاه MIT روی گزارش‌های رسمی ۵۱۰ شرکت بزرگ و نظرسنجی مک‌کینزی و دیلویت در پاییز ۲۰۲۶ نشان داد شرکت‌هایی که فقط ابزار را روی همان فرآیند قدیمی نصب کردند، به بن‌بست خوردند؛ نمونه بارزش Uber بود که کل بودجه سالانه AI خود را در ۴ ماه تمام کرد و مجبور شد سقف ۱۵۰۰ دلار در ماه برای هر مهندس بگذارد! گارتنر هشدار داده که تا پایان ۲۰۲۷ بیش از ۴۰ درصد پروژه‌های ایجنتی به خاطر نداشتن کنترل کیفیت و ROI مبهم متوقف می‌شوند. برنده‌های ۲۰۲۶ شرکت‌هایی بودند که به‌جای خرید ابزار بیشتر، فرآیند کار و ریویو را بازطراحی کردند.',
  },
  {
    id: 14,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: 'Workforce Voice 2026',
    title: 'حال‌وهوای مهندسان در ۲۰۲۶؛ به روایت لینکدین و نظرسنجی‌ها',
    subtitle: 'پاداش دستمزدی بالا برای معماران AI در کنار خستگی شناختی نظارت بر ایجنت‌ها',
    accent: 'rose',
    durationMinutes: 2,
    visualType: 'workforce-split',
    bullets: [
      {
        id: 's14-b1',
        lead: 'سقوط پرامپت‌نویسی ساده، جهش ساخت عملی (Workday & LinkedIn):',
        text: 'تقاضا برای پرامپت‌نویسی ساده در ۲۰۲۶ با افت ۲۵٪ روبه‌رو شد، در حالی که استخدام برای اتوماسیون ورک‌فلو ۵۱٪ و مهارت AI Literacy در لینکدین ۶۵٪ رشد کرد.',
        highlight: '-۲۵٪ پرامپت ساده / +۵۱٪ اتوماسیون',
        sources: [
          { label: 'Workday Global Report 2026', url: 'https://investor.workday.com/news-and-events/press-releases/news-details/2026/Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them/default.aspx' },
          { label: 'LinkedIn Economic Graph', url: 'https://news.linkedin.com/2026/linkedin-data-shows-where-opportunity-is-emerging-as-work-changes' },
        ],
      },
      {
        id: 's14-b2',
        lead: 'پاداش دستمزدی ۶۲٪ و ارزش مهارت‌های انسانی:',
        text: 'میانگین جهانی پاداش دستمزد مهارت AI به ۶۲٪ رسید (PwC) و در مهندسی نرم‌افزار بیشترین رشد سهم Staff Engineerها (+۱۸.۷٪) بود؛ کنترل کیفیت AI (۵۰٪) و تفکر انتقادی (۴۶٪) رتبه اول مهارت‌ها شدند.',
        highlight: '+۶۲٪ پاداش دستمزدی مهارت AI',
        sources: [
          { label: 'PwC AI Jobs Barometer', url: 'https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html' },
          { label: 'Microsoft Work Trend Index', url: 'https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization' },
        ],
      },
      {
        id: 's14-b3',
        lead: 'پدیده «AI Brain Fry» و بحران اعتماد به خروجی ماشین:',
        text: 'طبق مطالعه BCG/HBR، اگرچه سپردن کار روتین فرسودگی را ۱۵٪ کم می‌کند، نظارت مداوم روی ایجنت‌ها در ۱۷٪ مهندسان «مه ذهنی» و ۳۹٪ خطای بیشتر ایجاد کرده و تنها ۶.۶٪ به تصمیم‌های مهم AI اعتماد دارند.',
        highlight: '۱۷٪ AI Brain Fry در مهندسان',
        sources: [
          { label: 'BCG / HBR Brain Fry', url: 'https://www.bcg.com/news/5march2026-when-using-ai-leads-brain-fry' },
          { label: 'Stack Overflow 2026', url: 'https://survey.stackoverflow.co/2026' },
        ],
      },
    ],
    speakerNotes:
      'حالا بیایید از زاویه خودِ برنامه‌نویس‌ها در لینکدین و نظرسنجی بزرگ استک‌اورفلو (با ۳۰ هزار شرکت‌کننده) نگاه کنیم. داده‌ها یک دوقطبی جالب نشان می‌دهند: از یک طرف کسانی که معماری سیستم و ارکستریشن ایجنت بلدند بالاترین رشد حقوق (تا ۶۲ درصد پاداش مهارتی در گزارش PwC) را گرفته‌اند و پرامپت‌نویسی خام دیگر ارزشی ندارد. از طرف دیگر، هاروارد و BCG پدیده‌ای به نام AI Brain Fry را شناسایی کردند: وقتی یک برنامه‌نویس همزمان ۴ ایجنت را ران می‌کند و باید مدام کدهایی را که کامل به آن‌ها اعتماد ندارد ریویو کند، دچار فرسودگی شناختی شدید می‌شود و خطاهایش ۳۹ درصد بالا می‌رود! راه‌حل این خستگی، ریویوی دستی بیشتر نیست؛ خودکار کردن تست و گیت‌های کنترل کیفیت است.',
  },
  {
    id: 15,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: '2027 Roadmap',
    title: 'چشم‌انداز ۲۰۲۷؛ نقشه راه غول‌های تکنولوژی برای سال آینده',
    subtitle: 'گذار از آزمایش‌های پراکنده به مهارگرهای حلقه بسته، هویت ایجنت و معماری چندمدلی',
    accent: 'cyan',
    durationMinutes: 2,
    visualType: 'roadmap-2027',
    bullets: [
      {
        id: 's15-b1',
        lead: '۱. مهندسی مهارگر و کانتکست (Agent = Model + Harness):',
        text: 'پیش‌بینی Forrester برای ۲۰۲۷: مهارگرها (نه مدل‌ها) ۷۵٪ انتخاب‌های پلتفرم را تعیین می‌کنند و Gartner برای لایه کانتکست معنایی تا ۸۰٪ دقت بیشتر و ۶۰٪ هزینه کمتر پیش‌بینی می‌کند.',
        highlight: 'Harness مهم‌تر از مدل',
        sources: [
          { label: 'Gartner 2027 Trends', url: 'https://www.gartner.com/en/newsroom/press-releases/2026-10-20-gartner-identifies-the-top-strategic-technology-trends-for-2027' },
          { label: 'Forrester 2027', url: 'https://www.forrester.com/blogs/predictions-2027-disruption-unleashed/' },
        ],
      },
      {
        id: 's15-b2',
        lead: '۲. هویت مستقل و امنیت زمان اجرا (AI Agent Identity):',
        text: 'با نسبت ۸۲ به ۱ هویت‌های غیرانسانی به انسان (CyberArk) و پیش‌بینی Gartner مبنی بر منشأ گرفتن ۲۵٪ نفوذها از دسترسی ایجنت تا ۲۰۲۸، هر ایجنت هویت و مجوز محدود و لحظه‌ای می‌گیرد.',
        highlight: 'هویت و Sandbox اختصاصی ایجنت',
        sources: [
          { label: 'NIST Agent Standards', url: 'https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure' },
          { label: 'Vorlon CISO Report', url: 'https://vorlon.io/resources/vorlon-agentic-ecosystem-security-gap-2026-ciso-report' },
        ],
      },
      {
        id: 's15-b3',
        lead: '۳. معماری چندمدلی و حاکمیت تکنولوژیک (Multi-Model):',
        text: 'بیش از ۷۰٪ سازمان‌ها از ۳+ مدل استفاده می‌کنند (Datadog) تا با مسیریابی هوشمند هزینه توکن را ۶۰–۸۰٪ کم کنند و در برابر قطعی یا تحریم روی یک سرویس‌دهنده قفل نشوند.',
        highlight: 'تنوع مدل + خروج از Lock-in',
        sources: [
          { label: 'Datadog State of AI', url: 'https://www.datadoghq.com/state-of-ai-engineering/' },
          { label: 'Werner Vogels 2027', url: 'https://www.allthingsdistributed.com/2026/11/tech-predictions-for-2027-and-beyond.html' },
        ],
      },
      {
        id: 's15-b4',
        lead: '۴. ارزیابی مبتنی بر خروجی در CI/CD (Outcome Evals):',
        text: 'در ۲۰۲۷ ارزیابی خودکار خروجی‌های ایجنت روی تغییر واقعی دیتابیس و API (نه شباهت متنی) به گیت استاندارد Build و دپلو تبدیل می‌شود.',
        highlight: 'Eval به‌عنوان گیت انتشار',
        sources: [
          { label: 'Forrester Software Dev 2027', url: 'https://www.forrester.com/blogs/predictions-2027-software-development/' },
          { label: 'LangChain State of Agents', url: 'https://www.langchain.com/state-of-agent-engineering' },
        ],
      },
    ],
    speakerNotes:
      'با جمع‌بندی گزارش‌های پاییز ۲۰۲۶ گارتنر، فارستر و پیش‌بینی‌های سال ۲۰۲۷ وارنر ووگلز (CTO آمازون)، مسیر سال آینده کاملاً روشن است. دوره آزمایش تمام شده و سال ۲۰۲۷ سال «کنترل و مهندسی سیستم» است: اول، تمرکز از خود مدل به «مهارگر» (Harness) و کانتکست دقیق منتقل می‌شود. دوم، ایجنت‌ها دیگر با توکن ادمین نمی‌چرخند و هویت و دسترسی حداقلی می‌گیرند. سوم، معماری چندمدلی و حاکمیت داده (Sovereignty) برای فرار از قفل شدن روی یک سرویس‌دهنده استاندارد می‌شود (نکته‌ای که برای ما در ایران حیاتی است). و چهارم، تست‌های ارزیابی خروجی وارد قلب CI/CD می‌شوند.',
  },
  {
    id: 16,
    actNumber: 6,
    actTitle: 'پرده ۶: آینده شغلی، متدهای توسعه نوین و جمع‌بندی برای تیم ما',
    badge: 'Saturday Action Plan',
    title: 'سه تصمیم و اقدام عملیاتی برای تیم ما از همین شنبه',
    subtitle: 'Specification ← Agentic Execution ← Automated Guardrails',
    accent: 'emerald',
    durationMinutes: 3,
    visualType: 'action-plan',
    bullets: [
      {
        id: 's16-b1',
        lead: '۱. توسعه مشخصه‌محور (Spec-Driven) + مخزن Skill تیمی:',
        text: 'نوشتن Spec دقیق و تست پذیرش پیش از کدنویسی ایجنت، و ساخت فایل‌های استاندارد AGENTS.md، کانفیگ MCP و Skillهای مشترک در ریپوهای تیم.',
        highlight: 'Spec-Driven + Shared Skills',
        sources: [
          { label: 'Hoola Hoop CTO Framework', url: 'https://hoolahoop.io' },
          { label: 'AGENTS.md', url: 'https://agents.md' },
        ],
      },
      {
        id: 's16-b2',
        lead: '۲. پذیرش مالکیت خروجی (Task Executor → System Owner):',
        text: 'پایان فرهنگ پاس‌کاری تیکت‌های خرد و حرکت به سمت مالکیت کامل یک فیچر با روحیه Product Engineer از درک مسئله تا مانیتورینگ پروداکشن.',
        highlight: 'Outcome Ownership',
        sources: [
          { label: 'Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com' },
        ],
      },
      {
        id: 's16-b3',
        lead: '۳. گاردریل‌های سخت‌گیرانه CI/CD + تمرین بقا:',
        text: 'الزامی کردن لینتر، تایپ‌چکینگ، اسکن امنیتی SAST/Secret، ممنوعیت تضعیف تست‌ها توسط ایجنت، و برگزاری یک تمرین قطع دسترسی خارجی برای سنجش آمادگی آفلاین.',
        highlight: 'Automated Guardrails',
        sources: [
          { label: 'Linear Method', url: 'https://linear.app' },
        ],
      },
    ],
    speakerNotes:
      'برای جمع‌بندی، بیایید ببینیم از همین شنبه در تیم خودمان چه تغییری ایجاد می‌کنیم. سه تصمیم شفاف و بدون پیچیدگی داریم: اول، کد زدن بدون Spec و معیار تست ممنوع؛ همچنین استانداردهای کدنویسی و معماری خودمان را در قالب AGENTS.md، یک کانفیگ MCP امن و چند Skill کاربردی در ریپو نسخه‌بندی می‌کنیم تا اشتباهات ایجنت تکرار نشود. دوم، هر کدام از ما با روحیه Product Engineer مالک حل کامل مسئله کاربر شویم نه صرفاً بستن یک ساب‌تیکت در جیرا. و سوم، گاردریل‌های CI/CD را سفت‌تر کنیم — تایپ‌چک، اسکن امنیتی و قفل کردن تست‌ها — و یک روز هم تمرین قطع دسترسی خارجی بگذاریم تا مطمئن شویم زیرساخت تیم ما واقعاً مقاوم است. سرعت بدون قضاوت فقط بدهی فنی می‌سازد، اما قضاوت مهندسی مسلح به AI معجزه می‌کند. ممنون از همگی؛ بریم سراغ بحث و پرسش‌وپاسخ!',
  },
]
