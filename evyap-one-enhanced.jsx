import { useState, useEffect, useRef } from "react";

// ─── CONFIG ──────────────────────────────────────────────────────────────────
const COMPANY_CODE   = "EVYAP2025";
const ADMIN_PIN      = "232016";

const DEPARTMENTS = [
  "الإدارة","الحسابات","المبيعات","المستودع","الإنتاج",
  "الموارد البشرية","تقنية المعلومات","العمليات","التسويق","خدمة العملاء"
];

const SERVICES = [
  { id:"cleaning",    name:"النظافة",           nameEn:"Cleaning",              nameTr:"Temizlik",           icon:"🧹", color:"#0ea5e9", bg:"#e0f2fe",
    subs:["تنظيف مكتب","تنظيف قاعة اجتماعات","تنظيف دورات المياه","رفع مخلفات","تنظيف شامل"] },
  { id:"buffet",      name:"البوفيه",            nameEn:"Buffet",                nameTr:"Büfe",               icon:"☕", color:"#f59e0b", bg:"#fef3c7",
    subs:["قهوة وشاي","مياه","وجبة خفيفة","وجبة رئيسية","ضيافة اجتماع"] },
  { id:"maintenance", name:"الصيانة",            nameEn:"Maintenance",           nameTr:"Bakım",              icon:"🔧", color:"#10b981", bg:"#d1fae5",
    subs:["كهرباء","سباكة","تكييف","أثاث","أجهزة كمبيوتر","طباعة وتصوير"] },
  { id:"delivery",    name:"التوصيل بعد الدوام", nameEn:"After-Hours Delivery",  nameTr:"Mesai Sonrası Teslimat", icon:"🚗", color:"#6366f1", bg:"#ede9fe",
    subs:["توصيل للمنزل","توصيل مستندات","مهمة خارجية","توصيل طلبات"] },
  { id:"hotel_local", name:"فنادق داخل مصر",     nameEn:"Hotels in Egypt",       nameTr:"Mısır'da Oteller",   icon:"🏨", color:"#ec4899", bg:"#fce7f3",
    subs:["القاهرة","الإسكندرية","الغردقة","شرم الشيخ","الأقصر وأسوان","مرسى مطروح","العين السخنة"] },
  { id:"hotel_intl",  name:"فنادق خارج مصر",     nameEn:"International Hotels",  nameTr:"Uluslararası Oteller", icon:"🌍", color:"#14b8a6", bg:"#ccfbf1",
    subs:["الإمارات","السعودية","تركيا","أوروبا","أمريكا","آسيا","غير ذلك"] },
  { id:"flights",     name:"تذاكر الطيران",      nameEn:"Flight Tickets",        nameTr:"Uçak Biletleri",     icon:"✈️", color:"#f97316", bg:"#ffedd5",
    subs:["رحلة داخلية","رحلة دولية","رحلة عودة","تعديل حجز","إلغاء حجز"] },
  { id:"visa",        name:"استخراج فيزا",       nameEn:"Visa Processing",       nameTr:"Vize İşlemleri",     icon:"📄", color:"#8b5cf6", bg:"#f3e8ff",
    subs:["فيزا سياحية","فيزا عمل","فيزا دراسة","تجديد جواز سفر","تصديق وثائق"] },
  { id:"complaint",   name:"الشكاوى والمقترحات", nameEn:"Complaints & Suggestions", nameTr:"Şikayetler ve Öneriler", icon:"📣", color:"#ef4444", bg:"#fee2e2",
    subs:["شكوى إدارية","شكوى خدمة","شكوى موظف","مقترح تطوير","ملاحظة عامة"] },
  // NEW SERVICES
  { id:"mail_ship",   name:"شحن بريد",           nameEn:"Mail Shipping",         nameTr:"Posta Gönderimi",    icon:"📦", color:"#0891b2", bg:"#cffafe",
    subs:["شحن داخلي","شحن دولي","بريد سريع","شحن مستندات","طرود"] },
  { id:"train",       name:"حجز تذاكر قطار",     nameEn:"Train Tickets",         nameTr:"Tren Biletleri",     icon:"🚄", color:"#7c3aed", bg:"#ede9fe",
    subs:["قطار عادي","قطار مكيف","درجة أولى","درجة ثانية","قطار نوم"] },
  { id:"stationery",  name:"صرف أدوات مكتبية",   nameEn:"Office Supplies",       nameTr:"Ofis Malzemeleri",   icon:"✏️", color:"#059669", bg:"#d1fae5",
    subs:["أقلام وأوراق","ملفات ودوسيهات","طابعات وحبر","دباسات ومشابك","أدوات متنوعة"] },
];

const PRIORITIES = [
  { id:"low",    label:"عادي",  labelEn:"Normal",  labelTr:"Normal",  color:"#6b7280" },
  { id:"medium", label:"متوسط", labelEn:"Medium",  labelTr:"Orta",    color:"#f59e0b" },
  { id:"high",   label:"عاجل",  labelEn:"Urgent",  labelTr:"Acil",    color:"#ef4444" },
];

const STATUS_CFG = {
  pending:    { label:"قيد الانتظار", labelEn:"Pending",     labelTr:"Beklemede",      color:"#f59e0b", bg:"#fef3c7" },
  inprogress: { label:"جاري التنفيذ", labelEn:"In Progress",  labelTr:"İşlemde",        color:"#3b82f6", bg:"#dbeafe" },
  done:       { label:"منتهي ✓",      labelEn:"Done ✓",       labelTr:"Tamamlandı ✓",   color:"#10b981", bg:"#d1fae5" },
  rejected:   { label:"مرفوض",        labelEn:"Rejected",     labelTr:"Reddedildi",     color:"#ef4444", bg:"#fee2e2" },
};

// ─── TRANSLATIONS ────────────────────────────────────────────────────────────
const TRANSLATIONS = {
  ar: {
    appTitle: "Evyap One",
    tagline: "منصة خدمات الموظفين الداخلية",
    enterCode: "أدخل كود الشركة للدخول",
    companyCode: "كود الشركة",
    login: "دخول",
    wrongCode: "❌ الكود غير صحيح، تواصل مع IT",
    employeesOnly: "للموظفين المعتمدين في Evyap فقط",
    welcome: "مرحباً 👋",
    whatDoYouNeed: "محتاج إيه النهارده؟",
    selectService: "اختار الخدمة وابعت طلبك في ثوانٍ",
    admin: "🔐 المسؤول",
    dashboard: "📊 لوحة التحكم",
    trackRequest: "🔍 تتبع الطلب",
    back: "← رجوع",
    fullName: "اسمك الكامل *",
    department: "القسم *",
    requestType: "نوع الطلب *",
    priority: "الأولوية",
    notes: "ملاحظات إضافية",
    submit: "إرسال الطلب ✅",
    requestSent: "تم إرسال طلبك!",
    requestNumber: "رقم الطلب",
    willContact: "سيتم التواصل معك قريباً",
    home: "🏠 الرئيسية",
    adminPanel: "لوحة التحكم",
    enterAdminPin: "أدخل رمز المسؤول",
    wrongPin: "❌ الرمز غير صحيح",
    logout: "خروج",
    overview: "نظرة عامة",
    allRequests: "جميع الطلبات",
    total: "إجمالي",
    pending: "انتظار",
    inProgress: "جاري",
    done: "منتهي",
    allServices: "كل الخدمات",
    allStatuses: "كل الحالات",
    noRequests: "لا توجد طلبات",
    exportReport: "📊 تصدير تقرير",
    addUpdate: "➕ إضافة تحديث",
    updates: "التحديثات",
    searchByRequestId: "ابحث برقم الطلب",
    search: "بحث",
    notFound: "لم يتم العثور على الطلب",
    requestDetails: "تفاصيل الطلب",
    status: "الحالة",
    createdAt: "تاريخ الإنشاء",
    startedAt: "تاريخ البدء",
    completedAt: "تاريخ الإنهاء",
    duration: "المدة",
    days: "يوم",
    hours: "ساعة",
    minutes: "دقيقة",
    notStarted: "لم يبدأ",
    notCompleted: "لم ينتهي",
  },
  en: {
    appTitle: "Evyap One",
    tagline: "Internal Employee Services Platform",
    enterCode: "Enter company code to login",
    companyCode: "Company Code",
    login: "Login",
    wrongCode: "❌ Wrong code, contact IT",
    employeesOnly: "For authorized Evyap employees only",
    welcome: "Welcome 👋",
    whatDoYouNeed: "What do you need today?",
    selectService: "Select a service and submit your request in seconds",
    admin: "🔐 Admin",
    dashboard: "📊 Dashboard",
    trackRequest: "🔍 Track Request",
    back: "← Back",
    fullName: "Full Name *",
    department: "Department *",
    requestType: "Request Type *",
    priority: "Priority",
    notes: "Additional Notes",
    submit: "Submit Request ✅",
    requestSent: "Request Submitted!",
    requestNumber: "Request Number",
    willContact: "We will contact you soon",
    home: "🏠 Home",
    adminPanel: "Admin Panel",
    enterAdminPin: "Enter admin PIN",
    wrongPin: "❌ Wrong PIN",
    logout: "Logout",
    overview: "Overview",
    allRequests: "All Requests",
    total: "Total",
    pending: "Pending",
    inProgress: "In Progress",
    done: "Done",
    allServices: "All Services",
    allStatuses: "All Statuses",
    noRequests: "No requests",
    exportReport: "📊 Export Report",
    addUpdate: "➕ Add Update",
    updates: "Updates",
    searchByRequestId: "Search by request ID",
    search: "Search",
    notFound: "Request not found",
    requestDetails: "Request Details",
    status: "Status",
    createdAt: "Created At",
    startedAt: "Started At",
    completedAt: "Completed At",
    duration: "Duration",
    days: "day(s)",
    hours: "hour(s)",
    minutes: "minute(s)",
    notStarted: "Not started",
    notCompleted: "Not completed",
  },
  tr: {
    appTitle: "Evyap One",
    tagline: "Dahili Çalışan Hizmetleri Platformu",
    enterCode: "Giriş için şirket kodunu girin",
    companyCode: "Şirket Kodu",
    login: "Giriş",
    wrongCode: "❌ Yanlış kod, IT ile iletişime geçin",
    employeesOnly: "Sadece yetkili Evyap çalışanları için",
    welcome: "Hoş geldiniz 👋",
    whatDoYouNeed: "Bugün neye ihtiyacınız var?",
    selectService: "Bir hizmet seçin ve talebinizi saniyeler içinde gönderin",
    admin: "🔐 Yönetici",
    dashboard: "📊 Kontrol Paneli",
    trackRequest: "🔍 Talebi Takip Et",
    back: "← Geri",
    fullName: "Tam Adınız *",
    department: "Departman *",
    requestType: "Talep Türü *",
    priority: "Öncelik",
    notes: "Ek Notlar",
    submit: "Talep Gönder ✅",
    requestSent: "Talep Gönderildi!",
    requestNumber: "Talep Numarası",
    willContact: "Yakında sizinle iletişime geçeceğiz",
    home: "🏠 Ana Sayfa",
    adminPanel: "Yönetim Paneli",
    enterAdminPin: "Yönetici PIN'ini girin",
    wrongPin: "❌ Yanlış PIN",
    logout: "Çıkış",
    overview: "Genel Bakış",
    allRequests: "Tüm Talepler",
    total: "Toplam",
    pending: "Beklemede",
    inProgress: "İşlemde",
    done: "Tamamlandı",
    allServices: "Tüm Hizmetler",
    allStatuses: "Tüm Durumlar",
    noRequests: "Talep yok",
    exportReport: "📊 Rapor Dışa Aktar",
    addUpdate: "➕ Güncelleme Ekle",
    updates: "Güncellemeler",
    searchByRequestId: "Talep ID'si ile ara",
    search: "Ara",
    notFound: "Talep bulunamadı",
    requestDetails: "Talep Detayları",
    status: "Durum",
    createdAt: "Oluşturma Tarihi",
    startedAt: "Başlangıç Tarihi",
    completedAt: "Bitiş Tarihi",
    duration: "Süre",
    days: "gün",
    hours: "saat",
    minutes: "dakika",
    notStarted: "Başlamadı",
    notCompleted: "Tamamlanmadı",
  },
};

function uid() { return "REQ-" + Date.now().toString().slice(-7); }
function fmtDate(iso, lang = "ar") {
  const d = new Date(iso);
  const locale = lang === "ar" ? "ar-EG" : lang === "tr" ? "tr-TR" : "en-US";
  return d.toLocaleDateString(locale) + "  " + d.toLocaleTimeString(locale,{hour:"2-digit",minute:"2-digit"});
}

function calcDuration(start, end) {
  if (!start || !end) return null;
  const diff = new Date(end) - new Date(start);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  return { days, hours, minutes, totalMs: diff };
}

// ─── NOTIFICATION HELPER ─────────────────────────────────────────────────────
async function requestNotifPerm() {
  if (!("Notification" in window)) return false;
  if (Notification.permission === "granted") return true;
  const p = await Notification.requestPermission();
  return p === "granted";
}
function pushNotif(title, body) {
  if (Notification.permission === "granted") {
    new Notification(title, { body, icon: "https://img.icons8.com/fluency/48/approval.png" });
  }
}

// ─── EXPORT TO CSV ───────────────────────────────────────────────────────────
function exportToCSV(requests, lang = "ar") {
  const t = TRANSLATIONS[lang];
  const headers = [
    "ID", t.fullName, t.department, "Service", t.requestType, t.priority, t.status,
    t.createdAt, t.startedAt, t.completedAt, t.duration + " (hrs)", t.notes
  ];
  
  const rows = requests.map(r => {
    const dur = calcDuration(r.startedAt, r.completedAt);
    const durHrs = dur ? (dur.totalMs / (1000 * 60 * 60)).toFixed(2) : "-";
    return [
      r.id, r.name, r.dept,
      SERVICES.find(s => s.id === r.service)?.[lang === "ar" ? "name" : lang === "en" ? "nameEn" : "nameTr"] || r.service,
      r.sub, PRIORITIES.find(p => p.id === r.priority)?.[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"] || r.priority,
      STATUS_CFG[r.status]?.[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"] || r.status,
      fmtDate(r.createdAt, lang),
      r.startedAt ? fmtDate(r.startedAt, lang) : t.notStarted,
      r.completedAt ? fmtDate(r.completedAt, lang) : t.notCompleted,
      durHrs,
      r.notes || "-"
    ];
  });
  
  const csvContent = [headers, ...rows].map(row =>
    row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")
  ).join("\n");
  
  const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `evyap-requests-${Date.now()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,     setScreen]    = useState("gate");   // gate|home|form|success|admin|adminLogin|track
  const [requests,   setRequests]  = useState([]);
  const [form,       setForm]      = useState(emptyForm());
  const [lastReq,    setLastReq]   = useState(null);
  const [codeInput,  setCodeInput] = useState("");
  const [codeError,  setCodeError] = useState(false);
  const [pinInput,   setPinInput]  = useState("");
  const [pinError,   setPinError]  = useState(false);
  const [adminAuth,  setAdminAuth] = useState(false);
  const [adminTab,   setAdminTab]  = useState("overview"); // overview|all
  const [fSvc,       setFSvc]      = useState("all");
  const [fSt,        setFSt]       = useState("all");
  const [notifOn,    setNotifOn]   = useState(false);
  const [lang,       setLang]      = useState("ar"); // ar|en|tr
  const [trackId,    setTrackId]   = useState("");
  const [foundReq,   setFoundReq]  = useState(null);
  const [updateText, setUpdateText] = useState("");
  const [showUpdateModal, setShowUpdateModal] = useState(null);
  const prevLen = useRef(0);

  const t = TRANSLATIONS[lang];

  function emptyForm() {
    return { dept:"", service:"", sub:"", priority:"medium", notes:"", name:"", phone:"", address:"", travel:"", dates:"" };
  }

  // load
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("evyap_requests");
        if (r) { const list = JSON.parse(r.value); setRequests(list); prevLen.current = list.length; }
      } catch {}
    })();
  }, []);

  // admin polling
  useEffect(() => {
    if (!adminAuth) return;
    const iv = setInterval(async () => {
      try {
        const r = await window.storage.get("evyap_requests");
        if (r) {
          const list = JSON.parse(r.value);
          if (list.length > prevLen.current) {
            const diff = list.length - prevLen.current;
            if (notifOn) pushNotif("Evyap One 🔔", `${diff} طلب جديد وصل!`);
            prevLen.current = list.length;
            setRequests(list);
          }
        }
      } catch {}
    }, 8000);
    return () => clearInterval(iv);
  }, [adminAuth, notifOn]);

  async function save(list) {
    await window.storage.set("evyap_requests", JSON.stringify(list));
    setRequests(list);
  }

  function submitRequest() {
    if (!form.name || !form.dept || !form.service || !form.sub) return;
    const req = {
      id: uid(), ...form, status:"pending",
      createdAt: new Date().toISOString(),
      startedAt: null,
      completedAt: null,
      updates: []
    };
    const updated = [req, ...requests];
    save(updated);
    setLastReq(req);
    setForm(emptyForm());
    setScreen("success");
    if (notifOn) pushNotif(t.requestSent, `${t.requestNumber}: ${req.id}`);
  }

  function updateStatus(id, status) {
    const updated = requests.map(r => {
      if (r.id === id) {
        const newR = { ...r, status };
        if (status === "inprogress" && !r.startedAt) {
          newR.startedAt = new Date().toISOString();
        }
        if (status === "done" && !r.completedAt) {
          newR.completedAt = new Date().toISOString();
        }
        return newR;
      }
      return r;
    });
    save(updated);
  }

  function addUpdate(id, text) {
    if (!text.trim()) return;
    const updated = requests.map(r => {
      if (r.id === id) {
        return {
          ...r,
          updates: [...(r.updates || []), { text, timestamp: new Date().toISOString() }]
        };
      }
      return r;
    });
    save(updated);
    setUpdateText("");
    setShowUpdateModal(null);
  }

  function trackRequest() {
    const found = requests.find(r => r.id === trackId.trim());
    setFoundReq(found || "notfound");
  }

  const svc = SERVICES.find(s => s.id === form.service);
  const filtered = requests.filter(r =>
    (fSvc === "all" || r.service === fSvc) && (fSt === "all" || r.status === fSt)
  );
  const stats = {
    total:      requests.length,
    pending:    requests.filter(r => r.status === "pending").length,
    inprogress: requests.filter(r => r.status === "inprogress").length,
    done:       requests.filter(r => r.status === "done").length,
  };

  // ── GATE ────────────────────────────────────────────────────────────────────
  if (screen === "gate") return (
    <div style={S.gate}>
      <style>{FONT_IMPORT}</style>
      <div style={S.gateCard}>
        <div style={S.evyapLogo}>
          <span style={S.logoE}>E</span>
          <span style={S.logoText}>vyap</span>
          <span style={S.logoOne}> One</span>
        </div>
        <p style={S.gateSubtitle}>{t.tagline}</p>
        
        <div style={S.langSelector}>
          {["ar","en","tr"].map(l => (
            <button key={l} style={{...S.langBtn, background: lang===l?"#1e3a5f":"#f3f4f6", color: lang===l?"#fff":"#374151"}}
              onClick={() => setLang(l)}>
              {l === "ar" ? "🇪🇬 عربي" : l === "en" ? "🇬🇧 EN" : "🇹🇷 TR"}
            </button>
          ))}
        </div>

        <div style={S.gateDivider} />
        <p style={S.gateHint}>{t.enterCode}</p>
        <input style={S.gateInput} type="password" placeholder={t.companyCode}
          value={codeInput} onChange={e => { setCodeInput(e.target.value); setCodeError(false); }}
          onKeyDown={e => e.key === "Enter" && (codeInput === COMPANY_CODE ? setScreen("home") : setCodeError(true))} />
        {codeError && <p style={S.errTxt}>{t.wrongCode}</p>}
        <button style={S.gateBtn} onClick={() => {
          if (codeInput === COMPANY_CODE) setScreen("home");
          else setCodeError(true);
        }}>{t.login} ←</button>
        <p style={S.gateMini}>{t.employeesOnly}</p>
      </div>
    </div>
  );

  // ── HOME ────────────────────────────────────────────────────────────────────
  if (screen === "home") return (
    <div style={S.page}>
      <style>{FONT_IMPORT}</style>
      <div style={S.topBar}>
        <div style={S.topLogo}><span style={{color:"#f59e0b",fontWeight:900}}>E</span>vyap One</div>
        <div style={{display:"flex",gap:8}}>
          <button style={S.trackBtnTop} onClick={() => setScreen("track")}>{t.trackRequest}</button>
          <button style={S.adminBtnTop} onClick={() => setScreen(adminAuth ? "admin" : "adminLogin")}>
            {adminAuth ? t.dashboard : t.admin}
          </button>
        </div>
      </div>

      <div style={S.homeHero}>
        <p style={S.heroGreet}>{t.welcome}</p>
        <h1 style={S.heroTitle}>{t.whatDoYouNeed}</h1>
        <p style={S.heroSub}>{t.selectService}</p>
      </div>

      <div style={S.grid}>
        {SERVICES.map((s,i) => (
          <button key={s.id} style={{ ...S.svcCard, animationDelay:`${i*0.05}s` }}
            onClick={() => { setForm({...emptyForm(), service: s.id}); setScreen("form"); }}>
            <span style={S.svcIcon}>{s.icon}</span>
            <span style={{...S.svcName, color: s.color}}>
              {lang === "ar" ? s.name : lang === "en" ? s.nameEn : s.nameTr}
            </span>
            <span style={{...S.svcDot, background: s.color}} />
          </button>
        ))}
      </div>
    </div>
  );

  // ── TRACK REQUEST ───────────────────────────────────────────────────────────
  if (screen === "track") return (
    <div style={S.page}>
      <style>{FONT_IMPORT}</style>
      <div style={S.topBar}>
        <button style={S.backBtn} onClick={() => { setScreen("home"); setFoundReq(null); setTrackId(""); }}>
          {t.back}
        </button>
        <div style={S.topLogo}><span style={{color:"#f59e0b",fontWeight:900}}>E</span>vyap One</div>
      </div>

      <div style={S.trackWrap}>
        <h2 style={S.trackTitle}>{t.trackRequest}</h2>
        <p style={S.trackHint}>{t.searchByRequestId}</p>
        <div style={S.trackInputWrap}>
          <input style={S.trackInput} placeholder="REQ-XXXXXXX" value={trackId}
            onChange={e => setTrackId(e.target.value)}
            onKeyDown={e => e.key === "Enter" && trackRequest()} />
          <button style={S.trackBtn} onClick={trackRequest}>{t.search} 🔍</button>
        </div>

        {foundReq === "notfound" && (
          <div style={S.notFoundBox}>{t.notFound}</div>
        )}

        {foundReq && foundReq !== "notfound" && (
          <div style={S.foundReqCard}>
            <div style={{fontSize:14,fontWeight:700,color:"#9ca3af",marginBottom:8}}>{foundReq.id}</div>
            <div style={{display:"flex",gap:12,alignItems:"flex-start",marginBottom:12}}>
              <span style={{fontSize:32}}>{SERVICES.find(s=>s.id===foundReq.service)?.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:18,fontWeight:900,color:"#111"}}>{foundReq.name}</div>
                <div style={{fontSize:14,color:"#4b5563"}}>{foundReq.sub} — {foundReq.dept}</div>
              </div>
            </div>
            
            <InfoRow label={t.status}>
              <span style={{...S.badge, background:STATUS_CFG[foundReq.status].bg, color:STATUS_CFG[foundReq.status].color}}>
                {STATUS_CFG[foundReq.status][lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"]}
              </span>
            </InfoRow>
            <InfoRow label={t.createdAt}>{fmtDate(foundReq.createdAt, lang)}</InfoRow>
            <InfoRow label={t.startedAt}>{foundReq.startedAt ? fmtDate(foundReq.startedAt, lang) : t.notStarted}</InfoRow>
            <InfoRow label={t.completedAt}>{foundReq.completedAt ? fmtDate(foundReq.completedAt, lang) : t.notCompleted}</InfoRow>
            
            {foundReq.startedAt && foundReq.completedAt && (
              <InfoRow label={t.duration}>
                {(() => {
                  const dur = calcDuration(foundReq.startedAt, foundReq.completedAt);
                  if (!dur) return "-";
                  const parts = [];
                  if (dur.days > 0) parts.push(`${dur.days} ${t.days}`);
                  if (dur.hours > 0) parts.push(`${dur.hours} ${t.hours}`);
                  if (dur.minutes > 0) parts.push(`${dur.minutes} ${t.minutes}`);
                  return parts.join(", ") || "-";
                })()}
              </InfoRow>
            )}

            {foundReq.updates && foundReq.updates.length > 0 && (
              <div style={{marginTop:16}}>
                <div style={{fontWeight:700,fontSize:14,color:"#374151",marginBottom:8}}>{t.updates}:</div>
                {foundReq.updates.map((u,i) => (
                  <div key={i} style={S.updateItem}>
                    <div style={{fontSize:11,color:"#9ca3af"}}>{fmtDate(u.timestamp, lang)}</div>
                    <div style={{fontSize:13,color:"#4b5563"}}>{u.text}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  // ── FORM ────────────────────────────────────────────────────────────────────
  if (screen === "form") return (
    <div style={S.page}>
      <style>{FONT_IMPORT}</style>
      <div style={S.topBar}>
        <button style={S.backBtn} onClick={() => setScreen("home")}>{t.back}</button>
        <div style={S.topLogo}><span style={{color:"#f59e0b",fontWeight:900}}>E</span>vyap One</div>
      </div>

      <div style={{...S.formHdr, background: svc?.color}}>
        <span style={{fontSize:36}}>{svc?.icon}</span>
        <div>
          <div style={{fontSize:20,fontWeight:900,color:"#fff"}}>
            {lang === "ar" ? svc?.name : lang === "en" ? svc?.nameEn : svc?.nameTr}
          </div>
          <div style={{fontSize:13,color:"rgba(255,255,255,.8)"}}>{t.submit}</div>
        </div>
      </div>

      <div style={S.formBody}>
        <Row label={t.fullName}>
          <input style={S.inp} placeholder={t.fullName} value={form.name}
            onChange={e => setForm({...form, name:e.target.value})} />
        </Row>
        <Row label={t.department}>
          <select style={S.inp} value={form.dept} onChange={e => setForm({...form, dept:e.target.value})}>
            <option value="">{t.department}</option>
            {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </Row>
        <Row label={t.requestType}>
          <select style={S.inp} value={form.sub} onChange={e => setForm({...form, sub:e.target.value})}>
            <option value="">{t.requestType}</option>
            {svc?.subs.map(s => <option key={s}>{s}</option>)}
          </select>
        </Row>

        {/* travel fields */}
        {(svc?.id === "hotel_local" || svc?.id === "hotel_intl" || svc?.id === "flights") && (
          <>
            <Row label={lang === "ar" ? "تفاصيل الرحلة / الوجهة" : lang === "en" ? "Trip Details / Destination" : "Seyahat Detayları / Varış Noktası"}>
              <input style={S.inp} placeholder={lang === "ar" ? "من / إلى / الوجهة" : lang === "en" ? "From / To / Destination" : "Nereden / Nereye / Hedef"} value={form.travel}
                onChange={e => setForm({...form, travel:e.target.value})} />
            </Row>
            <Row label={lang === "ar" ? "التواريخ المطلوبة" : lang === "en" ? "Required Dates" : "Gerekli Tarihler"}>
              <input style={S.inp} placeholder={lang === "ar" ? "مثال: 1 يناير → 10 يناير" : lang === "en" ? "e.g., Jan 1 → Jan 10" : "örn: 1 Ocak → 10 Ocak"} value={form.dates}
                onChange={e => setForm({...form, dates:e.target.value})} />
            </Row>
          </>
        )}
        {svc?.id === "visa" && (
          <Row label={lang === "ar" ? "جواز السفر / الجنسية" : lang === "en" ? "Passport / Nationality" : "Pasaport / Uyruk"}>
            <input style={S.inp} placeholder={lang === "ar" ? "تفاصيل الوثيقة أو الجنسية" : lang === "en" ? "Document details or nationality" : "Belge detayları veya uyruk"} value={form.travel}
              onChange={e => setForm({...form, travel:e.target.value})} />
          </Row>
        )}
        {svc?.id === "delivery" && (
          <>
            <Row label={lang === "ar" ? "رقم التليفون" : lang === "en" ? "Phone Number" : "Telefon Numarası"}>
              <input style={S.inp} placeholder="01XXXXXXXXX" value={form.phone}
                onChange={e => setForm({...form, phone:e.target.value})} />
            </Row>
            <Row label={lang === "ar" ? "العنوان / الوجهة" : lang === "en" ? "Address / Destination" : "Adres / Hedef"}>
              <input style={S.inp} placeholder={lang === "ar" ? "العنوان بالتفصيل" : lang === "en" ? "Detailed address" : "Detaylı adres"} value={form.address}
                onChange={e => setForm({...form, address:e.target.value})} />
            </Row>
          </>
        )}

        <Row label={t.priority}>
          <div style={{display:"flex",gap:8}}>
            {PRIORITIES.map(p => (
              <button key={p.id} style={{...S.priBtn,
                background: form.priority===p.id ? p.color:"#f3f4f6",
                color: form.priority===p.id ? "#fff":"#6b7280",
                fontFamily:"Cairo,sans-serif"}}
                onClick={() => setForm({...form, priority:p.id})}>
                {p[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"]}
              </button>
            ))}
          </div>
        </Row>

        <Row label={t.notes}>
          <textarea style={{...S.inp, height:90, resize:"none"}} placeholder={t.notes}
            value={form.notes} onChange={e => setForm({...form, notes:e.target.value})} />
        </Row>

        <button style={{...S.bigBtn, background: svc?.color,
          opacity:(!form.name||!form.dept||!form.sub)?0.45:1}}
          disabled={!form.name||!form.dept||!form.sub}
          onClick={submitRequest}>{t.submit}</button>
      </div>
    </div>
  );

  // ── SUCCESS ─────────────────────────────────────────────────────────────────
  if (screen === "success") return (
    <div style={S.page}>
      <style>{FONT_IMPORT}</style>
      <div style={S.successWrap}>
        <div style={S.successCircle}>✅</div>
        <h2 style={S.successH}>{t.requestSent}</h2>
        <p style={{color:"#6b7280",marginBottom:8}}>{t.requestNumber}</p>
        <div style={S.reqBadge}>{lastReq?.id}</div>
        <div style={S.successMeta}>
          <Chip icon={SERVICES.find(s=>s.id===lastReq?.service)?.icon} txt={lastReq?.sub} />
          <Chip icon="🏢" txt={lastReq?.dept} />
          <Chip icon="👤" txt={lastReq?.name} />
        </div>
        <p style={{color:"#9ca3af",fontSize:13,marginBottom:20}}>{t.willContact}</p>
        <button style={{...S.bigBtn,background:"#1e3a5f"}} onClick={() => setScreen("home")}>{t.home}</button>
      </div>
    </div>
  );

  // ── ADMIN LOGIN ─────────────────────────────────────────────────────────────
  if (screen === "adminLogin") return (
    <div style={S.gate}>
      <style>{FONT_IMPORT}</style>
      <div style={S.gateCard}>
        <div style={{fontSize:52,marginBottom:8}}>🔐</div>
        <h2 style={{fontSize:22,fontWeight:900,color:"#1e3a5f",marginBottom:4}}>{t.adminPanel}</h2>
        <p style={{color:"#6b7280",marginBottom:20,fontSize:14}}>{t.enterAdminPin}</p>
        <input style={{...S.gateInput,letterSpacing:8,textAlign:"center",fontSize:22}}
          type="password" maxLength={6} placeholder="••••••" value={pinInput}
          onChange={e => { setPinInput(e.target.value); setPinError(false); }} />
        {pinError && <p style={S.errTxt}>{t.wrongPin}</p>}
        <button style={S.gateBtn} onClick={() => {
          if (pinInput === ADMIN_PIN) { setAdminAuth(true); setPinError(false); setScreen("admin"); }
          else setPinError(true);
        }}>{t.login} ←</button>
        <button style={{...S.backBtn,marginTop:12}} onClick={() => setScreen("home")}>{t.back}</button>
      </div>
    </div>
  );

  // ── ADMIN DASHBOARD ─────────────────────────────────────────────────────────
  if (screen === "admin" && adminAuth) return (
    <div style={S.page}>
      <style>{FONT_IMPORT}</style>
      <div style={S.topBar}>
        <div style={S.topLogo}><span style={{color:"#f59e0b",fontWeight:900}}>E</span>vyap One</div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          <button style={{...S.notifBtn, background: notifOn?"#10b981":"#e5e7eb", color: notifOn?"#fff":"#374151"}}
            onClick={async () => {
              const ok = await requestNotifPerm();
              if (ok) setNotifOn(!notifOn);
              else alert("يرجى السماح بالإشعارات من المتصفح أولاً");
            }}>
            {notifOn ? "🔔 ON" : "🔕 OFF"}
          </button>
          <button style={S.adminBtnTop} onClick={() => { setAdminAuth(false); setPinInput(""); setScreen("home"); }}>
            {t.logout}
          </button>
        </div>
      </div>

      <h2 style={{fontSize:20,fontWeight:900,color:"#1e3a5f",margin:"16px 0 12px",textAlign:"center"}}>
        📊 {t.adminPanel}
      </h2>

      {/* TABS */}
      <div style={S.tabsWrap}>
        <button style={{...S.tab, background: adminTab==="overview"?"#1e3a5f":"#f3f4f6", color: adminTab==="overview"?"#fff":"#374151"}}
          onClick={() => setAdminTab("overview")}>{t.overview}</button>
        <button style={{...S.tab, background: adminTab==="all"?"#1e3a5f":"#f3f4f6", color: adminTab==="all"?"#fff":"#374151"}}
          onClick={() => setAdminTab("all")}>{t.allRequests}</button>
      </div>

      {adminTab === "overview" && (
        <>
          <div style={S.statsGrid}>
            {[
              {l:t.total,      v:stats.total,      c:"#3b82f6"},
              {l:t.pending,    v:stats.pending,    c:"#f59e0b"},
              {l:t.inProgress, v:stats.inprogress, c:"#6366f1"},
              {l:t.done,       v:stats.done,       c:"#10b981"},
            ].map(s => (
              <div key={s.l} style={{...S.statBox, borderColor:s.c}}>
                <div style={{fontSize:30,fontWeight:900,color:s.c}}>{s.v}</div>
                <div style={{fontSize:12,color:"#6b7280"}}>{s.l}</div>
              </div>
            ))}
          </div>

          <div style={{padding:"0 16px 16px"}}>
            <button style={{...S.exportBtn}} onClick={() => exportToCSV(requests, lang)}>
              {t.exportReport}
            </button>
          </div>

          {/* Summary by department */}
          <div style={S.deptSummary}>
            <h3 style={{fontSize:16,fontWeight:900,color:"#1e3a5f",marginBottom:12}}>
              {lang === "ar" ? "ملخص حسب القسم" : lang === "en" ? "Summary by Department" : "Departmana Göre Özet"}
            </h3>
            {DEPARTMENTS.map(dept => {
              const deptReqs = requests.filter(r => r.dept === dept);
              if (deptReqs.length === 0) return null;
              const deptPending = deptReqs.filter(r => r.status === "pending").length;
              const deptInProgress = deptReqs.filter(r => r.status === "inprogress").length;
              const deptDone = deptReqs.filter(r => r.status === "done").length;
              return (
                <div key={dept} style={S.deptRow}>
                  <div style={{fontWeight:700,fontSize:14,color:"#374151"}}>{dept}</div>
                  <div style={{display:"flex",gap:10,fontSize:12}}>
                    <span style={{color:"#f59e0b"}}>⏳ {deptPending}</span>
                    <span style={{color:"#3b82f6"}}>🔄 {deptInProgress}</span>
                    <span style={{color:"#10b981"}}>✅ {deptDone}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {adminTab === "all" && (
        <>
          <div style={S.filtersRow}>
            <select style={S.fsel} value={fSvc} onChange={e=>setFSvc(e.target.value)}>
              <option value="all">{t.allServices}</option>
              {SERVICES.map(s=><option key={s.id} value={s.id}>{s.icon} {lang === "ar" ? s.name : lang === "en" ? s.nameEn : s.nameTr}</option>)}
            </select>
            <select style={S.fsel} value={fSt} onChange={e=>setFSt(e.target.value)}>
              <option value="all">{t.allStatuses}</option>
              {Object.entries(STATUS_CFG).map(([k,v])=><option key={k} value={k}>{v[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"]}</option>)}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div style={S.empty}>{t.noRequests}</div>
          ) : filtered.map(req => {
            const sv = SERVICES.find(s=>s.id===req.service);
            const st = STATUS_CFG[req.status];
            const pr = PRIORITIES.find(p=>p.id===req.priority);
            return (
              <div key={req.id} style={{...S.reqCard, borderRightColor: sv?.color}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontSize:12,color:"#9ca3af",fontWeight:700}}>{req.id}</span>
                  <span style={{...S.badge, background:st.bg, color:st.color}}>
                    {st[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"]}
                  </span>
                </div>
                <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:26}}>{sv?.icon}</span>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:900,fontSize:15,color:"#111"}}>{req.name}</div>
                    <div style={{fontSize:13,color:"#4b5563"}}>{req.sub} — {req.dept}</div>
                    {req.travel && <div style={{fontSize:12,color:"#6b7280"}}>✈️ {req.travel}</div>}
                    {req.dates  && <div style={{fontSize:12,color:"#6b7280"}}>📅 {req.dates}</div>}
                    {req.address && <div style={{fontSize:12,color:"#6b7280"}}>📍 {req.address}</div>}
                    {req.phone  && <div style={{fontSize:12,color:"#6b7280"}}>📞 {req.phone}</div>}
                    {req.notes  && <div style={{fontSize:12,color:"#9ca3af",fontStyle:"italic"}}>💬 {req.notes}</div>}
                  </div>
                  <span style={{width:10,height:10,borderRadius:"50%",background:pr?.color,flexShrink:0,marginTop:4}} title={pr?.label}/>
                </div>
                <div style={{fontSize:11,color:"#9ca3af",marginTop:6}}>{fmtDate(req.createdAt, lang)}</div>
                
                {/* Updates */}
                {req.updates && req.updates.length > 0 && (
                  <div style={{marginTop:10,background:"#f9fafb",borderRadius:8,padding:10}}>
                    <div style={{fontSize:12,fontWeight:700,color:"#374151",marginBottom:6}}>{t.updates}:</div>
                    {req.updates.map((u,i) => (
                      <div key={i} style={{fontSize:11,color:"#6b7280",marginBottom:4}}>
                        <span style={{color:"#9ca3af"}}>{fmtDate(u.timestamp, lang)}</span> — {u.text}
                      </div>
                    ))}
                  </div>
                )}

                <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:10}}>
                  {Object.entries(STATUS_CFG).map(([k,v])=>(
                    <button key={k} style={{...S.stBtn,
                      background: req.status===k ? v.color:"#f3f4f6",
                      color: req.status===k?"#fff":"#374151",
                      fontFamily:"Cairo,sans-serif"}}
                      onClick={()=>updateStatus(req.id,k)}>
                      {v[lang === "ar" ? "label" : lang === "en" ? "labelEn" : "labelTr"]}
                    </button>
                  ))}
                  <button style={S.updateBtn} onClick={() => setShowUpdateModal(req.id)}>
                    {t.addUpdate}
                  </button>
                </div>

                {/* Update Modal */}
                {showUpdateModal === req.id && (
                  <div style={S.modalOverlay} onClick={() => setShowUpdateModal(null)}>
                    <div style={S.modalBox} onClick={e => e.stopPropagation()}>
                      <h3 style={{fontSize:16,fontWeight:900,marginBottom:12}}>{t.addUpdate}</h3>
                      <textarea style={{...S.inp,height:80,resize:"none",marginBottom:10}}
                        placeholder={lang === "ar" ? "اكتب التحديث..." : lang === "en" ? "Write update..." : "Güncelleme yaz..."}
                        value={updateText}
                        onChange={e => setUpdateText(e.target.value)} />
                      <div style={{display:"flex",gap:8}}>
                        <button style={{...S.modalBtn,background:"#10b981",color:"#fff"}}
                          onClick={() => addUpdate(req.id, updateText)}>
                          {lang === "ar" ? "إضافة" : lang === "en" ? "Add" : "Ekle"}
                        </button>
                        <button style={{...S.modalBtn,background:"#e5e7eb",color:"#374151"}}
                          onClick={() => { setShowUpdateModal(null); setUpdateText(""); }}>
                          {lang === "ar" ? "إلغاء" : lang === "en" ? "Cancel" : "İptal"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </>
      )}
    </div>
  );

  return null;
}

function Row({label,children}) {
  return (
    <div style={{marginBottom:14}}>
      <label style={{display:"block",fontWeight:700,color:"#374151",fontSize:14,marginBottom:6}}>{label}</label>
      {children}
    </div>
  );
}

function Chip({icon,txt}) {
  return <span style={{background:"#f3f4f6",borderRadius:20,padding:"4px 12px",fontSize:13,color:"#374151"}}>{icon} {txt}</span>;
}

function InfoRow({label,children}) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #f3f4f6"}}>
      <span style={{fontSize:13,color:"#6b7280",fontWeight:600}}>{label}:</span>
      <span style={{fontSize:13,color:"#111",fontWeight:700}}>{children}</span>
    </div>
  );
}

// ─── STYLES ────────────────────────────────────────────────────────────────────
const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap'); * { box-sizing:border-box; margin:0; padding:0; font-family:'Cairo',sans-serif; }`;

const S = {
  // GATE
  gate: { minHeight:"100vh", background:"linear-gradient(135deg,#0f172a 0%,#1e3a5f 60%,#0ea5e9 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 },
  gateCard: { background:"#fff", borderRadius:28, padding:"40px 32px", maxWidth:380, width:"100%", textAlign:"center", boxShadow:"0 20px 60px rgba(0,0,0,.35)" },
  evyapLogo: { fontSize:38, fontWeight:900, color:"#1e3a5f", marginBottom:6, letterSpacing:1 },
  logoE: { color:"#f59e0b" },
  logoText: { color:"#1e3a5f" },
  logoOne: { color:"#0ea5e9", fontSize:28 },
  gateSubtitle: { color:"#6b7280", fontSize:14, marginBottom:16 },
  langSelector: { display:"flex", gap:8, justifyContent:"center", marginBottom:16 },
  langBtn: { padding:"6px 12px", borderRadius:8, border:"none", cursor:"pointer", fontSize:13, fontWeight:700, fontFamily:"Cairo,sans-serif" },
  gateDivider: { height:1, background:"#e5e7eb", margin:"0 0 20px" },
  gateHint: { color:"#374151", fontWeight:700, marginBottom:10, fontSize:15 },
  gateInput: { width:"100%", padding:"14px", borderRadius:12, border:"2px solid #e5e7eb", fontSize:16, outline:"none", direction:"rtl", fontFamily:"Cairo,sans-serif", marginBottom:8 },
  gateBtn: { width:"100%", padding:"14px", background:"linear-gradient(135deg,#1e3a5f,#0ea5e9)", color:"#fff", border:"none", borderRadius:12, fontSize:17, fontWeight:700, cursor:"pointer", marginTop:8, fontFamily:"Cairo,sans-serif" },
  gateMini: { color:"#9ca3af", fontSize:12, marginTop:14 },
  errTxt: { color:"#ef4444", fontSize:13, marginTop:4, marginBottom:8 },

  // SHELL
  page: { minHeight:"100vh", background:"#f8fafc", direction:"rtl", maxWidth:560, margin:"0 auto", paddingBottom:40 },
  topBar: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 16px", background:"#fff", boxShadow:"0 1px 8px rgba(0,0,0,.07)", position:"sticky", top:0, zIndex:10 },
  topLogo: { fontSize:20, fontWeight:900, color:"#1e3a5f" },
  adminBtnTop: { background:"#1e3a5f", color:"#fff", border:"none", borderRadius:10, padding:"8px 16px", fontSize:13, cursor:"pointer", fontWeight:700, fontFamily:"Cairo,sans-serif" },
  trackBtnTop: { background:"#0ea5e9", color:"#fff", border:"none", borderRadius:10, padding:"8px 16px", fontSize:13, cursor:"pointer", fontWeight:700, fontFamily:"Cairo,sans-serif" },
  backBtn: { background:"none", border:"none", color:"#0ea5e9", cursor:"pointer", fontSize:15, fontWeight:700, fontFamily:"Cairo,sans-serif" },
  notifBtn: { border:"none", borderRadius:10, padding:"8px 12px", fontSize:13, cursor:"pointer", fontWeight:700, fontFamily:"Cairo,sans-serif" },

  // HOME
  homeHero: { background:"linear-gradient(135deg,#1e3a5f,#0ea5e9)", padding:"28px 20px 24px", color:"#fff", textAlign:"center" },
  heroGreet: { fontSize:16, opacity:.85, marginBottom:4 },
  heroTitle: { fontSize:28, fontWeight:900, margin:"0 0 6px" },
  heroSub: { fontSize:14, opacity:.8 },
  grid: { display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, padding:16 },
  svcCard: { background:"#fff", borderRadius:16, padding:"20px 8px 16px", border:"1.5px solid #f0f0f0", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:6, boxShadow:"0 2px 10px rgba(0,0,0,.06)", animation:"fadeUp .4s both" },
  svcIcon: { fontSize:30 },
  svcName: { fontSize:13, fontWeight:700, textAlign:"center" },
  svcDot: { width:6, height:6, borderRadius:"50%", marginTop:2 },

  // TRACK
  trackWrap: { background:"#fff", margin:16, borderRadius:20, padding:24, boxShadow:"0 4px 20px rgba(0,0,0,.07)" },
  trackTitle: { fontSize:22, fontWeight:900, color:"#1e3a5f", marginBottom:6, textAlign:"center" },
  trackHint: { fontSize:14, color:"#6b7280", marginBottom:16, textAlign:"center" },
  trackInputWrap: { display:"flex", gap:8, marginBottom:20 },
  trackInput: { flex:1, padding:"12px 14px", borderRadius:10, border:"1.5px solid #e5e7eb", fontSize:15, outline:"none", background:"#f9fafb", direction:"ltr", fontFamily:"monospace", textAlign:"center" },
  trackBtn: { padding:"12px 24px", background:"#0ea5e9", color:"#fff", border:"none", borderRadius:10, fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Cairo,sans-serif" },
  notFoundBox: { background:"#fee2e2", color:"#991b1b", padding:20, borderRadius:12, textAlign:"center", fontWeight:700, fontSize:15 },
  foundReqCard: { background:"#f9fafb", borderRadius:16, padding:20, border:"2px solid #e5e7eb" },
  updateItem: { background:"#fff", borderRadius:8, padding:8, marginBottom:6, border:"1px solid #e5e7eb" },

  // FORM
  formHdr: { display:"flex", gap:14, alignItems:"center", padding:"20px 16px", color:"#fff" },
  formBody: { background:"#fff", margin:16, borderRadius:20, padding:20, boxShadow:"0 4px 20px rgba(0,0,0,.07)" },
  inp: { width:"100%", padding:"12px 14px", borderRadius:10, border:"1.5px solid #e5e7eb", fontSize:15, outline:"none", background:"#f9fafb", direction:"rtl", fontFamily:"Cairo,sans-serif" },
  priBtn: { flex:1, padding:"10px 0", borderRadius:8, border:"none", cursor:"pointer", fontWeight:700, fontSize:14 },
  bigBtn: { width:"100%", marginTop:20, color:"#fff", border:"none", borderRadius:14, padding:"16px", fontSize:17, fontWeight:700, cursor:"pointer", fontFamily:"Cairo,sans-serif" },

  // SUCCESS
  successWrap: { background:"#fff", margin:"40px 16px 16px", borderRadius:24, padding:32, textAlign:"center", boxShadow:"0 8px 32px rgba(0,0,0,.1)" },
  successCircle: { fontSize:72, marginBottom:16 },
  successH: { fontSize:26, fontWeight:900, color:"#1e3a5f", margin:"0 0 8px" },
  reqBadge: { background:"#dbeafe", color:"#1d4ed8", fontWeight:900, fontSize:22, borderRadius:12, padding:"10px 24px", display:"inline-block", marginBottom:16, letterSpacing:2 },
  successMeta: { display:"flex", flexWrap:"wrap", justifyContent:"center", gap:8, marginBottom:16 },

  // ADMIN
  tabsWrap: { display:"flex", gap:8, padding:"0 16px 16px", justifyContent:"center" },
  tab: { flex:1, padding:"10px 16px", borderRadius:10, border:"none", cursor:"pointer", fontWeight:700, fontSize:14, fontFamily:"Cairo,sans-serif" },
  statsGrid: { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, padding:"0 16px 16px" },
  statBox: { background:"#fff", borderRadius:14, padding:"14px 8px", textAlign:"center", border:"2px solid", boxShadow:"0 2px 8px rgba(0,0,0,.06)" },
  exportBtn: { width:"100%", background:"#10b981", color:"#fff", border:"none", borderRadius:12, padding:"14px", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"Cairo,sans-serif" },
  deptSummary: { background:"#fff", margin:"0 16px 16px", borderRadius:16, padding:16, boxShadow:"0 2px 12px rgba(0,0,0,.07)" },
  deptRow: { display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f3f4f6" },
  filtersRow: { display:"flex", gap:10, padding:"0 16px 14px" },
  fsel: { flex:1, padding:"10px 12px", borderRadius:10, border:"1.5px solid #e5e7eb", fontSize:13, fontFamily:"Cairo,sans-serif", direction:"rtl", background:"#fff" },
  empty: { textAlign:"center", padding:60, color:"#9ca3af", fontSize:18 },
  reqCard: { background:"#fff", borderRadius:16, margin:"0 16px 14px", padding:16, boxShadow:"0 2px 12px rgba(0,0,0,.07)", borderRight:"5px solid" },
  badge: { fontSize:12, fontWeight:700, padding:"4px 10px", borderRadius:20 },
  stBtn: { flex:1, padding:"8px 4px", borderRadius:8, border:"none", cursor:"pointer", fontWeight:600, fontSize:12, minWidth:60 },
  updateBtn: { flex:1, padding:"8px 4px", borderRadius:8, border:"none", cursor:"pointer", fontWeight:600, fontSize:12, minWidth:60, background:"#0ea5e9", color:"#fff", fontFamily:"Cairo,sans-serif" },
  
  // MODAL
  modalOverlay: { position:"fixed", top:0, left:0, right:0, bottom:0, background:"rgba(0,0,0,.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:999 },
  modalBox: { background:"#fff", borderRadius:20, padding:24, maxWidth:400, width:"90%", boxShadow:"0 10px 40px rgba(0,0,0,.3)" },
  modalBtn: { flex:1, padding:"12px", borderRadius:10, border:"none", cursor:"pointer", fontWeight:700, fontSize:15, fontFamily:"Cairo,sans-serif" },
};
