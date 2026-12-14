const modules = [
  {
    number: "01",
    title: "فروشگاه‌ساز نمارا",
    description: "فروشگاه مستقل خودت را بساز، محصولاتت را مدیریت کن و بدون کدنویسی توسعه بده.",
    href: "#core",
    label: "Nemara Core",
  },
  {
    number: "02",
    title: "بازار قالب‌ها",
    description: "قالب مناسب کسب‌وکارت را ببین، مقایسه کن، بخر و روی فروشگاهت نصب کن.",
    href: "#themes",
    label: "Nemara Themes",
  },
  {
    number: "03",
    title: "مرکز سازندگان",
    description: "قالب طراحی کن، برای بررسی بفرست، بفروش و درآمدت را شفاف دنبال کن.",
    href: "#creators",
    label: "Creator Hub",
  },
];

const steps = [
  ["01", "حوزه کسب‌وکارت را انتخاب کن"],
  ["02", "قالب مناسب را پیش‌نمایش بگیر"],
  ["03", "فروشگاهت را بساز و شخصی‌سازی کن"],
  ["04", "محصولاتت را منتشر و فروش را شروع کن"],
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="Nemara home">
          <span className="brand-mark">N</span>
          <span>NEMARA</span>
        </a>
        <nav className="nav-links" aria-label="ناوبری اصلی">
          <a href="#core">فروشگاه‌ساز</a>
          <a href="#themes">قالب‌ها</a>
          <a href="#creators">برای طراحان</a>
          <a href="#how">راهنما</a>
        </nav>
        <div className="nav-actions">
          <a className="login-link" href="#login">ورود</a>
          <a className="button button-small" href="#start">ساخت فروشگاه</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i /> اکوسیستم یکپارچه تجارت آنلاین</span>
          <h1>فروشگاهت را بساز.<br /><em>با سبک خودت</em> بفروش.</h1>
          <p>
            نمارا همه‌چیز را برای شروع و رشد فروش آنلاین کنار هم می‌آورد؛
            از ساخت فروشگاه و انتخاب قالب تا مدیریت سفارش‌ها و توسعه کسب‌وکار.
          </p>
          <div className="hero-actions" id="start">
            <a className="button" href="#core">ساخت فروشگاه من <span>←</span></a>
            <a className="text-link" href="#themes">مشاهده قالب‌ها <span>↗</span></a>
          </div>
          <div className="hero-proof">
            <span className="proof-dot" />
            <span>یک زیرساخت، چندین امکان برای رشد کسب‌وکار</span>
          </div>
        </div>
        <div className="hero-art" aria-label="پیش‌نمایش مفهومی پنل نمارا">
          <div className="art-glow" />
          <div className="mock-window">
            <div className="mock-head">
              <span className="mock-dots"><b /><b /><b /></span>
              <span>داشبورد فروشگاه</span>
              <span className="mock-avatar">ن</span>
            </div>
            <div className="mock-body">
              <aside className="mock-side">
                <strong>N.</strong>
                <span className="side-active">▦</span><span>▤</span><span>◫</span><span>◷</span><span>⚙</span>
              </aside>
              <div className="mock-content">
                <div className="mock-welcome"><small>پنل مدیریت نمارا</small><strong>سلام، به فروشگاهت خوش اومدی</strong></div>
                <div className="mock-stats">
                  <div><small>فروش امروز</small><b>۱۲,۸۵۰,۰۰۰</b><i>تومان</i></div>
                  <div><small>سفارش‌ها</small><b>۲۴</b><i>این ماه</i></div>
                </div>
                <div className="mock-chart"><div className="chart-label">روند فروش</div><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
                <div className="mock-products"><span /><span /><span /></div>
              </div>
            </div>
          </div>
          <div className="floating-tag"><span>✦</span> قالب‌های آماده و حرفه‌ای</div>
          <div className="floating-card"><small>همه‌چیز یک‌جا</small><b>از ایده تا فروش</b></div>
        </div>
      </section>

      <section className="trust-strip">
        <span>یک پلتفرم برای تمام مسیر فروش آنلاین</span>
        <div><b>STORE BUILDER</b><b>THEME MARKETPLACE</b><b>CREATOR ECONOMY</b></div>
      </section>

      <section className="section modules" id="core">
        <div className="section-heading">
          <span className="eyebrow">اکوسیستم نمارا</span>
          <h2>ابزارهای درست، <em>در یک خانه</em></h2>
          <p>هر بخش یک وظیفه مشخص دارد؛ همه بخش‌ها با یک حساب و زیرساخت مشترک کار می‌کنند.</p>
        </div>
        <div className="module-grid">
          {modules.map((item) => (
            <article className="module-card" key={item.number} id={item.href.slice(1)}>
              <div className="module-top"><span>{item.number}</span><span>↗</span></div>
              <small>{item.label}</small>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="#how">بیشتر بدانید <span>←</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="how-section" id="how">
        <div className="how-intro">
          <span className="eyebrow">شروع ساده است</span>
          <h2>چهار قدم تا<br /><em>فروشگاه خودت</em></h2>
          <p>قرار نیست از صفر طراحی کنی. مسیر شروع را کوتاه و روشن کرده‌ایم.</p>
        </div>
        <div className="steps">
          {steps.map(([number, label]) => (
            <div className="step" key={number}><span>{number}</span><b>{label}</b><i>↙</i></div>
          ))}
        </div>
      </section>

      <section className="creator-band" id="creators">
        <div><span className="eyebrow">برای طراحان و توسعه‌دهندگان</span><h2>مهارتت را به <em>درآمد</em> تبدیل کن.</h2><p>قالب بساز، منتشر کن و از فروش آن در بازار نمارا سهم بگیر.</p></div>
        <a className="button button-light" href="#login">ورود به مرکز سازندگان <span>←</span></a>
      </section>

      <footer className="footer" id="login">
        <a className="brand" href="#"><span className="brand-mark">N</span><span>NEMARA</span></a>
        <span>© نمارا — زیرساخت رشد فروش آنلاین</span>
        <span>ساخته‌شده برای کسب‌وکارهای مستقل</span>
      </footer>
    </main>
  );
}
