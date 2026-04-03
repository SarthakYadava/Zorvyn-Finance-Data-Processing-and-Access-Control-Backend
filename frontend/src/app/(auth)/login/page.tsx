import { LoginForm } from '@/components/auth/LoginForm';

const demoAccounts = [
  { role: 'Admin', email: 'admin@example.com', password: 'admin123' },
  { role: 'Analyst', email: 'analyst@example.com', password: 'analyst123' },
  { role: 'Viewer', email: 'viewer@example.com', password: 'viewer123' },
];

const roleCapabilities = [
  {
    role: 'Admin',
    description: 'Full control over records, dashboard data, and demo reset.',
    abilities: 'View analytics, manage transactions, and restore seeded data.',
  },
  {
    role: 'Analyst',
    description: 'Read-only access to transaction data and deeper insights.',
    abilities: 'View summaries, trends, category breakdowns, and transaction history.',
  },
  {
    role: 'Viewer',
    description: 'Limited dashboard access for a simple executive snapshot.',
    abilities: 'See top-level summary and recent activity only.',
  },
];

export default function LoginPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#09111f] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid min-h-[calc(100vh-4rem)] items-center gap-8 rounded-[2.5rem] border border-slate-800/80 bg-slate-950/60 p-5 shadow-[0_20px_80px_-32px_rgba(8,15,30,0.92)] backdrop-blur md:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
        <section className="rounded-[2rem] border border-slate-800/60 bg-slate-950/18 p-6 md:p-8 lg:p-10">
          <div className="inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-lg shadow-blue-500/30">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 19h16M4 15l4-6 4 3 4-8 4 11" />
              </svg>
            </div>
            Zorvyn Finance Dashboard
          </div>

          <div className="mt-8 max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Finance oversight that makes your backend feel complete.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Review role-aware access, inspect live summaries, and manage records from a
              frontend that supports the backend work instead of distracting from it.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Access Model</p>
              <p className="mt-2 text-sm text-slate-200">Viewer, Analyst, and Admin journeys stay clearly separated.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Dashboard</p>
              <p className="mt-2 text-sm text-slate-200">KPIs, category mix, trend charts, and recent activity in one flow.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Records</p>
              <p className="mt-2 text-sm text-slate-200">Create, edit, search, filter, and soft-delete transactions cleanly.</p>
            </div>
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-slate-800 bg-slate-950/55 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Role Capabilities</p>
                <p className="mt-2 text-sm text-slate-300">
                  Each seeded profile exposes a different slice of the backend permissions model.
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              {roleCapabilities.map((item) => (
                <div
                  key={item.role}
                  className="rounded-2xl border border-slate-800 bg-slate-900/75 px-4 py-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-100">{item.role}</p>
                    <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-500">
                      demo role
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.abilities}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full max-w-xl justify-self-center lg:justify-self-end">
          <div className="rounded-[2rem] border border-slate-800/60 bg-slate-950/18 p-6 shadow-[0_24px_90px_-34px_rgba(15,23,42,1)] backdrop-blur md:p-8">
            <div className="mb-8">
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-500">Sign In</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Use one of the seeded accounts below to review the role-based experience.
              </p>
            </div>

            <LoginForm />

            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                  Demo Credentials
                </p>
                <span className="rounded-full border border-slate-700 px-2.5 py-1 text-[11px] text-slate-400">
                  Seeded users
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {demoAccounts.map((account) => (
                  <div
                    key={account.role}
                    className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-slate-200">{account.role}</span>
                      <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                        role
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{account.email}</p>
                    <p className="text-sm text-slate-500">{account.password}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        </div>
      </div>
    </div>
  );
}
