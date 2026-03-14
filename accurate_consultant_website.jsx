export default function AccurateConsultantWebsite() {
  const services = [
    "Income Tax Return Filing",
    "GST Registration",
    "GST Return Filing",
    "Accounting & Bookkeeping",
    "TDS / TCS Compliance",
    "Project Reports",
    "Internal Audit",
    "Tax Notes & Resources",
  ];

  const resources = [
    {
      title: "Income Tax Return Filing",
      desc: "Fast and accurate ITR filing support for salaried, business owners, and professionals.",
    },
    {
      title: "GST Registration & Returns",
      desc: "End-to-end GST registration, monthly/quarterly return filing, and compliance support.",
    },
    {
      title: "Accounting Services",
      desc: "Reliable bookkeeping, ledger maintenance, financial statements, and business accounting.",
    },
    {
      title: "Project Reports",
      desc: "Professional project reports and financial documents for business planning and loan purposes.",
    },
  ];

  const notes = [
    "Income Tax Notes",
    "GST Notes",
    "TDS / TCS Rate Charts",
    "Compliance Updates",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-blue-400">ACCURATE CONSULTANT</h1>
            <p className="text-xs text-slate-300">Precision. Compliance. Growth.</p>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-200 md:flex">
            <a href="#home" className="hover:text-blue-400">Home</a>
            <a href="#about" className="hover:text-blue-400">About</a>
            <a href="#services" className="hover:text-blue-400">Services</a>
            <a href="#resources" className="hover:text-blue-400">Resources</a>
            <a href="#upload" className="hover:text-blue-400">Upload</a>
            <a href="#contact" className="hover:text-blue-400">Contact</a>
          </nav>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <p className="mb-3 inline-block w-fit rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
              Trusted Tax & Compliance Partner
            </p>
            <h2 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
              Professional Tax, GST, Accounting & Audit Services
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              Accurate Consultant helps individuals, traders, service businesses, and professionals with income tax return filing, GST compliance, accounting, project reports, and internal audit services.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-400">
                Book Consultation
              </a>
              <a href="#upload" className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-blue-400 hover:text-blue-300">
                Upload Documents
              </a>
            </div>
            <div className="mt-8 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Income Tax</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">GST & TDS</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">Audit & Reports</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-xl rounded-[2rem] border border-blue-400/20 bg-white/5 p-8 shadow-2xl shadow-blue-900/20 backdrop-blur">
              <div className="rounded-[1.5rem] border border-white/10 bg-slate-900 p-8 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-blue-400 text-3xl text-blue-300">
                  ✓
                </div>
                <h3 className="text-3xl font-bold text-blue-300">ACCURATE CONSULTANT</h3>
                <p className="mt-3 text-lg text-slate-300">Precision. Compliance. Growth.</p>
                <div className="mx-auto mt-6 h-px w-full bg-white/10" />
                <p className="mt-6 text-base text-slate-300">Income Tax | GST | TDS | Audit | Compliance</p>
                <p className="mt-4 text-slate-400">Bhavnagar, Gujarat</p>
                <p className="mt-2 text-slate-400">+91 77779 51122</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">About Us</p>
            <h3 className="text-3xl font-bold md:text-4xl">Accurate financial guidance for individuals and businesses</h3>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-300">
              Accurate Consultant is a professional consultancy firm focused on tax compliance, GST services, accounting, and audit support. We help clients manage statutory work efficiently with clear guidance, timely filing, and practical financial support.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Our Services</p>
              <h3 className="text-3xl font-bold md:text-4xl">Everything your clients need in one place</h3>
            </div>
            <p className="max-w-2xl text-slate-300">
              A clean service structure that makes it easy for visitors to understand what Accurate Consultant offers.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div key={service} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:border-blue-400/40">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-xl text-blue-300">✓</div>
                <h4 className="text-lg font-semibold text-white">{service}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Resources</p>
          <h3 className="text-3xl font-bold md:text-4xl">Helpful knowledge section for tax and compliance</h3>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {resources.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-8">
              <h4 className="text-2xl font-semibold text-white">{item.title}</h4>
              <p className="mt-3 leading-7 text-slate-300">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-[1.5rem] border border-blue-400/20 bg-blue-500/10 p-8">
          <h4 className="text-2xl font-semibold text-white">Tax Notes & Downloads</h4>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {notes.map((note) => (
              <div key={note} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200">{note}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="upload" className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Upload Documents</p>
            <h3 className="text-3xl font-bold md:text-4xl">Simple client intake form</h3>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8">
              <div className="grid gap-4">
                <input placeholder="Full Name" className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <input placeholder="Mobile Number" className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <input placeholder="Email Address" className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <input placeholder="PAN Number" className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500" />
                <select className="rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none">
                  <option>Select Service</option>
                  <option>ITR Filing</option>
                  <option>GST Registration</option>
                  <option>GST Return Filing</option>
                  <option>Accounting</option>
                  <option>Project Report</option>
                </select>
                <input type="file" className="rounded-xl border border-dashed border-white/20 bg-slate-950 px-4 py-3 text-slate-400" />
                <button className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-400">Submit Documents</button>
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950 p-8">
              <h4 className="text-2xl font-semibold text-white">Accepted Documents</h4>
              <ul className="mt-6 space-y-4 text-slate-300">
                <li>PAN Card</li>
                <li>Aadhaar Card</li>
                <li>Form 16 / Salary Details</li>
                <li>Bank Statement</li>
                <li>GST Certificate</li>
                <li>Purchase / Sales Data</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">Contact</p>
            <h3 className="text-3xl font-bold md:text-4xl">Let’s build trust with a strong online presence</h3>
            <p className="mt-6 max-w-xl leading-8 text-slate-300">
              Connect with Accurate Consultant for ITR filing, GST registration, returns, accounting services, project reports, and internal audit support.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-8 text-slate-300">
            <p><span className="font-semibold text-white">Business Name:</span> Accurate Consultant</p>
            <p className="mt-4"><span className="font-semibold text-white">Phone:</span> +91 77779 51122</p>
            <p className="mt-4"><span className="font-semibold text-white">Location:</span> Bhavnagar, Gujarat</p>
            <p className="mt-4"><span className="font-semibold text-white">Services:</span> Income Tax, GST, Accounting, Audit, Compliance</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Accurate Consultant. All rights reserved.</p>
          <p>Built for trust, compliance, and growth.</p>
        </div>
      </footer>
    </div>
  );
}
