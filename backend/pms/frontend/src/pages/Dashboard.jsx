import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  CheckSquare,
  Search,
  Plus,
  Menu,
  X,
  Check,
} from "lucide-react";
import { useAuth } from "../store/useAuth";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "customers", label: "Customers", icon: Users, count: 48 },
  { id: "projects", label: "Projects", icon: FolderKanban, count: 12 },
  { id: "tasks", label: "Tasks", icon: CheckSquare, count: 27 },
];

const STATS = [
  { label: "Active projects", value: "12", note: "3 started this month" },
  { label: "Customers", value: "48", note: "5 added this month" },
  { label: "Open tasks", value: "27", note: "9 due this week" },
  { label: "Overdue", value: "3", note: "Needs attention", alert: true },
];

const PROJECTS = [
  { name: "Website redesign", client: "Northwind Studio", progress: 72, due: "Dec 20", status: "On track" },
  { name: "Brand identity", client: "Alder & Co", progress: 45, due: "Jan 08", status: "On track" },
  { name: "Mobile app MVP", client: "Fieldly", progress: 28, due: "Jan 30", status: "At risk" },
  { name: "SEO content plan", client: "Brightside Clinic", progress: 90, due: "Dec 16", status: "On track" },
];

const INITIAL_TASKS = [
  { id: 1, title: "Send revised proposal", project: "Brand identity", done: false },
  { id: 2, title: "Review homepage wireframes", project: "Website redesign", done: true },
  { id: 3, title: "Schedule client call", project: "Mobile app MVP", done: false },
  { id: 4, title: "Publish blog draft", project: "SEO content plan", done: false },
];

const CLIENTS = [
  { name: "Amna Rauf", company: "Northwind Studio", seen: "Today" },
  { name: "Hamza Siddiqui", company: "Fieldly", seen: "Yesterday" },
  { name: "Sara Malik", company: "Brightside Clinic", seen: "Dec 11" },
];

const initials = (name) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

export default function Dashboard() {
  const [active, setActive] = useState("dashboard");
  const [open, setOpen] = useState(false);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const user = useAuth(state => state.user)

  const toggleTask = (id) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const doneCount = tasks.filter((t) => t.done).length;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-slate-200 bg-white transition-transform motion-reduce:transition-none lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-700 text-sm font-semibold text-white">
              W
            </div>
            <span className="text-[15px] font-semibold tracking-tight">Workdesk</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 px-3 py-2" aria-label="Main">
          {NAV.map(({ id, label, icon: Icon, count }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActive(id);
                  setOpen(false);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 motion-reduce:transition-none ${
                  isActive
                    ? "bg-teal-50 font-medium text-teal-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={18} strokeWidth={isActive ? 2.25 : 1.75} />
                <span className="flex-1 text-left">{label}</span>
                {count !== undefined && (
                  <span className="text-xs tabular-nums text-slate-400">{count}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 uppercase items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-600">
              {user.fullName.split("")[0]+user.fullName.split("")[1]}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user.fullName}</p>
              <p className="truncate text-xs text-slate-500">
                {user.admin ? "Admin" : "Employee"}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-60">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-slate-50/90 px-4 backdrop-blur sm:px-8">
          <button
            onClick={() => setOpen(true)}
            className="rounded-md p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <div className="relative max-w-sm flex-1">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              placeholder="Search customers, projects, tasks"
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          <button className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-teal-700 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 motion-reduce:transition-none">
            <Plus size={16} />
            <span className="hidden sm:inline">New project</span>
          </button>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">{today}</p>
          </div>

          {/* Stats: one strip, divided by hairlines */}
          <section
            aria-label="Summary"
            className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 lg:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-white p-5">
                <p className="text-sm text-slate-500">{s.label}</p>
                <p
                  className={`mt-2 text-3xl font-semibold tabular-nums tracking-tight ${
                    s.alert ? "text-rose-600" : ""
                  }`}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{s.note}</p>
              </div>
            ))}
          </section>

          <div className="mt-6 grid gap-6 lg:grid-cols-5">
            {/* Projects */}
            <section className="rounded-lg border border-slate-200 bg-white lg:col-span-3">
              <div className="flex items-center justify-between px-5 py-4">
                <h2 className="text-sm font-semibold">Active projects</h2>
                <button className="text-sm text-teal-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600">
                  View all
                </button>
              </div>
              <ul className="divide-y divide-slate-100 border-t border-slate-100">
                {PROJECTS.map((p) => (
                  <li key={p.name} className="flex items-center gap-4 px-5 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{p.name}</p>
                      <p className="truncate text-xs text-slate-500">{p.client}</p>
                    </div>
                    <div className="hidden w-32 sm:block">
                      <div className="h-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            p.status === "At risk" ? "bg-amber-500" : "bg-teal-600"
                          }`}
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs tabular-nums text-slate-400">{p.progress}%</p>
                    </div>
                    <p className="w-14 text-right text-xs tabular-nums text-slate-500">{p.due}</p>
                  </li>
                ))}
              </ul>
            </section>

            {/* Right column */}
            <div className="space-y-6 lg:col-span-2">
              <section className="rounded-lg border border-slate-200 bg-white">
                <div className="flex items-center justify-between px-5 py-4">
                  <h2 className="text-sm font-semibold">Today's tasks</h2>
                  <span className="text-xs tabular-nums text-slate-400">
                    {doneCount} of {tasks.length} done
                  </span>
                </div>
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {tasks.map((t) => (
                    <li key={t.id}>
                      <button
                        onClick={() => toggleTask(t.id)}
                        aria-pressed={t.done}
                        className="flex w-full items-start gap-3 px-5 py-3 text-left hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-600"
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            t.done
                              ? "border-teal-700 bg-teal-700 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {t.done && <Check size={12} strokeWidth={3} />}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block truncate text-sm ${
                              t.done ? "text-slate-400 line-through" : ""
                            }`}
                          >
                            {t.title}
                          </span>
                          <span className="block truncate text-xs text-slate-400">{t.project}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-lg border border-slate-200 bg-white">
                <div className="px-5 py-4">
                  <h2 className="text-sm font-semibold">Recent customers</h2>
                </div>
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {CLIENTS.map((c) => (
                    <li key={c.name} className="flex items-center gap-3 px-5 py-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                        {initials(c.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{c.name}</p>
                        <p className="truncate text-xs text-slate-500">{c.company}</p>
                      </div>
                      <p className="text-xs text-slate-400">{c.seen}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}