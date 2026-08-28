(() => {
"use strict";

const APP_VERSION = "1.0.0-alpha";
const STORAGE_KEY = "myWalletData_v1";
const SCHEMA_VERSION = 1;

const EXPENSE_CATEGORIES = {
  "Food & Drinks": ["Groceries","Restaurants","Delivery","Café","Fast Food","Bars & Drinks"],
  "Health & Personal Care": ["Drugstore & Cosmetics","Pharmacy","Medical & Dental","Hair & Beauty","Fitness & Wellness"],
  "Clothing & Shopping": ["Clothing","Shoes","Accessories","Electronics","General Shopping"],
  "Home & Living": ["Household","Furniture & Decor","Cleaning","Repairs & Maintenance"],
  "Bills & Utilities": ["Rent","Electricity","Water","Phone","Internet","Insurance","Other Bills"],
  "Transport": ["Public Transport","Taxi & Ride Share","Fuel","Parking","Vehicle Costs"],
  "Education": ["Faculty","Supplies & Printing","Courses","Educational Materials"],
  "Entertainment & Leisure": ["Cinema","Games","Events","Hobbies","Activities","Books"],
  "Travel": ["Flights","Accommodation","Insurance","Attractions & Tours","Other Travel"],
  "Gifts & Giving": ["Gifts","Donations"],
  "Tobacco & Nicotine": ["Terea","Cigarettes","Other Nicotine"],
  "Subscriptions & Digital": ["Streaming","Apps","Software","Cloud Storage","Memberships"],
  "Financial & Debt": ["Debt & Repayments","Money Lent","Bank Fees","Exchange Fees","Other Financial"],
  "Other": ["Uncategorized"]
};

const INCOME_CATEGORIES = ["Salary","Bonus","Side Income","Refund","Gift Received","Debt Repayment Received","Investment / Crypto","Other Income"];

const CHART_COLORS = ["#87956e","#c39a66","#8a837a","#af745b","#6e7a71","#a58d73","#7f8c92","#b18a49"];

const iconPaths = {
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5"/><path d="M9 20v-6h6v6"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21h-4v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.35l-.07.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.6-1H3v-4h.1A1.7 1.7 0 0 0 4.7 9a1.7 1.7 0 0 0-.35-1.9l-.06-.07L7.1 4.2l.07.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6V3h4v.1A1.7 1.7 0 0 0 15 4.7a1.7 1.7 0 0 0 1.9-.35l.07-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.6 1h.1v4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  wallet:'<path d="M4 7h14a3 3 0 0 1 3 3v8H5a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h11v4"/><path d="M16 11h5v4h-5a2 2 0 0 1 0-4Z"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  piggy:'<path d="M7 10a5 5 0 0 1 9-3h3v3l2 1v4l-2 1-1 3h-3v-2H9v2H6l-1-4H3v-4h2a6 6 0 0 1 2-1Z"/><circle cx="14.5" cy="9" r=".6"/>',
  refresh:'<path d="M20 7v5h-5M4 17v-5h5"/><path d="M18.5 9A7 7 0 0 0 6 6.5L4 8M5.5 15A7 7 0 0 0 18 17.5L20 16"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  filter:'<path d="M4 5h16l-6 7v6l-4 2v-8Z"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>',
  edit:'<path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z"/><path d="m14 7 3 3"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  chevron:'<path d="m9 18 6-6-6-6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M5 20h14"/>',
  upload:'<path d="M12 15V3m0 0 4 4m-4-4-4 4"/><path d="M5 20h14"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  moon:'<path d="M21 12.5A9 9 0 1 1 11.5 3a7 7 0 0 0 9.5 9.5Z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  swap:'<path d="M4 7h13l-3-3m3 13H4l3 3"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  trend:'<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
  bank:'<path d="M3 9h18M5 9v9M9 9v9M15 9v9M19 9v9M3 20h18M12 3l9 4H3l9-4Z"/>'
};

function icon(name, size=22) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || iconPaths.wallet}</svg>`;
}

function categoryIcon(cat) {
  const map = {
    "Food & Drinks":"card","Health & Personal Care":"info","Clothing & Shopping":"list",
    "Home & Living":"home","Bills & Utilities":"bank","Transport":"swap","Education":"info",
    "Entertainment & Leisure":"chart","Travel":"trend","Gifts & Giving":"wallet",
    "Tobacco & Nicotine":"info","Subscriptions & Digital":"refresh","Financial & Debt":"bank","Other":"list"
  };
  return icon(map[cat] || "wallet", 20);
}

function uid() {
  return (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
}

function nowLocalInput() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off*60000);
  return local.toISOString().slice(0,16);
}

function defaultData() {
  return {
    schemaVersion: SCHEMA_VERSION,
    appVersion: APP_VERSION,
    settings: {
      displayCurrency: "RSD",
      theme: "dark",
      reminderEnabled: true,
      reminderTime: "20:30",
      lastReminderDate: null
    },
    wallets: [
      {id:"current", name:"Current Account", type:"fiat", baseBalance:0, note:"", createdAt:new Date().toISOString()},
      {id:"savings", name:"Savings", type:"fiat", baseBalance:0, note:"", createdAt:new Date().toISOString()},
      {id:"bitcoin", name:"Bitcoin", type:"crypto", btcAmount:0, createdAt:new Date().toISOString()}
    ],
    transactions: [],
    adjustments: [],
    rates: {
      eurRsd: 117.2,
      eurRsdUpdatedAt: null,
      eurRsdSource: "fallback",
      btcEur: null,
      btcUpdatedAt: null
    },
    onboardingDone: false
  };
}

function migrate(data) {
  const d = {...defaultData(), ...data};
  d.settings = {...defaultData().settings, ...(data.settings||{})};
  d.rates = {...defaultData().rates, ...(data.rates||{})};
  d.wallets = Array.isArray(data.wallets) ? data.wallets : defaultData().wallets;
  d.transactions = Array.isArray(data.transactions) ? data.transactions : [];
  d.adjustments = Array.isArray(data.adjustments) ? data.adjustments : [];
  d.schemaVersion = SCHEMA_VERSION;
  d.appVersion = APP_VERSION;
  return d;
}

let data = loadData();
let currentTab = "home";
let txFilter = "all";
let txSearch = "";
let statPeriod = "month";
let deletedUndo = null;
let toastTimer = null;

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? migrate(JSON.parse(raw)) : defaultData();
  } catch {
    return defaultData();
  }
}

function saveData() {
  data.appVersion = APP_VERSION;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  requestPersistentStorage();
}

async function requestPersistentStorage() {
  try {
    if (navigator.storage?.persist) await navigator.storage.persist();
  } catch {}
}

function escapeHTML(value="") {
  return String(value).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}

function parseAmount(v) {
  if (typeof v === "number") return v;
  let s = String(v).trim().replace(/\s/g,"");
  if (!s) return 0;

  // Serbian-style input: 1.890,50 -> 1890.50
  if (s.includes(",")) {
    s = s.replace(/\./g,"").replace(",",".");
  } else {
    // Dot-only input is treated as a decimal point, which is important for BTC.
    // For whole RSD amounts, typing 1890 (without a separator) is unambiguous.
    const dots = (s.match(/\./g) || []).length;
    if (dots > 1) {
      const parts = s.split(".");
      const dec = parts.pop();
      s = parts.join("") + "." + dec;
    }
  }

  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}

function fmt(value, currency=data.settings.displayCurrency, options={}) {
  let amount = Number(value || 0);
  if (currency === "EUR") amount = amount / (data.rates.eurRsd || 117.2);
  const locale = "sr-Latn-RS";
  return new Intl.NumberFormat(locale, {minimumFractionDigits:options.decimals ?? 2, maximumFractionDigits:options.decimals ?? 2}).format(amount) + ` ${currency}`;
}

function fmtSigned(value, kind) {
  const sign = kind === "income" ? "+" : kind === "expense" ? "−" : "";
  return sign + fmt(Math.abs(value));
}

function fmtBtc(v) {
  return new Intl.NumberFormat("en-US",{minimumFractionDigits:0, maximumFractionDigits:8}).format(Number(v||0)) + " BTC";
}

function formatDateTime(iso, compact=false) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  const today = d.toDateString() === now.toDateString();
  const yesterday = d.toDateString() === new Date(now.getFullYear(),now.getMonth(),now.getDate()-1).toDateString();
  const time = d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
  if (compact && today) return `Today, ${time}`;
  if (compact && yesterday) return `Yesterday, ${time}`;
  return `${d.toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:d.getFullYear()!==now.getFullYear()?"numeric":undefined})} · ${time}`;
}

function walletById(id) { return data.wallets.find(w=>w.id===id); }

function walletBalance(id) {
  const w = walletById(id);
  if (!w) return 0;
  if (w.type === "crypto") {
    const eur = (w.btcAmount||0) * (data.rates.btcEur||0);
    return eur * (data.rates.eurRsd||117.2);
  }
  let bal = Number(w.baseBalance||0);
  for (const a of data.adjustments.filter(x=>x.walletId===id)) bal += Number(a.delta||0);
  for (const t of data.transactions) {
    const amount = Number(t.amount||0);
    if (t.type === "income" && t.walletId === id) bal += amount;
    if (t.type === "expense" && t.walletId === id) bal -= amount;
    if (t.type === "transfer") {
      if (t.fromWalletId === id) bal -= amount;
      if (t.toWalletId === id) bal += amount;
    }
  }
  return bal;
}

function totalNetWorth() {
  return data.wallets.reduce((sum,w)=>sum+walletBalance(w.id),0);
}

function dateRange(period, offset=0) {
  const now = new Date();
  let start, end;
  if (period === "week") {
    const day=(now.getDay()+6)%7;
    start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-day + offset*7);
    end=new Date(start.getFullYear(),start.getMonth(),start.getDate()+7);
  } else if (period === "month") {
    start=new Date(now.getFullYear(),now.getMonth()+offset,1);
    end=new Date(now.getFullYear(),now.getMonth()+offset+1,1);
  } else if (period === "year") {
    start=new Date(now.getFullYear()+offset,0,1);
    end=new Date(now.getFullYear()+offset+1,0,1);
  } else {
    start=new Date(0); end=new Date(8640000000000000);
  }
  return [start,end];
}

function txInPeriod(period, offset=0) {
  if (period==="all") return [...data.transactions];
  const [start,end]=dateRange(period,offset);
  return data.transactions.filter(t => {
    const d=new Date(t.date);
    return d>=start && d<end;
  });
}

function statsFor(period=statPeriod) {
  const txs=txInPeriod(period);
  const prev=period==="all"?[]:txInPeriod(period,-1);
  const expenseTx=txs.filter(t=>t.type==="expense");
  const incomeTx=txs.filter(t=>t.type==="income");
  const expenses=expenseTx.reduce((s,t)=>s+Number(t.amount||0),0);
  const income=incomeTx.reduce((s,t)=>s+Number(t.amount||0),0);
  const prevExp=prev.filter(t=>t.type==="expense").reduce((s,t)=>s+Number(t.amount||0),0);
  const prevInc=prev.filter(t=>t.type==="income").reduce((s,t)=>s+Number(t.amount||0),0);
  const byCat={};
  expenseTx.forEach(t=>byCat[t.mainCategory||"Other"]=(byCat[t.mainCategory||"Other"]||0)+Number(t.amount||0));
  const bySub={};
  expenseTx.forEach(t=>{
    const key=`${t.mainCategory||"Other"}||${t.subcategory||"Uncategorized"}`;
    bySub[key]=(bySub[key]||0)+Number(t.amount||0);
  });
  const daily={};
  expenseTx.forEach(t=>{
    const d=new Date(t.date);
    const key=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    daily[key]=(daily[key]||0)+Number(t.amount||0);
  });
  const sortedCat=Object.entries(byCat).sort((a,b)=>b[1]-a[1]);
  const largest=[...expenseTx].sort((a,b)=>b.amount-a.amount)[0]||null;
  const days = Object.keys(daily).length || 1;
  const avgDaily=expenses/days;
  const avgTx=expenseTx.length?expenses/expenseTx.length:0;
  const highestDay=Object.entries(daily).sort((a,b)=>b[1]-a[1])[0]||null;
  return {txs, expenseTx,incomeTx,expenses,income,net:income-expenses,prevExp,prevInc,byCat,bySub,sortedCat,largest,avgDaily,avgTx,highestDay,daily};
}

function pctChange(current,prev) {
  if (!prev) return current ? null : 0;
  return ((current-prev)/prev)*100;
}

function setTheme(theme) {
  const actual = theme === "system"
    ? (matchMedia("(prefers-color-scheme: light)").matches ? "light":"dark")
    : theme;
  document.documentElement.dataset.theme = actual;
  const meta=document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", actual==="light"?"#f3f2ef":"#0c1013");
}

function renderIcons(scope=document) {
  scope.querySelectorAll("[data-icon]").forEach(el => {
    el.innerHTML = icon(el.dataset.icon, Number(el.dataset.size||22));
  });
}

function setHeader(title, eyebrow="PERSONAL FINANCE") {
  document.getElementById("pageTitle").textContent=title;
  document.getElementById("pageEyebrow").textContent=eyebrow;
  const showCurrency = currentTab !== "settings";
  document.getElementById("currencyToggle").style.display=showCurrency?"flex":"none";
}

function updateNav() {
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.tab===currentTab));
}

function render() {
  setTheme(data.settings.theme);
  updateCurrencyToggle();
  updateNav();
  const view=document.getElementById("view");
  view.className="view";
  if (currentTab==="home") renderHome(view);
  if (currentTab==="transactions") renderTransactions(view);
  if (currentTab==="statistics") renderStatistics(view);
  if (currentTab==="settings") renderSettings(view);
  renderIcons(document);
}

function updateCurrencyToggle() {
  document.querySelectorAll("#currencyToggle button").forEach(b=>b.classList.toggle("active",b.dataset.currency===data.settings.displayCurrency));
}

function renderHome(view) {
  setHeader("My Wallet");
  const monthly=statsFor("month");
  const currentWallet = walletById("current") || data.wallets.find(w=>w.type==="fiat") || data.wallets[0];
  const currentBalance = currentWallet ? walletBalance(currentWallet.id) : 0;

  const smallCards = [
    `<article class="card wallet-card networth-card">
      <div class="wallet-icon">${icon("wallet",22)}</div>
      <div class="wallet-name">Net Worth</div>
      <div class="wallet-amount" id="netWorthValue">${fmt(totalNetWorth())}</div>
      <div class="wallet-sub ${monthly.net>=0?"positive":"negative"}">${icon(monthly.net>=0?"trend":"chart",15)} This month: ${monthly.net>=0?"+":""}${fmt(monthly.net)}</div>
      <button class="icon-button networth-eye" id="privacyBtn" aria-label="Hide or show net worth">${icon("eye",17)}</button>
    </article>`,
    ...data.wallets.filter(w=>!currentWallet || w.id!==currentWallet.id).map(w=>{
      const bal=walletBalance(w.id);
      if (w.type==="crypto") {
        return `<article class="card wallet-card crypto" data-wallet="${w.id}">
          <div class="wallet-icon">₿</div>
          <div class="wallet-name">${escapeHTML(w.name)}</div>
          <div class="wallet-amount">${fmtBtc(w.btcAmount)}</div>
          <div class="wallet-sub">≈ ${fmt(bal)} · ${data.rates.btcUpdatedAt?`updated ${timeAgo(data.rates.btcUpdatedAt)}`:"price not refreshed"}</div>
          <span class="chevron">${icon("chevron",18)}</span>
        </article>`;
      }
      return `<article class="card wallet-card" data-wallet="${w.id}">
        <div class="wallet-icon">${icon(w.id==="savings"?"piggy":"card",22)}</div>
        <div class="wallet-name">${escapeHTML(w.name)}</div>
        <div class="wallet-amount">${fmt(bal)}</div>
        <div class="wallet-sub">${escapeHTML(w.note||"Tap for details")}</div>
        <span class="chevron">${icon("chevron",18)}</span>
      </article>`;
    })
  ].join("");

  const recent=[...data.transactions].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5);
  const {gradient,legend}=donutData(monthly);
  view.innerHTML=`
    <section class="card hero animate-in" data-wallet="${currentWallet?.id || "current"}" style="cursor:pointer">
      <div class="hero-top">
        <span class="label">${escapeHTML(currentWallet?.name || "Current Account")}</span>
        <button class="icon-button" id="primaryWalletOpen" aria-label="Open wallet details">${icon("chevron",20)}</button>
      </div>
      <div>
        <div class="hero-amount">${fmt(currentBalance)}</div>
        <div class="delta">${icon("wallet",17)} Available to spend right now</div>
      </div>
    </section>

    <div class="wallet-strip">${smallCards}</div>

    <section class="section card section-card animate-in" style="animation-delay:.04s">
      <div class="section-head"><h3>This Month</h3><span class="label">${new Date().toLocaleDateString("en-US",{month:"long",year:"numeric"})}</span></div>
      <div class="month-grid">
        <div class="metric income"><small>Income</small><strong>+${fmt(monthly.income)}</strong></div>
        <div class="metric expense"><small>Expenses</small><strong>−${fmt(monthly.expenses)}</strong></div>
        <div class="metric"><small>Net</small><strong>${monthly.net>=0?"+":""}${fmt(monthly.net)}</strong></div>
      </div>
    </section>

    <section class="section card section-card animate-in" style="animation-delay:.08s">
      <div class="section-head"><h3>Spending Overview</h3><button class="action-link" data-go="statistics">Details</button></div>
      ${monthly.expenses ? `<div class="overview-grid">
        <div class="donut" style="background:${gradient}"><div class="donut-center">${fmt(monthly.expenses).replace(/ RSD| EUR/,"")}<small>${data.settings.displayCurrency}</small></div></div>
        <div class="legend">${legend}</div>
      </div>` : `<div class="empty">No expenses this month yet.</div>`}
    </section>

    <section class="section card section-card animate-in" style="animation-delay:.12s">
      <div class="section-head"><h3>Recent Transactions</h3><button class="action-link" data-go="transactions">View all</button></div>
      ${recent.length ? `<div class="tx-list">${recent.map(txRow).join("")}</div>` : emptyBlock("list","No transactions yet","Tap + to add your first expense or income.")}
    </section>
  `;
  bindCommonHome();
}
function bindCommonHome() {
  document.querySelectorAll("[data-wallet]").forEach(el=>el.onclick=()=>openWallet(el.dataset.wallet));
  document.querySelectorAll("[data-go]").forEach(el=>el.onclick=()=>{currentTab=el.dataset.go;render();});
  document.querySelectorAll("[data-tx-id]").forEach(el=>el.onclick=()=>openTransaction(el.dataset.txId));
  const p=document.getElementById("privacyBtn");
  if (p) p.onclick=()=>{
    const el=document.getElementById("netWorthValue");
    el.dataset.hidden=el.dataset.hidden==="1"?"0":"1";
    el.textContent=el.dataset.hidden==="1"?"••••••":fmt(totalNetWorth());
  };
}

function txRow(t) {
  const kind=t.type;
  const title=t.name?.trim() || (kind==="transfer"?"Transfer": kind==="income"?(t.incomeCategory||"Income"):(t.subcategory||t.mainCategory||"Expense"));
  const cat=kind==="transfer"?"Transfer":kind==="income"?(t.incomeCategory||"Income"):(t.subcategory||t.mainCategory||"Expense");
  const wallet=kind==="transfer" ? `${walletById(t.fromWalletId)?.name||"Wallet"} → ${walletById(t.toWalletId)?.name||"Wallet"}` : (walletById(t.walletId)?.name||"Wallet");
  return `<div class="tx-row" data-tx-id="${t.id}">
    <div class="tx-icon">${kind==="income"?icon("trend",20):kind==="transfer"?icon("swap",20):categoryIcon(t.mainCategory)}</div>
    <div class="tx-main"><div class="tx-name">${escapeHTML(title)}</div><div class="tx-meta">${escapeHTML(cat)}</div></div>
    <div class="tx-wallet">${escapeHTML(wallet)}</div>
    <div class="tx-right"><div class="tx-amount ${kind}">${kind==="transfer"?fmt(t.amount):fmtSigned(t.amount,kind)}</div><div class="tx-time">${formatDateTime(t.date,true)}</div></div>
  </div>`;
}

function renderTransactions(view) {
  setHeader("Transactions","ACTIVITY");
  const txs=[...data.transactions]
    .filter(t=>txFilter==="all"||t.type===txFilter.slice(0,-1)||t.type===txFilter)
    .filter(t=>{
      const q=txSearch.trim().toLowerCase();
      if(!q)return true;
      return [t.name,t.note,t.mainCategory,t.subcategory,t.incomeCategory,walletById(t.walletId)?.name,walletById(t.fromWalletId)?.name,walletById(t.toWalletId)?.name].filter(Boolean).some(v=>String(v).toLowerCase().includes(q));
    })
    .sort((a,b)=>new Date(b.date)-new Date(a.date));

  const groups={};
  txs.forEach(t=>{
    const d=new Date(t.date);
    const now=new Date();
    let k=d.toDateString()===now.toDateString()?"Today":
      d.toDateString()===new Date(now.getFullYear(),now.getMonth(),now.getDate()-1).toDateString()?"Yesterday":
      d.toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"});
    (groups[k] ||= []).push(t);
  });

  view.innerHTML=`
    <div class="search-row">
      <input class="search" id="txSearch" value="${escapeHTML(txSearch)}" placeholder="Search transactions" />
      <button class="icon-button" aria-label="Filter">${icon("filter",21)}</button>
    </div>
    <div class="filter-tabs">
      ${["all","expenses","income","transfers"].map(v=>`<button class="${txFilter===v?"active":""}" data-filter="${v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join("")}
    </div>
    ${Object.keys(groups).length ? Object.entries(groups).map(([g,rows])=>`
      <div class="group-title"><span>${escapeHTML(g)}</span><span>${rows.length} ${rows.length===1?"entry":"entries"}</span></div>
      <section class="card list-card">${rows.map(txRow).join("")}</section>
    `).join("") : `<section class="section card">${emptyBlock("search","Nothing found","Try another search or add a transaction.")}</section>`}
  `;
  renderIcons(view);
  document.getElementById("txSearch").oninput=e=>{txSearch=e.target.value;renderTransactions(view);renderIcons(view);};
  view.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{txFilter=b.dataset.filter;renderTransactions(view);renderIcons(view);});
  view.querySelectorAll("[data-tx-id]").forEach(el=>el.onclick=()=>openTransaction(el.dataset.txId));
}

function renderStatistics(view) {
  setHeader("Statistics","ANALYTICS");
  const s=statsFor(statPeriod);
  const prevExpChange=pctChange(s.expenses,s.prevExp);
  const prevIncChange=pctChange(s.income,s.prevInc);
  const {gradient,legend}=donutData(s,6);
  const insights=buildInsights(s);
  view.innerHTML=`
    <div class="period-tabs">
      ${[["week","Week"],["month","Month"],["year","Year"],["all","All Time"]].map(([v,l])=>`<button class="${statPeriod===v?"active":""}" data-period="${v}">${l}</button>`).join("")}
    </div>
    <section class="section stat-summary">
      <div class="card stat-card income"><small>Income</small><strong>${fmt(s.income)}</strong><div class="subdelta">${formatChange(prevIncChange,"previous period")}</div></div>
      <div class="card stat-card expense"><small>Expenses</small><strong>${fmt(s.expenses)}</strong><div class="subdelta">${formatChange(prevExpChange,"previous period")}</div></div>
      <div class="card stat-card"><small>Net</small><strong>${s.net>=0?"+":""}${fmt(s.net)}</strong><div class="subdelta">${s.txs.length} transactions</div></div>
    </section>

    <section class="section card section-card animate-in">
      <div class="section-head"><h3>Spending by Category</h3><span class="label">${periodLabel()}</span></div>
      ${s.expenses?`<div class="overview-grid"><div class="donut" style="background:${gradient}"><div class="donut-center">${fmt(s.expenses).replace(/ RSD| EUR/,"")}<small>${data.settings.displayCurrency}</small></div></div><div class="legend">${legend}</div></div>`:`<div class="empty">No expense data for this period.</div>`}
    </section>

    <section class="section card section-card animate-in" style="animation-delay:.05s">
      <div class="section-head"><h3>Spending Over Time</h3><span class="label">${periodLabel()}</span></div>
      <div class="chart-wrap">${lineChart(s)}</div>
    </section>

    <section class="section card section-card animate-in" style="animation-delay:.1s">
      <div class="section-head"><h3>Insights</h3><span class="label">Automatic</span></div>
      <div class="insights">${insights.map(i=>`<div class="insight"><div class="insight-icon">${icon(i.icon,20)}</div><div><strong>${escapeHTML(i.title)}</strong><p>${escapeHTML(i.text)}</p></div><strong>${escapeHTML(i.value)}</strong></div>`).join("")}</div>
    </section>

    <section class="section card setting-row" id="fullReportBtn">
      <div class="icon-box">${icon("chart",21)}</div>
      <div><strong>View Full Report</strong><p>Detailed breakdown and trends for this period</p></div>
      ${icon("chevron",20)}
    </section>
  `;
  renderIcons(view);
  view.querySelectorAll("[data-period]").forEach(b=>b.onclick=()=>{statPeriod=b.dataset.period;renderStatistics(view);renderIcons(view);});
  document.getElementById("fullReportBtn").onclick=()=>openFullReport(s);
}

function periodLabel() {
  return statPeriod==="all"?"All time":statPeriod[0].toUpperCase()+statPeriod.slice(1);
}

function formatChange(p,label) {
  if (p===null) return "No previous comparison";
  if (!Number.isFinite(p)) return "";
  return `${p>=0?"↑":"↓"} ${Math.abs(p).toFixed(1)}% vs ${label}`;
}

function buildInsights(s) {
  const top=s.sortedCat[0];
  const highest=s.highestDay;
  const expChange=pctChange(s.expenses,s.prevExp);
  const weekend=s.expenseTx.filter(t=>[0,6].includes(new Date(t.date).getDay())).reduce((a,t)=>a+t.amount,0);
  const weekday=s.expenses-weekend;
  return [
    {icon:"chart",title:"Top Category",text:top?`${top[0]} is your largest spending category.`:"No expense data yet.",value:top?fmt(top[1]):"—"},
    {icon:"trend",title:"Largest Expense",text:s.largest?(s.largest.name||s.largest.subcategory||s.largest.mainCategory||"Expense"):"No expense data yet.",value:s.largest?fmt(s.largest.amount):"—"},
    {icon:"calendar",title:"Average Daily Spending",text:"Average across days with logged expenses.",value:fmt(s.avgDaily)},
    {icon:"chart",title:"Trend vs Previous",text:expChange===null?"Not enough previous-period data.":`Expenses are ${Math.abs(expChange).toFixed(1)}% ${expChange>=0?"higher":"lower"}.`,value:expChange===null?"—":`${expChange>=0?"+":""}${expChange.toFixed(1)}%`},
    {icon:"calendar",title:"Highest Spending Day",text:highest?new Date(highest[0]+"T12:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"No expense data yet.",value:highest?fmt(highest[1]):"—"},
    {icon:"info",title:"Weekend vs Weekday",text:weekend>weekday?"More was spent on weekends.":"More was spent on weekdays.",value:s.expenses?`${Math.round((weekend/s.expenses)*100)}% weekend`:"—"}
  ];
}

function donutData(s,limit=5) {
  const rows=s.sortedCat.slice(0,limit);
  const other=s.sortedCat.slice(limit).reduce((a,b)=>a+b[1],0);
  if (other) rows.push(["Other",other]);
  let cur=0;
  const parts=[];
  const legend=[];
  rows.forEach(([name,val],i)=>{
    const p=s.expenses?val/s.expenses*100:0;
    const next=cur+p;
    parts.push(`${CHART_COLORS[i%CHART_COLORS.length]} ${cur}% ${next}%`);
    legend.push(`<div class="legend-row"><span class="legend-dot" style="background:${CHART_COLORS[i%CHART_COLORS.length]}"></span><span>${escapeHTML(name)}</span><strong>${Math.round(p)}%</strong></div>`);
    cur=next;
  });
  return {gradient:`conic-gradient(${parts.join(",") || "var(--surface-3) 0 100%"})`,legend:legend.join("")};
}

function lineChart(s) {
  const entries=Object.entries(s.daily).sort((a,b)=>a[0].localeCompare(b[0]));
  if (!entries.length) return `<div class="empty">No spending data to plot yet.</div>`;
  const W=600,H=190,pad=24;
  const max=Math.max(...entries.map(x=>x[1]),1);
  const pts=entries.map((e,i)=>{
    const x=pad+(W-2*pad)*(entries.length===1?.5:i/(entries.length-1));
    const y=H-pad-(H-2*pad)*(e[1]/max);
    return [x,y,e];
  });
  const d=pts.map((p,i)=>`${i?"L":"M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area=`${d} L ${pts[pts.length-1][0]} ${H-pad} L ${pts[0][0]} ${H-pad} Z`;
  return `<svg class="line-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--accent)"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>
    ${[0,.25,.5,.75,1].map(k=>`<line class="grid-line" x1="${pad}" y1="${pad+(H-2*pad)*k}" x2="${W-pad}" y2="${pad+(H-2*pad)*k}"/>`).join("")}
    <path class="chart-area" d="${area}"/><path class="chart-line" d="${d}"/>
    ${pts.map(p=>`<circle class="chart-point" cx="${p[0]}" cy="${p[1]}" r="3.2"/>`).join("")}
  </svg>`;
}

function renderSettings(view) {
  setHeader("Settings","MY WALLET");
  view.innerHTML=`
    <div class="settings-list">
      <section class="card setting-row">
        <div class="icon-box">${icon("moon",21)}</div>
        <div><strong>Appearance</strong><p>Light, dark, or follow your iPhone</p></div>
        <select id="themeSelect"><option value="dark">Dark</option><option value="light">Light</option><option value="system">System</option></select>
      </section>
      <section class="card setting-row">
        <div class="icon-box">${icon("bell",21)}</div>
        <div><strong>Daily Reminder</strong><p>Best-effort reminder when the app is active</p></div>
        <button class="switch ${data.settings.reminderEnabled?"on":""}" id="reminderSwitch" aria-label="Toggle reminder"></button>
      </section>
      <section class="card setting-row">
        <div class="icon-box">${icon("refresh",21)}</div>
        <div><strong>Exchange Rate</strong><p>EUR/RSD: ${Number(data.rates.eurRsd||0).toFixed(4)} · ${data.rates.eurRsdUpdatedAt?timeAgo(data.rates.eurRsdUpdatedAt):"fallback"}</p></div>
        <button id="refreshRates">Refresh</button>
      </section>
      <section class="card setting-row">
        <div class="icon-box">${icon("download",21)}</div>
        <div><strong>Export Backup</strong><p>Save all wallets, transactions and settings</p></div>
        <button id="exportBackup">Export</button>
      </section>
      <section class="card setting-row">
        <div class="icon-box">${icon("upload",21)}</div>
        <div><strong>Import Backup</strong><p>Restore a My Wallet backup file</p></div>
        <button id="importBackup">Import</button>
      </section>
      <section class="card setting-row">
        <div class="icon-box">${icon("info",21)}</div>
        <div><strong>App Version</strong><p>Local-first PWA · schema ${SCHEMA_VERSION}</p></div>
        <span class="label">${APP_VERSION}</span>
      </section>
      <section class="card setting-row danger">
        <div class="icon-box">${icon("trash",21)}</div>
        <div><strong>Reset All Data</strong><p>Delete transactions, balances, presets and settings</p></div>
        <button id="resetData">Reset</button>
      </section>
    </div>
  `;
  document.getElementById("themeSelect").value=data.settings.theme;
  document.getElementById("themeSelect").onchange=e=>{data.settings.theme=e.target.value;saveData();render();};
  document.getElementById("reminderSwitch").onclick=async()=>{
    data.settings.reminderEnabled=!data.settings.reminderEnabled;
    if(data.settings.reminderEnabled && "Notification" in window && Notification.permission==="default") {
      try { await Notification.requestPermission(); } catch {}
    }
    saveData(); renderSettings(view); renderIcons(view);
  };
  document.getElementById("refreshRates").onclick=async()=>{await refreshRates(true);render();};
  document.getElementById("exportBackup").onclick=exportBackup;
  document.getElementById("importBackup").onclick=()=>document.getElementById("backupFileInput").click();
  document.getElementById("resetData").onclick=openResetConfirmation;
  renderIcons(view);
}

function emptyBlock(ic,title,text) {
  return `<div class="empty"><div class="big-icon">${icon(ic,24)}</div><strong>${escapeHTML(title)}</strong><div style="margin-top:6px">${escapeHTML(text)}</div></div>`;
}

function openTransaction(id) {
  const t=data.transactions.find(x=>x.id===id);
  if(!t)return;
  openTransactionModal(t);
}

function openTransactionModal(existing=null, preferredType="expense") {
  const isEdit=!!existing;
  const type=existing?.type || preferredType;
  const dt=existing?.date ? toLocalInput(existing.date) : nowLocalInput();
  modal(`
    <div class="modal-head">
      <div><div class="label">${isEdit?"TRANSACTION DETAILS":"NEW ENTRY"}</div><h2>${isEdit?"Edit Transaction":"Add Transaction"}</h2></div>
      <div class="head-actions">
        ${isEdit?`<button class="modal-close danger" id="deleteTx" aria-label="Delete">${icon("trash",21)}</button>`:""}
        <button class="modal-close" data-close aria-label="Close">${icon("x",21)}</button>
      </div>
    </div>
    <div class="type-tabs">
      ${[["expense","Expense"],["income","Income"],["transfer","Transfer"]].map(([v,l])=>`<button class="${type===v?"active":""}" data-type="${v}">${l}</button>`).join("")}
    </div>
    <form id="txForm" class="form-grid" style="margin-top:14px">
      <input type="hidden" id="txType" value="${type}">
      <div class="field"><label>Amount (RSD)</label><input id="amount" class="amount-input" inputmode="decimal" required value="${existing?String(existing.amount).replace(".",","):""}" placeholder="0,00"></div>
      <div id="dynamicFields"></div>
      <div class="field"><label>Date & Time</label><input id="date" type="datetime-local" required value="${dt}"></div>
      <button class="primary" type="submit">${isEdit?"Save Changes":"Save Entry"}</button>
    </form>
  `);
  const root=document.querySelector(".modal");
  root.querySelectorAll("[data-type]").forEach(b=>b.onclick=()=>{
    document.getElementById("txType").value=b.dataset.type;
    root.querySelectorAll("[data-type]").forEach(x=>x.classList.toggle("active",x===b));
    renderDynamicFields(b.dataset.type,existing);
  });
  renderDynamicFields(type,existing);
  document.getElementById("txForm").onsubmit=e=>{
    e.preventDefault();
    saveTransactionForm(existing?.id);
  };
  if(isEdit) document.getElementById("deleteTx").onclick=()=>confirmDelete(existing.id);
}

function renderDynamicFields(type,existing) {
  const box=document.getElementById("dynamicFields");
  const fiats=data.wallets.filter(w=>w.type==="fiat");
  const walletOptions=fiats.map(w=>`<option value="${w.id}">${escapeHTML(w.name)}</option>`).join("");
  if(type==="transfer") {
    box.innerHTML=`
      <div class="row-2">
        <div class="field"><label>From Wallet</label><select id="fromWallet">${walletOptions}</select></div>
        <div class="field"><label>To Wallet</label><select id="toWallet">${walletOptions}</select></div>
      </div>
      <div class="field"><label>Note (optional)</label><textarea id="note" placeholder="Add a note…">${escapeHTML(existing?.note||"")}</textarea></div>`;
    if(existing?.type==="transfer"){document.getElementById("fromWallet").value=existing.fromWalletId;document.getElementById("toWallet").value=existing.toWalletId;}
    return;
  }
  const isExpense=type==="expense";
  box.innerHTML=`
    <div class="field"><label>Wallet</label><select id="wallet">${walletOptions}</select></div>
    <div class="field"><label>Transaction Name (optional)</label><input id="name" autocomplete="off" value="${escapeHTML(existing?.name||"")}" placeholder="e.g. DM, Univer, Terea"><div class="suggestions" id="nameSuggestions"></div></div>
    ${isExpense?`
      <div class="row-2">
        <div class="field"><label>Main Category</label><select id="mainCategory">${Object.keys(EXPENSE_CATEGORIES).map(c=>`<option>${escapeHTML(c)}</option>`).join("")}</select></div>
        <div class="field"><label>Subcategory</label><select id="subcategory"></select></div>
      </div>
    `:`
      <div class="field"><label>Income Category</label><select id="incomeCategory">${INCOME_CATEGORIES.map(c=>`<option>${escapeHTML(c)}</option>`).join("")}</select></div>
    `}
    <div class="field"><label>Note (optional)</label><textarea id="note" placeholder="Anything useful to remember…">${escapeHTML(existing?.note||"")}</textarea></div>`;
  if(existing?.walletId)document.getElementById("wallet").value=existing.walletId;
  if(isExpense){
    if(existing?.mainCategory)document.getElementById("mainCategory").value=existing.mainCategory;
    updateSubcategories(existing?.subcategory);
    document.getElementById("mainCategory").onchange=()=>updateSubcategories();
  } else if(existing?.incomeCategory)document.getElementById("incomeCategory").value=existing.incomeCategory;
  bindNameLearning(existing);
}

function updateSubcategories(selected=null) {
  const m=document.getElementById("mainCategory");
  const s=document.getElementById("subcategory");
  if(!m||!s)return;
  s.innerHTML=(EXPENSE_CATEGORIES[m.value]||["Uncategorized"]).map(x=>`<option>${escapeHTML(x)}</option>`).join("");
  if(selected && [...s.options].some(o=>o.value===selected))s.value=selected;
}

function learnedNames(query="") {
  const map=new Map();
  data.transactions.filter(t=>t.name?.trim()).forEach(t=>{
    const key=t.name.trim();
    const cur=map.get(key)||{name:key,count:0,last:0,mainCategory:null,subcategory:null,incomeCategory:null,amount:null,walletId:null,type:t.type};
    cur.count++; cur.last=Math.max(cur.last,new Date(t.date).getTime());
    if(new Date(t.date).getTime()===cur.last){
      cur.mainCategory=t.mainCategory;cur.subcategory=t.subcategory;cur.incomeCategory=t.incomeCategory;cur.amount=t.amount;cur.walletId=t.walletId;cur.type=t.type;
    }
    map.set(key,cur);
  });
  const q=query.toLowerCase();
  return [...map.values()].filter(x=>!q||x.name.toLowerCase().includes(q)).sort((a,b)=>b.count-a.count||b.last-a.last).slice(0,5);
}

function bindNameLearning(existing) {
  const input=document.getElementById("name");
  const box=document.getElementById("nameSuggestions");
  if(!input||!box)return;
  const draw=()=>{
    const vals=learnedNames(input.value);
    box.innerHTML=vals.map((x,i)=>`<button type="button" class="suggestion" data-suggestion="${i}">${escapeHTML(x.name)}</button>`).join("");
    box.querySelectorAll("[data-suggestion]").forEach((b,i)=>b.onclick=()=>{
      const x=vals[i]; input.value=x.name;
      const type=document.getElementById("txType").value;
      if(type==="expense"&&x.mainCategory){
        document.getElementById("mainCategory").value=x.mainCategory;
        updateSubcategories(x.subcategory);
      }
      if(type==="income"&&x.incomeCategory)document.getElementById("incomeCategory").value=x.incomeCategory;
      if(x.walletId)document.getElementById("wallet").value=x.walletId;
      if(!document.getElementById("amount").value && x.amount)document.getElementById("amount").value=String(x.amount).replace(".",",");
    });
  };
  input.oninput=draw; input.onfocus=draw; draw();
}

function saveTransactionForm(existingId=null) {
  const type=document.getElementById("txType").value;
  const amount=parseAmount(document.getElementById("amount").value);
  if(amount<=0)return showToast("Enter an amount greater than zero.");
  const date=new Date(document.getElementById("date").value).toISOString();
  let t={id:existingId||uid(),type,amount,date,createdAt:new Date().toISOString()};
  if(type==="transfer"){
    t.fromWalletId=document.getElementById("fromWallet").value;
    t.toWalletId=document.getElementById("toWallet").value;
    t.note=document.getElementById("note").value.trim();
    if(t.fromWalletId===t.toWalletId)return showToast("Choose two different wallets.");
  }else{
    t.walletId=document.getElementById("wallet").value;
    t.name=document.getElementById("name").value.trim();
    t.note=document.getElementById("note").value.trim();
    if(type==="expense"){
      t.mainCategory=document.getElementById("mainCategory").value;
      t.subcategory=document.getElementById("subcategory").value;
    }else{
      t.incomeCategory=document.getElementById("incomeCategory").value;
    }
  }
  if(existingId){
    const idx=data.transactions.findIndex(x=>x.id===existingId);
    if(idx>=0)t.createdAt=data.transactions[idx].createdAt, data.transactions[idx]=t;
  }else data.transactions.push(t);
  saveData(); closeModal(); showToast(existingId?"Transaction updated.":"Transaction saved."); render();
}

function confirmDelete(id) {
  const t=data.transactions.find(x=>x.id===id);
  if(!t)return;
  modal(`
    <div class="modal-head"><div><div class="label">CONFIRM DELETE</div><h2>Delete this transaction?</h2></div><button class="modal-close" data-close>${icon("x",21)}</button></div>
    <p style="color:var(--muted);line-height:1.55">This entry will be removed from your balances and statistics. You will have a short Undo option afterwards.</p>
    <div class="row-2" style="margin-top:18px"><button class="secondary" data-close>Cancel</button><button class="primary danger-button" id="confirmDelete">Delete</button></div>
  `);
  document.getElementById("confirmDelete").onclick=()=>{
    deletedUndo={type:"transaction",item:t,index:data.transactions.findIndex(x=>x.id===id)};
    data.transactions=data.transactions.filter(x=>x.id!==id);
    saveData();closeModal();render();showToast("Transaction deleted.","Undo",undoDelete);
  };
}

function undoDelete() {
  if(!deletedUndo)return;
  if(deletedUndo.type==="transaction"){
    data.transactions.splice(Math.min(deletedUndo.index,data.transactions.length),0,deletedUndo.item);
    saveData();render();showToast("Transaction restored.");
  }
  deletedUndo=null;
}

function openWallet(id) {
  const w=walletById(id); if(!w)return;
  const bal=walletBalance(id);
  const txs=[...data.transactions].filter(t=>t.walletId===id||t.fromWalletId===id||t.toWalletId===id).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,8);
  modal(`
    <div class="modal-head">
      <div><div class="label">WALLET</div><h2>${escapeHTML(w.name)}</h2></div>
      <button class="modal-close" data-close>${icon("x",21)}</button>
    </div>
    ${w.type==="crypto"?`
      <div class="wallet-balance-big">${fmtBtc(w.btcAmount)}</div>
      <div class="rate-note">≈ ${fmt(bal)} · BTC/EUR ${data.rates.btcEur?new Intl.NumberFormat("en-US",{maximumFractionDigits:2}).format(data.rates.btcEur):"not loaded"}</div>
      <div class="row-2" style="margin-top:16px"><button class="secondary" id="adjustWallet">Adjust BTC Amount</button><button class="primary" id="refreshBtc">${icon("refresh",18)} Refresh Price</button></div>
    `:`
      <div class="wallet-balance-big">${fmt(bal)}</div>
      <div class="rate-note">Balance is calculated from starting balance, transactions, transfers and adjustments.</div>
      <button class="secondary" id="adjustWallet" style="margin-top:16px">Adjust Balance</button>
    `}
    <section class="section"><div class="section-head"><h3>Recent Activity</h3><span class="label">${txs.length} shown</span></div>
      ${txs.length?`<div class="card list-card">${txs.map(txRow).join("")}</div>`:`<div class="card">${emptyBlock("list","No activity yet","Transactions using this wallet will appear here.")}</div>`}
    </section>
  `);
  document.getElementById("adjustWallet").onclick=()=>openAdjustBalance(id);
  if(w.type==="crypto")document.getElementById("refreshBtc").onclick=async()=>{await refreshBtc(true);openWallet(id);};
  document.querySelectorAll("[data-tx-id]").forEach(el=>el.onclick=()=>openTransaction(el.dataset.txId));
}

function openAdjustBalance(id) {
  const w=walletById(id); if(!w)return;
  const isCrypto=w.type==="crypto";
  modal(`
    <div class="modal-head"><div><div class="label">BALANCE CORRECTION</div><h2>${isCrypto?"Adjust BTC Amount":"Adjust Balance"}</h2></div><button class="modal-close" data-close>${icon("x",21)}</button></div>
    <p style="color:var(--muted);line-height:1.5;margin-bottom:16px">${isCrypto?"Set the BTC amount you currently hold.":"Set the wallet to the amount you see in your bank. The difference is stored as an adjustment and does not count as income or expense."}</p>
    <form id="adjustForm" class="form-grid">
      <div class="field"><label>${isCrypto?"Current BTC amount":"Correct balance (RSD)"}</label><input id="correctBalance" class="amount-input" inputmode="decimal" value="${isCrypto?String(w.btcAmount||0):String(walletBalance(id)).replace(".",",")}"></div>
      <div class="field"><label>Note (optional)</label><input id="adjustNote" placeholder="e.g. Reconciled with bank"></div>
      <button class="primary">Save Adjustment</button>
    </form>
  `);
  document.getElementById("adjustForm").onsubmit=e=>{
    e.preventDefault();
    const val=parseAmount(document.getElementById("correctBalance").value);
    if(isCrypto) w.btcAmount=val;
    else {
      const delta=val-walletBalance(id);
      data.adjustments.push({id:uid(),walletId:id,delta,note:document.getElementById("adjustNote").value.trim(),date:new Date().toISOString()});
    }
    saveData();closeModal();render();showToast("Balance adjusted.");
  };
}

function openFullReport(s) {
  const top=s.sortedCat.slice(0,8);
  const incChange=pctChange(s.income,s.prevInc), expChange=pctChange(s.expenses,s.prevExp);
  modal(`
    <div class="modal-head"><div><div class="label">${periodLabel().toUpperCase()} REPORT</div><h2>Financial Report</h2></div><button class="modal-close" data-close>${icon("x",21)}</button></div>
    <div class="full-report">
      <div class="card report-block"><h3>Summary</h3><p>Income: <strong>${fmt(s.income)}</strong><br>Expenses: <strong>${fmt(s.expenses)}</strong><br>Net: <strong>${s.net>=0?"+":""}${fmt(s.net)}</strong><br>Transactions: <strong>${s.txs.length}</strong></p></div>
      <div class="card report-block"><h3>Spending Pattern</h3><p>${top.length?top.map(([k,v],i)=>`${i+1}. ${escapeHTML(k)} — ${fmt(v)} (${Math.round(v/s.expenses*100)}%)`).join("<br>"):"No expenses in this period."}</p></div>
      <div class="card report-block"><h3>Automatic Observations</h3><p>${buildInsights(s).map(x=>`• ${escapeHTML(x.title)}: ${escapeHTML(x.text)} ${escapeHTML(x.value)}`).join("<br>")}</p></div>
      <div class="card report-block"><h3>Period Comparison</h3><p>Income: ${incChange===null?"No previous-period baseline":formatChange(incChange,"previous period")}<br>Expenses: ${expChange===null?"No previous-period baseline":formatChange(expChange,"previous period")}</p></div>
    </div>
  `);
}

function openResetConfirmation() {
  modal(`
    <div class="modal-head"><div><div class="label">DANGER ZONE</div><h2>Reset all data?</h2></div><button class="modal-close" data-close>${icon("x",21)}</button></div>
    <p style="color:var(--muted);line-height:1.55">This permanently deletes transactions, wallet balances, learned names, adjustments, rates and settings from this device.</p>
    <button class="primary danger-button" id="continueReset" style="margin-top:18px">Continue</button>
  `);
  document.getElementById("continueReset").onclick=()=>{
    modal(`
      <div class="modal-head"><div><div class="label">FINAL CONFIRMATION</div><h2>Type RESET</h2></div><button class="modal-close" data-close>${icon("x",21)}</button></div>
      <p style="color:var(--muted);line-height:1.55;margin-bottom:14px">There is no Undo after this step. Export a backup first if you want to keep anything.</p>
      <div class="field"><label>Confirmation</label><input id="resetWord" autocomplete="off" placeholder="RESET"></div>
      <button class="primary danger-button" id="finalReset" style="margin-top:14px">Reset All Data</button>
    `);
    document.getElementById("finalReset").onclick=()=>{
      if(document.getElementById("resetWord").value!=="RESET")return showToast("Type RESET exactly.");
      localStorage.removeItem(STORAGE_KEY);data=defaultData();closeModal();render();showOnboarding();showToast("All data reset.");
    };
  };
}

function exportBackup() {
  const payload={...data,exportedAt:new Date().toISOString(),app:"My Wallet"};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=`my-wallet-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click();URL.revokeObjectURL(a.href);showToast("Backup exported.");
}

document.getElementById("backupFileInput").onchange=async e=>{
  const file=e.target.files?.[0]; if(!file)return;
  try{
    const parsed=JSON.parse(await file.text());
    if(!parsed.wallets||!parsed.transactions)throw new Error("Invalid");
    data=migrate(parsed);saveData();render();showToast("Backup imported.");
  }catch{showToast("That file is not a valid My Wallet backup.");}
  e.target.value="";
};

async function refreshBtc(manual=false) {
  try {
    const res=await fetch("https://api.coinbase.com/v2/prices/BTC-EUR/spot",{cache:"no-store"});
    if(!res.ok)throw new Error("BTC request failed");
    const j=await res.json();
    const rate=Number(j?.data?.amount);
    if(!rate)throw new Error("Invalid BTC price");
    data.rates.btcEur=rate; data.rates.btcUpdatedAt=new Date().toISOString(); saveData();
    if(manual)showToast("Bitcoin price refreshed.");
  } catch {
    if(manual)showToast("Could not refresh Bitcoin price.");
  }
}

async function refreshFx(manual=false) {
  try {
    const res=await fetch("https://open.er-api.com/v6/latest/USD",{cache:"no-store"});
    if(!res.ok)throw new Error("FX request failed");
    const j=await res.json();
    const eur=Number(j?.rates?.EUR);
    const rsd=Number(j?.rates?.RSD);
    const rate=rsd/eur;
    if(!eur||!rsd||!Number.isFinite(rate)||rate<=0)throw new Error("Invalid FX rate");
    data.rates.eurRsd=rate;
    data.rates.eurRsdUpdatedAt=new Date().toISOString();
    data.rates.eurRsdSource="ExchangeRate-API open endpoint";
    saveData(); if(manual)showToast("EUR/RSD rate refreshed.");
  } catch {
    if(manual)showToast("Could not refresh EUR/RSD rate. Using last saved rate.");
  }
}

async function refreshRates(manual=false) {
  await Promise.all([refreshFx(manual),refreshBtc(false)]);
}

function maybeAutoRefreshRates() {
  const now=Date.now();
  const fxAge=data.rates.eurRsdUpdatedAt?now-new Date(data.rates.eurRsdUpdatedAt).getTime():Infinity;
  const btcAge=data.rates.btcUpdatedAt?now-new Date(data.rates.btcUpdatedAt).getTime():Infinity;
  if(fxAge>7*24*3600e3)refreshFx(false).then(render);
  if(btcAge>30*60e3)refreshBtc(false).then(render);
}

function timeAgo(iso) {
  const ms=Date.now()-new Date(iso).getTime();
  const m=Math.floor(ms/60000);
  if(m<1)return"just now";
  if(m<60)return`${m}m ago`;
  const h=Math.floor(m/60);if(h<24)return`${h}h ago`;
  return`${Math.floor(h/24)}d ago`;
}

function toLocalInput(iso) {
  const d=new Date(iso); const off=d.getTimezoneOffset(); return new Date(d.getTime()-off*60000).toISOString().slice(0,16);
}

function modal(html, extraClass="") {
  document.getElementById("modalRoot").innerHTML=`<div class="modal-backdrop ${extraClass}" id="modalBackdrop"><div class="modal">${html}</div></div>`;
  const backdrop=document.getElementById("modalBackdrop");
  backdrop.onclick=e=>{if(e.target===backdrop)closeModal();};
  backdrop.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeModal);
  renderIcons(backdrop);
}

function closeModal(){document.getElementById("modalRoot").innerHTML="";}

function showToast(message,actionLabel=null,action=null) {
  clearTimeout(toastTimer);
  const root=document.getElementById("toastRoot");
  root.innerHTML=`<div class="toast"><span>${escapeHTML(message)}</span>${actionLabel?`<button id="toastAction">${escapeHTML(actionLabel)}</button>`:""}</div>`;
  if(actionLabel&&action)document.getElementById("toastAction").onclick=()=>{action();root.innerHTML="";};
  toastTimer=setTimeout(()=>root.innerHTML="",5000);
}

function showOnboarding() {
  if(data.onboardingDone)return;
  modal(`
    <div class="onboarding-intro">
      <div class="logo">${icon("wallet",32)}</div>
      <h2>Welcome to My Wallet</h2>
      <p>Set the balances you have right now. These become your starting point; future transactions will update them automatically.</p>
    </div>
    <form id="onboardingForm" class="form-grid">
      <div class="field"><label>Current Account (RSD)</label><input id="onCurrent" inputmode="decimal" class="amount-input" value="0"></div>
      <div class="field"><label>Savings (RSD)</label><input id="onSavings" inputmode="decimal" class="amount-input" value="0"></div>
      <div class="field"><label>Bitcoin amount (BTC)</label><input id="onBtc" inputmode="decimal" class="amount-input" value="0"></div>
      <button class="primary">Start Tracking</button>
    </form>
  `,"onboarding");
  document.getElementById("onboardingForm").onsubmit=e=>{
    e.preventDefault();
    walletById("current").baseBalance=parseAmount(document.getElementById("onCurrent").value);
    walletById("savings").baseBalance=parseAmount(document.getElementById("onSavings").value);
    walletById("bitcoin").btcAmount=parseAmount(document.getElementById("onBtc").value);
    data.onboardingDone=true;saveData();closeModal();refreshRates(false).then(render);render();showToast("My Wallet is ready.");
  };
}

function maybeReminder() {
  if(!data.settings.reminderEnabled)return;
  const now=new Date();
  const today=now.toISOString().slice(0,10);
  if(data.settings.lastReminderDate===today)return;
  const [hh,mm]=(data.settings.reminderTime||"20:30").split(":").map(Number);
  if(now.getHours()<hh || (now.getHours()===hh && now.getMinutes()<mm))return;
  const hasToday=data.transactions.some(t=>new Date(t.date).toDateString()===now.toDateString());
  if(hasToday)return;
  data.settings.lastReminderDate=today;saveData();
  showToast("Quick money check: did you forget to log anything today?");
  if("Notification" in window && Notification.permission==="granted"){
    try{new Notification("My Wallet",{body:"Did you spend anything today that you forgot to log?",icon:"./icon-192.png"});}catch{}
  }
}

document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>{currentTab=b.dataset.tab;render();window.scrollTo({top:0,behavior:"smooth"});});
document.getElementById("addButton").onclick=()=>openTransactionModal(null,"expense");
document.querySelectorAll("#currencyToggle button").forEach(b=>b.onclick=()=>{data.settings.displayCurrency=b.dataset.currency;saveData();render();});

if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
matchMedia("(prefers-color-scheme: light)").addEventListener?.("change",()=>{if(data.settings.theme==="system")setTheme("system");});

setTheme(data.settings.theme);
renderIcons(document);
render();
if(!data.onboardingDone)setTimeout(showOnboarding,150);
maybeAutoRefreshRates();
setTimeout(maybeReminder,700);
setInterval(maybeReminder,60000);
})();
