import React, { useState } from 'react'
import { Link, NavLink} from 'react-router'
import picture from "../../assets/mypicture.jpg"

const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']
const earned = [28, 32, 25, 38, 41, 48, 0, 0, 0, 0, 0, 0]
const target = [35, 35, 35, 40, 40, 45, 45, 45, 45, 50, 50, 55]
const maxR = Math.max(...target)

const projects = [
  { name: 'Dhaka Eats Rebrand', client: 'FoodCo', pct: 82 },
  { name: 'SaaS Landing Page', client: 'TechStart', pct: 60 },
  { name: 'Mobile App UI', client: 'RideX', pct: 45 },
  { name: 'SEO Campaign', client: 'GreenShop', pct: 28 },
]

const clients = [
  { name: 'FoodCo Ltd', init: 'FC', bg: '#ede9fe', tc: '#5b21b6', val: '$14,200', status: 'active' },
  { name: 'TechStart BD', init: 'TB', bg: '#dbeafe', tc: '#1e40af', val: '$9,800', status: 'active' },
  { name: 'RideX App', init: 'RX', bg: '#d1fae5', tc: '#065f46', val: '$7,500', status: 'pending' },
  { name: 'GreenShop', init: 'GS', bg: '#fef3c7', tc: '#92400e', val: '$4,200', status: 'done' },
]

const revItems = [
  { lbl: 'Web design', val: '$22,400', spark: [40, 55, 48, 62, 58, 70, 65] },
  { lbl: 'App development', val: '$14,300', spark: [30, 28, 35, 38, 42, 40, 45] },
  { lbl: 'Digital marketing', val: '$7,800', spark: [20, 22, 18, 25, 24, 28, 30] },
  { lbl: 'UI/UX design', val: '$3,700', spark: [15, 18, 20, 17, 22, 20, 25] },
]

const statusStyle = {
  active: 'bg-violet-100 text-violet-800',
  pending: 'bg-yellow-100 text-yellow-800',
  done: 'bg-emerald-100 text-emerald-800',
}

const navItems = [
  { label: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { label: 'Dashboard', active: true, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
  { label: 'Projects', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { label: 'Clients', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { label: 'Invoices', icon: 'M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z' },
]

const statCards = [
  { val: '$48,200', lbl: 'Monthly revenue', badge: '↑ 18%', up: true, iconBg: 'bg-violet-100', iconColor: 'text-violet-700', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { val: '12', lbl: 'Active projects', badge: '↑ 3 new', up: true, iconBg: 'bg-blue-100', iconColor: 'text-blue-700', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
  { val: '34', lbl: 'Total clients', badge: '↑ 5%', up: true, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-700', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { val: '$12,500', lbl: 'Pending invoices', badge: '3 overdue', up: false, iconBg: 'bg-amber-100', iconColor: 'text-amber-700', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
]

const Dashboard = () => {
  const [projSort, setProjSort] = useState('progress')

  const sortedProjects = [...projects].sort((a, b) =>
    projSort === 'progress' ? b.pct - a.pct : a.name.localeCompare(b.name)
  )

  return (
    <div className="flex min-h-screen bg-[#F5F5FF]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside className="hidden sm:flex flex-col w-14 shrink-0">
        <Link to="/" className="h-14 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 transition-colors">
          <img src="/logo.png" alt="evato" className="w-5 h-5 invert" />
        </Link>
        <div className="flex-1 flex flex-col justify-between bg-[#1E1B4B] py-4">
          <nav className="flex flex-col items-center gap-1 px-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                title={item.label}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150 ${
                  item.active
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
                    : 'text-indigo-300 hover:bg-indigo-900/50 hover:text-white'
                }`}
              >
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={item.icon} />
                </svg>
              </a>
            ))}
          </nav>
          <div className="flex justify-center px-2">
            <button title="Settings" className="w-10 h-10 rounded-xl flex items-center justify-center text-indigo-300 hover:bg-indigo-900/50 hover:text-white transition-all">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center px-5 gap-4 sticky top-0 z-30">
          <button className="sm:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
          </button>
          <div className="relative max-w-xs w-full">
            <svg viewBox="0 0 20 20" fill="currentColor" className="absolute h-4 w-4 top-1/2 -translate-y-1/2 left-3 text-gray-400">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input type="text" placeholder="Search clients, projects..." className="w-full h-9 pl-9 pr-4 bg-gray-50 border border-gray-100 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-indigo-200 focus:bg-white transition-all" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <button className="relative w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:border-indigo-200 hover:text-indigo-600 transition-all">
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button className="flex items-center gap-2.5 hover:bg-gray-50 rounded-xl px-2 py-1.5 transition-colors">
              <img src={picture} alt="Tarik Jamil" className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-100" />
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-gray-900 leading-tight">Tarik Jamil</p>
                <p className="text-xs text-gray-400 leading-tight">Agency Owner</p>
              </div>
              <svg viewBox="0 0 20 20" fill="currentColor" className="hidden sm:block h-4 w-4 text-gray-300">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button> 

            <NavLink to="/" className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:border-red-200 hover:text-red-500 transition-all">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </NavLink>

          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-5 space-y-5">

          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-gray-900" style={{ fontFamily: "'Syne', sans-serif" }}>Overview</h1>
              <p className="text-sm text-gray-400 mt-0.5">evato Agency — June 2026</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="h-9 px-4 rounded-xl text-sm font-semibold text-indigo-600 border-2 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 transition-all flex items-center gap-1.5">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Export
              </button>
              <button className="h-9 px-4 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all flex items-center gap-1.5 shadow-sm shadow-indigo-200">
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                New Project
              </button>
            </div>
          </div>

          {/* Stat cards */}
          <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
            {statCards.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:shadow-indigo-50 hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.iconBg} ${s.iconColor}`}>
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d={s.icon} />
                    </svg>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.up ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                    {s.badge}
                  </span>
                </div>
                <p className="text-xl font-bold text-gray-900 leading-tight">{s.val}</p>
                <p className="text-xs text-gray-400 mt-1">{s.lbl}</p>
              </div>
            ))}
          </section>

          {/* Charts row */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">

            {/* Revenue bar chart */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-800">Revenue this year</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-600 inline-block"></span>Earned</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-200 inline-block"></span>Target</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-end gap-1.5" style={{ height: '120px' }}>
                  {months.map((m, i) => (
                    <div key={m} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full flex items-end gap-0.5" style={{ height: '96px' }}>
                        <div className="flex-1 bg-indigo-200 rounded-t-sm hover:bg-indigo-300 transition-colors cursor-pointer" style={{ height: `${(target[i] / maxR) * 100}%` }} title={`Target $${target[i]}k`} />
                        {earned[i] > 0 && (
                          <div className="flex-1 bg-indigo-600 rounded-t-sm hover:bg-indigo-700 transition-colors cursor-pointer" style={{ height: `${(earned[i] / maxR) * 100}%` }} title={`Earned $${earned[i]}k`} />
                        )}
                      </div>
                      <span className="text-xs text-gray-400">{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Active projects */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                <p className="text-sm font-semibold text-gray-800">Active projects</p>
                <select value={projSort} onChange={(e) => setProjSort(e.target.value)} className="text-xs border border-gray-100 rounded-lg px-2 py-1.5 bg-gray-50 text-gray-500 focus:outline-none focus:border-indigo-200 cursor-pointer">
                  <option value="progress">By progress</option>
                  <option value="name">By name</option>
                </select>
              </div>
              <div className="divide-y divide-gray-50">
                {sortedProjects.map((p, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.client}</p>
                    </div>
                    <div className="flex items-center gap-2 w-28">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-indigo-600" style={{ width: `${p.pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-400 w-8 text-right">{p.pct}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom row */}
          <section className="grid grid-cols-1 xl:grid-cols-2 gap-4">

            {/* Top clients */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-sm font-semibold text-gray-800">Top clients</p>
              </div>
              <div className="divide-y divide-gray-50">
                {clients.map((c, i) => (
                  <div key={i} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: c.bg, color: c.tc }}>
                      {c.init}
                    </div>
                    <span className="text-sm text-gray-700 flex-1">{c.name}</span>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyle[c.status]}`}>{c.status}</span>
                    <span className="text-sm font-semibold text-gray-900 w-16 text-right">{c.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue breakdown */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-sm font-semibold text-gray-800">Revenue breakdown</p>
              </div>
              <div className="p-4 grid grid-cols-2 gap-3">
                {revItems.map((r, i) => {
                  const mx = Math.max(...r.spark)
                  return (
                    <div key={i} className="bg-gray-50 rounded-xl p-4">
                      <p className="text-xs text-gray-400 mb-1">{r.lbl}</p>
                      <p className="text-base font-bold text-gray-900">{r.val}</p>
                      <div className="flex items-end gap-0.5 mt-3" style={{ height: '28px' }}>
                        {r.spark.map((v, j) => (
                          <div key={j} className="flex-1 rounded-sm bg-indigo-600" style={{ height: `${(v / mx) * 100}%`, opacity: 0.4 + (j / r.spark.length) * 0.6 }} />
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  )
}

export default Dashboard