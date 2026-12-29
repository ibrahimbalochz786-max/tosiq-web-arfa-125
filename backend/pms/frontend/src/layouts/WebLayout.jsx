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
    PowerOff,
    Power,
} from "lucide-react";
import { useAuth } from "../store/useAuth.js";
import { NavLink } from "react-router";

const NAV = [
    { id: "dashboard", url: '/dashboard', label: "Dashboard", icon: LayoutDashboard },
    { id: "customers", url: '/customers', label: "Customers", icon: Users, count: 48 },
    { id: "projects", url: '/projects', label: "Projects", icon: FolderKanban, count: 12 },
    { id: "tasks", url: '/tasks', label: "Tasks", icon: CheckSquare, count: 27 },
];

const WebLayout = ({ children }) => {
    const [active, setActive] = useState("dashboard");
    const [open, setOpen] = useState(false);
    const user = useAuth(state => state.user)
    const logout = useAuth(state => state.logout)

    const handleLogout = () => {
        logout()
    }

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
                className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col border-r border-slate-200 bg-white transition-transform motion-reduce:transition-none lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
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
                    {NAV.map(({ id, url, label, icon: Icon }) => {
                        const visited = active === id;
                        return (
                            <NavLink
                                key={id}
                                to={url}
                                className={({ isActive }) =>
                                    `${isActive
                                        ? "bg-teal-50 font-medium text-teal-800"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                    } flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 motion-reduce:transition-none`
                                }
                            >
                                <Icon size={18} strokeWidth={visited ? 2.25 : 1.75} />
                                <span className="flex-1 text-left">{label}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="border-t border-slate-200 p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 uppercase items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-600">
                            {user.fullName.split("")[0] + user.fullName.split("")[1]}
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

                    <button onClick={handleLogout} className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-red-700 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 motion-reduce:transition-none">
                        <Power size={16} />
                    </button>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">

                    {children}
                </main>

            </div>
        </div>
    )
}

export default WebLayout