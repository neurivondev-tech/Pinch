"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, CircleHelp, CreditCard,
  LayoutDashboard, Plus, Search, Settings, ShieldCheck, Sparkles, Target,
  TrendingUp, Wallet, X, BriefcaseBusiness, Check, Clock3, Menu
} from "lucide-react";

type Transaction = {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  kind: "in" | "out";
  initials: string;
  color: string;
};

const initialTransactions: Transaction[] = [
  { id: 1, title: "Website design", category: "Project income", date: "Today · 10:42 AM", amount: 8500, kind: "in", initials: "WD", color: "violet" },
  { id: 2, title: "Lunch", category: "Food & drink", date: "Today · 8:15 AM", amount: 450, kind: "out", initials: "🍜", color: "orange" },
  { id: 3, title: "Weekly allowance", category: "Family", date: "Yesterday", amount: 1200, kind: "in", initials: "家", color: "green" },
  { id: 4, title: "Mobile data", category: "Subscriptions", date: "Yesterday", amount: 300, kind: "out", initials: "⌁", color: "blue" },
  { id: 5, title: "Transport", category: "Travel", date: "Mon · 4:20 PM", amount: 1400, kind: "out", initials: "↗", color: "blue" }
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Transactions", icon: ArrowUpRight },
  { label: "Savings goals", icon: Target },
  { label: "Family requests", icon: ShieldCheck },
  { label: "Developer space", icon: BriefcaseBusiness }
];

const money = (value: number) => new Intl.NumberFormat("en-KE", {
  style: "currency", currency: "KES", maximumFractionDigits: 0
}).format(value);

export default function Home() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [activeMode, setActiveMode] = useState<"personal" | "developer">("personal");
  const [transactions, setTransactions] = useState(initialTransactions);
  const [recordsLoaded, setRecordsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pinch-demo-transactions-v1");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every(item =>
          item && typeof item.id === "number" && typeof item.title === "string" &&
          typeof item.amount === "number" && Number.isFinite(item.amount) && item.amount > 0 &&
          (item.kind === "in" || item.kind === "out")
        )) setTransactions(parsed as Transaction[]);
      }
    } catch {
      // If saved demo data is unavailable, keep the sample records.
    }
    setRecordsLoaded(true);
  }, []);

  useEffect(() => {
    if (recordsLoaded) window.localStorage.setItem("pinch-demo-transactions-v1", JSON.stringify(transactions));
  }, [transactions, recordsLoaded]);
  const [showAdd, setShowAdd] = useState(false);
  const [recordTitle, setRecordTitle] = useState("");
  const [recordAmount, setRecordAmount] = useState("");
  const [recordKind, setRecordKind] = useState<"in" | "out">("out");
  const [mobileNav, setMobileNav] = useState(false);

  const totalIncome = useMemo(() => transactions.filter(item => item.kind === "in").reduce((sum, item) => sum + item.amount, 0), [transactions]);
  const totalSpending = useMemo(() => transactions.filter(item => item.kind === "out").reduce((sum, item) => sum + item.amount, 0), [transactions]);
  const balance = useMemo(() => 12450 + transactions.reduce((sum, item) => {
    if (item.id <= 5) return sum;
    return sum + (item.kind === "in" ? item.amount : -item.amount);
  }, 0), [transactions]);

  function addRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const amount = Number(recordAmount);
    if (!recordTitle.trim() || !Number.isFinite(amount) || amount <= 0) return;
    setTransactions(current => [{
      id: Date.now(),
      title: recordTitle.trim(),
      category: recordKind === "in" ? "Income" : "Spending",
      date: "Just now",
      amount,
      kind: recordKind,
      initials: recordTitle.trim().slice(0, 2).toUpperCase(),
      color: "violet"
    }, ...current]);
    setRecordTitle("");
    setRecordAmount("");
    setShowAdd(false);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <a className="brand" href="#" aria-label="Pinch home">
          <span className="brand-mark">p</span><span>pinch<span className="brand-dot">.</span></span>
        </a>
        <div className="workspace-label">WORKSPACE</div>
        <div className="mode-switch">
          <button className={activeMode === "personal" ? "mode-active" : ""} onClick={() => { setActiveMode("personal"); setActiveNav("Overview"); }}>
            <Wallet size={15} /> Personal
          </button>
          <button className={activeMode === "developer" ? "mode-active" : ""} onClick={() => { setActiveMode("developer"); setActiveNav("Developer space"); }}>
            <BriefcaseBusiness size={15} /> Developer
          </button>
        </div>
        <div className="nav-label">MENU</div>
        <nav className="main-nav">
          {navItems.filter(item => activeMode === "personal" || item.label === "Overview" || item.label === "Transactions" || item.label === "Developer space").map(item => {
            const Icon = item.icon;
            return <button key={item.label} className={activeNav === item.label ? "nav-active" : ""} onClick={() => { setActiveNav(item.label); setMobileNav(false); }}>
              <Icon size={18} strokeWidth={1.8} /><span>{item.label}</span>
              {item.label === "Family requests" && <span className="nav-count">2</span>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={17} /></div>
            <strong>Need a hand?</strong>
            <p>Learn how to make your money work smarter.</p>
            <button onClick={() => setActiveNav("Money guide")}>Explore money guide <span>↗</span></button>
          </div>
          <button className="nav-link"><Settings size={18} /> Settings</button>
          <div className="profile-row">
            <div className="avatar">A</div>
            <div className="profile-copy"><strong>Alex Morgan</strong><span>Personal account</span></div>
            <ChevronDown size={16} className="muted-icon" />
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Toggle menu"><Menu size={20} /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{activeNav}</strong></div>
          <div className="top-actions">
            <div className="search-box"><Search size={16} /><input placeholder="Search anything..." aria-label="Search" /><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
            <div className="top-avatar">A</div>
          </div>
        </header>

        <div className="content-wrap">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><Sparkles size={14} /> YOUR MONEY, IN MOTION</div>
              <h1>{activeMode === "developer" ? "Build your next big thing." : "Good afternoon, Alex"}<span className="heading-period">.</span></h1>
              <p className="subtitle">{activeMode === "developer" ? "Keep your projects, payments, and plans moving forward." : "Here's what's happening with your money today."}</p>
            </div>
            <button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17} /> Add a record</button>
          </div>

          {activeNav !== "Overview" && <div className="section-notice"><Sparkles size={17} /><div><strong>{activeNav}</strong><span>This area is part of the Pinch prototype. The overview dashboard is available now.</span></div><button onClick={() => setActiveNav("Overview")}>Back to overview</button></div>}

          <div className="stats-grid">
            <article className="balance-card">
              <div className="card-topline"><span>AVAILABLE BALANCE</span><span className="balance-icon"><Wallet size={17} /></span></div>
              <div className="balance-amount">{money(balance)}</div>
              <div className="balance-foot"><span className="trend-pill"><TrendingUp size={13} /> 8.2%</span><span>vs. last month</span><span className="balance-demo">DEMO DATA</span></div>
              <div className="balance-decoration decoration-one" /><div className="balance-decoration decoration-two" />
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Total income</span><span className="stat-icon income-icon"><ArrowDownLeft size={17} /></span></div>
              <strong>{money(totalIncome)}</strong><div className="stat-foot"><span className="positive-text">↗ 12.5%</span> <span>this month</span></div>
              <div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>Total spending</span><span className="stat-icon spending-icon"><ArrowUpRight size={17} /></span></div>
              <strong>{money(totalSpending)}</strong><div className="stat-foot"><span className="positive-text">↘ 4.3%</span> <span>vs. last month</span></div>
              <div className="spend-track"><span /></div><div className="spend-caption">{totalIncome > 0 ? `You spent ${Math.round((totalSpending / totalIncome) * 100)}% of your income` : "Add income to see your spending ratio"}</div>
            </article>
          </div>

          <div className="dashboard-grid">
            <section className="panel transactions-panel">
              <div className="panel-heading"><div><h2>Recent activity</h2><p>Your latest money moves</p></div><button className="text-button" onClick={() => setActiveNav("Transactions")}>View all <span>→</span></button></div>
              <div className="transaction-list">
                {transactions.slice(0, 5).map(item => <div className="transaction-row" key={item.id}>
                  <div className={`transaction-avatar ${item.color}`}>{item.initials}</div>
                  <div className="transaction-info"><strong>{item.title}</strong><span>{item.category} <i>·</i> {item.date}</span></div>
                  <div className={`transaction-amount ${item.kind === "in" ? "amount-in" : ""}`}>{item.kind === "in" ? "+" : "−"}{money(item.amount)}</div>
                </div>)}
              </div>
              <button className="all-activity" onClick={() => setActiveNav("Transactions")}>See all activity <span>→</span></button>
            </section>

            <section className="panel goals-panel">
              <div className="panel-heading"><div><h2>Savings goals</h2><p>Small steps add up</p></div><button className="round-plus" onClick={() => setActiveNav("Savings goals")} aria-label="View savings goals"><Plus size={17} /></button></div>
              <div className="goal-item">
                <div className="goal-top"><div className="goal-emoji purple-goal">🎧</div><div className="goal-copy"><strong>New headphones</strong><span>Personal goal</span></div><span className="goal-percent">72%</span></div>
                <div className="progress-track"><span className="progress-purple" style={{ width: "72%" }} /></div>
                <div className="goal-amounts"><strong>{money(7200)}</strong><span>of {money(10000)}</span></div>
              </div>
              <div className="goal-item">
                <div className="goal-top"><div className="goal-emoji green-goal">💻</div><div className="goal-copy"><strong>Creator laptop</strong><span>Long-term goal</span></div><span className="goal-percent">38%</span></div>
                <div className="progress-track"><span className="progress-green" style={{ width: "38%" }} /></div>
                <div className="goal-amounts"><strong>{money(19000)}</strong><span>of {money(50000)}</span></div>
              </div>
              <button className="all-activity" onClick={() => setActiveNav("Savings goals")}>Manage goals <span>→</span></button>
            </section>
          </div>

          <div className="bottom-grid">
            <section className="insight-card">
              <div className="insight-spark"><Sparkles size={17} /></div>
              <div><span className="insight-label">A LITTLE MONEY WISDOM</span><h3>Give every shilling a purpose.</h3><p>Try splitting new income between spending, saving, and future plans. Even a small amount saved consistently can build a helpful habit.</p></div>
              <span className="insight-orb" />
            </section>
            <section className="request-card">
              <div className="request-icon"><ShieldCheck size={19} /></div>
              <div className="request-copy"><span className="request-label">FAMILY SPACE</span><h3>2 requests to review</h3><p>Demo approval requests are waiting in your family space.</p></div>
              <button onClick={() => setActiveNav("Family requests")} aria-label="Review requests">→</button>
            </section>
          </div>
          <footer className="page-footer"><span>© 2026 Pinch Technologies · Prototype</span><span><span className="footer-dot" /> Demo environment · No real money connected</span></footer>
        </div>
      </section>

      {showAdd && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowAdd(false); }}>
        <form className="record-modal" onSubmit={addRecord}>
          <div className="modal-heading"><div><span className="eyebrow">DEMO TRANSACTION</span><h2>Add a money record</h2></div><button type="button" className="icon-button" onClick={() => setShowAdd(false)} aria-label="Close"><X size={19} /></button></div>
          <p className="modal-description">Track a fictional income or spending entry. This does not move real money.</p>
          <label className="field-label">Record name<input value={recordTitle} onChange={event => setRecordTitle(event.target.value)} placeholder="e.g. Design project" required maxLength={60} /></label>
          <label className="field-label">Amount (KES)<input type="number" min="1" step="1" value={recordAmount} onChange={event => setRecordAmount(event.target.value)} placeholder="0" required /></label>
          <div className="field-label">Record type<div className="record-type"><button type="button" className={recordKind === "in" ? "type-selected" : ""} onClick={() => setRecordKind("in")}><ArrowDownLeft size={16} /> Income</button><button type="button" className={recordKind === "out" ? "type-selected" : ""} onClick={() => setRecordKind("out")}><ArrowUpRight size={16} /> Spending</button></div></div>
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-button" type="submit"><Check size={16} /> Save record</button></div>
        </form>
      </div>}
    </main>
  );
}
