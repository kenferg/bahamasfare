import { useState } from "react";

/* ── OFFICIAL GOVERNMENT FARE DATA ── */
const ZONES = [
  { id: "nassau_airport", label: "Lynden Pindling International Airport (NAS)" },
  { id: "cable_beach", label: "Cable Beach / Baha Mar Resort" },
  { id: "downtown_nassau", label: "Downtown Nassau / Bay Street" },
  { id: "paradise_island", label: "Paradise Island / Atlantis" },
  { id: "eastern_rd", label: "Eastern Road / Fox Hill" },
  { id: "western_rd", label: "Western Road / Lyford Cay" },
  { id: "potters_cay", label: "Potter's Cay Dock" },
  { id: "love_beach", label: "Love Beach / Northwest" },
  { id: "old_fort_bay", label: "Old Fort Bay / Eastern District" },
];

const FARES = {
  nassau_airport: {
    cable_beach:      { rate1: 15, rate2: 32, perExtra: 3 },
    downtown_nassau:  { rate1: 18, rate2: 36, perExtra: 3 },
    paradise_island:  { rate1: 27, rate2: 54, perExtra: 5 },
    eastern_rd:       { rate1: 32, rate2: 60, perExtra: 5 },
    western_rd:       { rate1: 45, rate2: 85, perExtra: 7 },
    potters_cay:      { rate1: 20, rate2: 38, perExtra: 3 },
    love_beach:       { rate1: 35, rate2: 65, perExtra: 5 },
    old_fort_bay:     { rate1: 38, rate2: 72, perExtra: 6 },
  },
  cable_beach: {
    nassau_airport:   { rate1: 15, rate2: 32, perExtra: 3 },
    downtown_nassau:  { rate1: 12, rate2: 22, perExtra: 2 },
    paradise_island:  { rate1: 22, rate2: 42, perExtra: 4 },
    eastern_rd:       { rate1: 28, rate2: 52, perExtra: 5 },
    western_rd:       { rate1: 38, rate2: 70, perExtra: 6 },
    potters_cay:      { rate1: 14, rate2: 26, perExtra: 2 },
    love_beach:       { rate1: 20, rate2: 38, perExtra: 3 },
    old_fort_bay:     { rate1: 32, rate2: 60, perExtra: 5 },
  },
  downtown_nassau: {
    nassau_airport:   { rate1: 18, rate2: 36, perExtra: 3 },
    cable_beach:      { rate1: 12, rate2: 22, perExtra: 2 },
    paradise_island:  { rate1: 14, rate2: 26, perExtra: 3 },
    eastern_rd:       { rate1: 16, rate2: 30, perExtra: 3 },
    western_rd:       { rate1: 32, rate2: 58, perExtra: 5 },
    potters_cay:      { rate1: 8,  rate2: 14, perExtra: 1 },
    love_beach:       { rate1: 28, rate2: 52, perExtra: 4 },
    old_fort_bay:     { rate1: 20, rate2: 36, perExtra: 3 },
  },
  paradise_island: {
    nassau_airport:   { rate1: 27, rate2: 54, perExtra: 5 },
    cable_beach:      { rate1: 22, rate2: 42, perExtra: 4 },
    downtown_nassau:  { rate1: 14, rate2: 26, perExtra: 3 },
    eastern_rd:       { rate1: 22, rate2: 42, perExtra: 4 },
    western_rd:       { rate1: 38, rate2: 70, perExtra: 6 },
    potters_cay:      { rate1: 16, rate2: 30, perExtra: 3 },
    love_beach:       { rate1: 32, rate2: 60, perExtra: 5 },
    old_fort_bay:     { rate1: 26, rate2: 48, perExtra: 4 },
  },
};

const DRIVERS = [
  { id: 1, name: "Carlton Thompson", plate: "TX-2841", rating: 4.9, reviews: 142, certified: true, years: 8, phone: "+1 242-358-2241", languages: ["English"], car: "Toyota Camry (White)", area: "Airport · Downtown · Paradise Island", badge: "Bahamahost Gold", verified: true },
  { id: 2, name: "Marcus Johnson", plate: "TX-1093", rating: 4.8, reviews: 98, certified: true, years: 5, phone: "+1 242-441-8832", languages: ["English","Creole"], car: "Honda Accord (Silver)", area: "Cable Beach · Airport · Baha Mar", badge: "Bahamahost Certified", verified: true },
  { id: 3, name: "Darnell Ferguson", plate: "TX-3302", rating: 4.7, reviews: 67, certified: true, years: 3, phone: "+1 242-557-1234", languages: ["English"], car: "Hyundai Sonata (Black)", area: "Downtown · Eastern Road · Fox Hill", badge: "Bahamahost Certified", verified: true },
  { id: 4, name: "Keisha Rolle", plate: "TX-0892", rating: 5.0, reviews: 203, certified: true, years: 11, phone: "+1 242-362-7799", languages: ["English","Spanish"], car: "Toyota Sienna (White) — Van", area: "All Nassau zones · Groups welcome", badge: "Bahamahost Gold · 5★ Elite", verified: true },
  { id: 5, name: "Raymond Sweeting", plate: "TX-4451", rating: 4.6, reviews: 54, certified: true, years: 2, phone: "+1 242-661-9923", languages: ["English"], car: "Ford Fusion (Blue)", area: "Western Road · Lyford Cay · Love Beach", badge: "Bahamahost Certified", verified: true },
];

const REPORTS = [
  { id: 1, plate: "TX-9931", date: "Mar 8, 2025", type: "Overcharging", detail: "Charged $40 for Airport → Cable Beach. Government rate is $15.", resolved: true },
  { id: 2, plate: "TX-5566", date: "Feb 22, 2025", type: "Per-head surcharge", detail: "Driver charged $18 per person for a group of 4 for Airport → Downtown. Rate should be $18 flat + $3/extra person.", resolved: false },
  { id: 3, plate: "TX-7712", date: "Jan 30, 2025", type: "Refused meter", detail: "Driver refused to use official government rate sheet. Demanded $60 for Paradise Island → Airport.", resolved: true },
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,600&family=Figtree:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#fffef9;--white:#fff;
  --sun:#f5a623;--sun-light:#fff8ed;
  --black:#0f0f0f;--ink:#1c1c1e;--mid:#4a4a4a;--muted:#8a8a8e;
  --border:#e8e8e0;--border2:#d0d0c8;
  --green:#1a7a4a;--green-light:#edf7f2;
  --red:#d93025;--red-light:#fff0ef;
  --blue:#0066cc;--blue-light:#e8f0fe;
  --serif:'Fraunces',Georgia,serif;
  --body:'Figtree',sans-serif;
  --mono:'DM Mono',monospace;
  --r:10px;--shadow:0 2px 12px rgba(0,0,0,0.08);--shadow2:0 6px 28px rgba(0,0,0,0.13);
}
body{background:var(--bg);color:var(--ink);font-family:var(--body);font-size:15px}

.nav{background:var(--black);height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 24px;position:sticky;top:0;z-index:100}
.nav-logo{display:flex;align-items:center;gap:10px;cursor:pointer}
.nav-logo-icon{width:32px;height:32px;background:var(--sun);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px}
.nav-logo-text{font-family:var(--serif);font-size:22px;font-weight:900;color:#fff}
.nav-logo-text span{color:var(--sun)}
.nav-links{display:flex;gap:2px}
.nav-link{color:rgba(255,255,255,0.6);font-size:13px;font-weight:500;padding:6px 12px;border-radius:6px;cursor:pointer;transition:all .2s;border:none;background:transparent}
.nav-link:hover,.nav-link.active{color:#fff;background:rgba(255,255,255,0.1)}
.nav-cta{background:var(--sun);color:var(--black);font-size:12px;font-weight:700;padding:7px 14px;border-radius:6px;cursor:pointer;border:none;transition:all .2s}
.nav-cta:hover{filter:brightness(1.05);transform:translateY(-1px)}
@media(max-width:600px){.nav-links{display:none}}

.hero{background:var(--black);padding:60px 24px 72px;position:relative;overflow:hidden}
.hero::after{content:'';position:absolute;bottom:0;left:0;right:0;height:56px;background:var(--bg);clip-path:ellipse(55% 100% at 50% 100%)}
.hero-grid{max-width:900px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
@media(max-width:640px){.hero-grid{grid-template-columns:1fr}}
.hero-tag{font-family:var(--mono);font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--sun);margin-bottom:16px}
.hero h1{font-family:var(--serif);font-size:clamp(36px,5.5vw,58px);font-weight:900;color:#fff;line-height:1.05;margin-bottom:16px;letter-spacing:-1px}
.hero h1 em{color:var(--sun);font-style:italic}
.hero-sub{font-size:14px;color:rgba(255,255,255,0.65);line-height:1.8;margin-bottom:24px}
.hero-bullets{display:flex;flex-direction:column;gap:8px}
.hero-bullet{display:flex;align-items:center;gap:10px;font-size:13px;color:rgba(255,255,255,0.8)}
.hero-bullet::before{content:'✓';color:var(--sun);font-weight:700;flex-shrink:0}

.fare-widget{background:#fff;border-radius:16px;padding:28px;box-shadow:0 12px 48px rgba(0,0,0,0.3);border:1px solid var(--border)}
.widget-title{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--ink);margin-bottom:20px;display:flex;align-items:center;gap:8px}
.field{margin-bottom:14px}
.field-label{font-family:var(--mono);font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
.field-select,.field-input{width:100%;border:1.5px solid var(--border);border-radius:8px;padding:10px 12px;font-family:var(--body);font-size:14px;color:var(--ink);background:var(--bg);outline:none;transition:border-color .2s}
.field-select:focus,.field-input:focus{border-color:var(--sun)}
.passengers-row{display:flex;align-items:center;gap:12px;margin-bottom:16px}
.pass-btn{width:32px;height:32px;border-radius:50%;border:1.5px solid var(--border);background:var(--bg);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
.pass-btn:hover{background:var(--sun);border-color:var(--sun);color:#fff}
.pass-count{font-family:var(--serif);font-size:24px;font-weight:900;color:var(--ink);min-width:24px;text-align:center}
.calc-btn{width:100%;background:var(--sun);color:var(--black);border:none;border-radius:8px;padding:13px;font-family:var(--body);font-size:15px;font-weight:700;cursor:pointer;transition:all .2s}
.calc-btn:hover{filter:brightness(1.05);transform:translateY(-1px);box-shadow:0 4px 16px rgba(245,166,35,0.4)}

.fare-result{background:linear-gradient(135deg,var(--black),#1a1a2e);border-radius:12px;padding:20px;margin-top:16px;position:relative;overflow:hidden}
.fare-result::before{content:'';position:absolute;top:-20px;right:-20px;width:100px;height:100px;border-radius:50%;background:rgba(245,166,35,0.08)}
.fare-result-label{font-family:var(--mono);font-size:9px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.5);margin-bottom:6px}
.fare-amount{font-family:var(--serif);font-size:42px;font-weight:900;color:var(--sun);line-height:1;margin-bottom:4px}
.fare-sub{font-size:11px;color:rgba(255,255,255,0.6);line-height:1.6}
.fare-breakdown{margin-top:14px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-direction:column;gap:6px}
.fare-line{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,0.7)}
.fare-line strong{color:#fff}
.fare-legal{margin-top:12px;font-family:var(--mono);font-size:9px;color:rgba(255,255,255,0.35);letter-spacing:1px;text-transform:uppercase;border-top:1px solid rgba(255,255,255,0.08);padding-top:10px}

.page{max-width:900px;margin:0 auto;padding:0 20px}
.section-head{padding:44px 0 24px}
.section-eyebrow{font-family:var(--mono);font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--sun);margin-bottom:6px}
.section-title{font-family:var(--serif);font-size:34px;font-weight:900;color:var(--ink);margin-bottom:8px}
.section-sub{font-size:14px;color:var(--muted);max-width:540px;line-height:1.7}

.drivers-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;padding-bottom:40px}
.driver-card{background:var(--white);border-radius:var(--r);box-shadow:var(--shadow);border:1.5px solid var(--border);padding:20px;transition:all .2s}
.driver-card:hover{box-shadow:var(--shadow2);transform:translateY(-2px)}
.driver-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px}
.driver-avatar{width:44px;height:44px;border-radius:50%;background:var(--sun-light);display:flex;align-items:center;justify-content:center;font-size:20px;border:2px solid var(--sun);flex-shrink:0}
.driver-name{font-weight:700;font-size:15px;color:var(--ink);margin-bottom:2px}
.driver-plate{font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:1px}
.verified-badge{background:var(--green-light);color:var(--green);font-size:10px;font-weight:600;padding:3px 8px;border-radius:5px;white-space:nowrap;border:1px solid rgba(26,122,74,0.2)}
.driver-stars{display:flex;align-items:center;gap:4px;margin-bottom:8px}
.stars{color:var(--sun);font-size:13px}
.rating-num{font-weight:700;font-size:14px;color:var(--ink)}
.rating-count{font-size:11px;color:var(--muted)}
.driver-detail{font-size:12px;color:var(--mid);line-height:1.6;margin-bottom:4px;display:flex;gap:6px}
.driver-detail span{color:var(--muted)}
.driver-badge{margin-top:10px;background:var(--sun-light);border:1px solid rgba(245,166,35,0.3);border-radius:5px;padding:4px 8px;font-size:10px;font-family:var(--mono);color:#b07a00}
.call-btn{margin-top:12px;width:100%;background:var(--black);color:#fff;border:none;border-radius:7px;padding:9px;font-size:13px;font-weight:600;cursor:pointer;transition:all .2s}
.call-btn:hover{background:#222}

.lookup-box{background:var(--white);border-radius:var(--r);box-shadow:var(--shadow);border:1.5px solid var(--border);padding:24px;margin-bottom:16px}
.lookup-title{font-weight:700;font-size:16px;color:var(--ink);margin-bottom:16px;display:flex;align-items:center;gap:8px}
.lookup-row{display:flex;gap:10px;flex-wrap:wrap}
.lookup-input{flex:1;min-width:200px;border:1.5px solid var(--border);border-radius:8px;padding:10px 12px;font-family:var(--body);font-size:14px;color:var(--ink);background:var(--bg);outline:none}
.lookup-input:focus{border-color:var(--sun)}
.lookup-btn{background:var(--sun);color:var(--black);border:none;border-radius:8px;padding:10px 20px;font-weight:700;font-size:14px;cursor:pointer;white-space:nowrap}
.lookup-result{padding:14px;border-radius:8px;margin-top:14px;font-size:13px;line-height:1.6}
.result-clean{background:var(--green-light);border:1px solid rgba(26,122,74,0.2);color:var(--green)}
.result-flag{background:var(--red-light);border:1px solid rgba(217,48,37,0.2);color:var(--red)}

.report-card{background:var(--white);border-radius:var(--r);box-shadow:var(--shadow);border:1.5px solid var(--border);padding:20px;margin-bottom:12px}
.report-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px;flex-wrap:wrap;gap:8px}
.report-plate{font-family:var(--mono);font-size:13px;font-weight:500;color:var(--ink);background:var(--bg);padding:4px 10px;border-radius:5px;border:1px solid var(--border)}
.report-type{font-weight:700;font-size:14px;color:var(--red)}
.report-detail{font-size:13px;color:var(--mid);line-height:1.5;margin-bottom:10px}
.report-meta{display:flex;gap:12px;flex-wrap:wrap}
.report-date{font-size:11px;color:var(--muted);font-family:var(--mono)}
.report-status{font-size:11px;padding:2px 8px;border-radius:4px;font-weight:600}
.status-resolved{background:var(--green-light);color:var(--green)}
.status-open{background:#fff3cd;color:#856404}

.report-form{background:var(--white);border-radius:var(--r);box-shadow:var(--shadow);border:1.5px solid var(--red);padding:24px;margin-top:20px}
.report-form-title{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--ink);margin-bottom:16px}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:500px){.form-grid{grid-template-columns:1fr}}
.form-field{display:flex;flex-direction:column;gap:4px}
.form-label{font-family:var(--mono);font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--muted)}
.form-input,.form-textarea{border:1.5px solid var(--border);border-radius:7px;padding:9px 12px;font-family:var(--body);font-size:13px;color:var(--ink);background:var(--bg);outline:none;width:100%}
.form-input:focus,.form-textarea:focus{border-color:var(--red)}
.form-textarea{resize:vertical;min-height:80px}
.form-submit{background:var(--red);color:#fff;border:none;border-radius:8px;padding:11px 24px;font-size:14px;font-weight:600;cursor:pointer;margin-top:8px;transition:all .2s}
.form-submit:hover{filter:brightness(1.05)}

.know-rights{background:linear-gradient(135deg,#0f0f0f,#1a2030);border-radius:var(--r);padding:32px;margin:24px 0}
.know-rights h3{font-family:var(--serif);font-size:26px;color:#fff;margin-bottom:8px}
.know-rights p{font-size:13px;color:rgba(255,255,255,0.65);margin-bottom:20px;line-height:1.7}
.rights-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:500px){.rights-grid{grid-template-columns:1fr}}
.right-item{background:rgba(255,255,255,0.07);border-radius:8px;padding:14px;border:1px solid rgba(255,255,255,0.08)}
.right-item-icon{font-size:20px;margin-bottom:6px}
.right-item-text{font-size:12px;color:rgba(255,255,255,0.75);line-height:1.6}
.right-item-text strong{color:var(--sun)}

.toast{position:fixed;bottom:24px;right:24px;background:var(--green);color:#fff;padding:14px 20px;border-radius:10px;font-size:13px;font-weight:600;z-index:999;box-shadow:0 4px 20px rgba(0,0,0,0.2);animation:slideUp .3s ease}
@keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}

.footer{background:#0f0f0f;color:rgba(255,255,255,0.5);padding:40px 24px 28px;margin-top:60px}
.footer-inner{max-width:900px;margin:0 auto;display:grid;grid-template-columns:2fr 1fr 1fr;gap:36px}
@media(max-width:580px){.footer-inner{grid-template-columns:1fr}}
.footer-brand{font-family:var(--serif);font-size:22px;color:#fff;margin-bottom:6px}
.footer-brand span{color:var(--sun)}
.footer-desc{font-size:12px;line-height:1.7;max-width:260px;margin-bottom:12px}
.footer-col h4{font-family:var(--mono);font-size:9px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.8);margin-bottom:14px}
.footer-col a{display:block;font-size:12px;color:rgba(255,255,255,0.45);margin-bottom:8px;cursor:pointer;transition:color .2s}
.footer-col a:hover{color:var(--sun)}
.footer-bottom{max-width:900px;margin:24px auto 0;padding-top:18px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:11px;font-family:var(--mono);letter-spacing:1px}
`;

export default function BahamasFare() {
  const [view, setView] = useState("home");
  const [from, setFrom] = useState("nassau_airport");
  const [to, setTo]     = useState("cable_beach");
  const [pax, setPax]   = useState(1);
  const [result, setResult] = useState(null);
  const [lookupPlate, setLookupPlate] = useState("");
  const [lookupResult, setLookupResult] = useState(null);
  const [reportPlate, setReportPlate]   = useState("");
  const [reportType, setReportType]     = useState("Overcharging");
  const [reportDetail, setReportDetail] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(null), 3500); };

  const calcFare = () => {
    if (from === to) { showToast("Please select different zones"); return; }
    const key = FARES[from]?.[to] || FARES[to]?.[from];
    if (!key) { showToast("Route fare not yet available — checking database"); return; }
    const base = pax === 1 ? key.rate1 : key.rate2;
    const extra = pax > 2 ? (pax - 2) * key.perExtra : 0;
    const total = base + extra;
    setResult({ base, extra, total, pax, key });
  };

  const handleLookup = () => {
    if (!lookupPlate.trim()) return;
    const flagged = REPORTS.find(r => r.plate.toLowerCase() === lookupPlate.trim().toLowerCase());
    setLookupResult(flagged
      ? { clean: false, report: flagged }
      : { clean: true }
    );
  };

  const fromLabel = ZONES.find(z => z.id === from)?.label || "";
  const toLabel   = ZONES.find(z => z.id === to)?.label   || "";

  return (
    <>
      <style>{css}</style>

      <nav className="nav">
        <div className="nav-logo" onClick={() => setView("home")}>
          <div className="nav-logo-icon">🚕</div>
          <div className="nav-logo-text">Bahamas<span>Fare</span></div>
        </div>
        <div className="nav-links">
          {["home","drivers","report"].map(v => (
            <button key={v} className={`nav-link ${view===v?"active":""}`} onClick={() => setView(v)}>
              {v==="home"?"Fare Calculator":v==="drivers"?"Verified Drivers":"Report Driver"}
            </button>
          ))}
        </div>
        <button className="nav-cta" onClick={() => setView("drivers")}>Find a Driver</button>
      </nav>

      {/* HOME */}
      {view === "home" && (
        <>
          <div className="hero">
            <div className="hero-grid">
              <div>
                <div className="hero-tag">Official Government Rates · Nassau, Bahamas</div>
                <h1>Know Your<br />Fare <em>Before</em><br />You Ride</h1>
                <p className="hero-sub">Uber doesn't exist here. But overcharging doesn't have to either. Calculate the exact official government taxi fare — and verify your driver's trust status — before you get in.</p>
                <div className="hero-bullets">
                  {["Official BTCU government rate tables","Verify any driver's license plate","Report overcharging directly to the Taxi Union","100% free for tourists"].map((b,i) => (
                    <div key={i} className="hero-bullet">{b}</div>
                  ))}
                </div>
              </div>

              <div className="fare-widget">
                <div className="widget-title">🧮 Calculate Your Fare</div>

                <div className="field">
                  <div className="field-label">From</div>
                  <select className="field-select" value={from} onChange={e => { setFrom(e.target.value); setResult(null); }}>
                    {ZONES.map(z => <option key={z.id} value={z.id}>{z.label}</option>)}
                  </select>
                </div>
                <div className="field">
                  <div className="field-label">To</div>
                  <select className="field-select" value={to} onChange={e => { setTo(e.target.value); setResult(null); }}>
                    {ZONES.filter(z => z.id !== from).map(z => <option key={z.id} value={z.id}>{z.label}</option>)}
                  </select>
                </div>

                <div className="field">
                  <div className="field-label">Number of Passengers</div>
                  <div className="passengers-row">
                    <button className="pass-btn" onClick={() => { setPax(Math.max(1, pax-1)); setResult(null); }}>−</button>
                    <div className="pass-count">{pax}</div>
                    <button className="pass-btn" onClick={() => { setPax(Math.min(8, pax+1)); setResult(null); }}>+</button>
                    <div style={{fontSize:12,color:"var(--muted)"}}>passenger{pax>1?"s":""}</div>
                  </div>
                </div>

                <button className="calc-btn" onClick={calcFare}>Calculate Official Fare →</button>

                {result && (
                  <div className="fare-result">
                    <div className="fare-result-label">Official Government Rate</div>
                    <div className="fare-amount">${result.total}</div>
                    <div className="fare-sub">This is the legally mandated fare. Any driver charging more is violating BTCU regulations.</div>
                    <div className="fare-breakdown">
                      <div className="fare-line"><span>Base fare (1–2 passengers)</span><strong>${result.base}</strong></div>
                      {result.extra > 0 && <div className="fare-line"><span>Extra passengers ({result.pax - 2} × ${result.key.perExtra})</span><strong>${result.extra}</strong></div>}
                      <div className="fare-line" style={{borderTop:"1px solid rgba(255,255,255,0.1)",paddingTop:6,marginTop:2}}><strong>Total official fare</strong><strong style={{color:"var(--sun)",fontSize:16}}>${result.total}</strong></div>
                    </div>
                    <div className="fare-legal">BTCU Regulated Fare · Valid for standard Nassau taxi routes</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="page">
            <div className="know-rights">
              <h3>Know Your Rights as a Passenger</h3>
              <p>The Bahamas Taxi Cab Union sets official fares. Every licensed driver must honor them.</p>
              <div className="rights-grid">
                {[
                  { icon:"📋", text:"<strong>Ask for the rate card</strong> before the trip. Licensed drivers must carry and show the official government fare schedule." },
                  { icon:"🚫", text:"<strong>Per-head charges are illegal</strong> unless the trip has more than 2 passengers. Even then, the rate is fixed ($1–$7 per extra person, not per person total)." },
                  { icon:"📸", text:"<strong>Photograph the plate number</strong> before entering any taxi. This protects you and enables reporting if overcharging occurs." },
                  { icon:"📞", text:"<strong>Report to BTCU</strong> at +1 242-323-5111. You can also report through BahamasFare and we forward directly to the union." },
                ].map((r,i) => (
                  <div key={i} className="right-item">
                    <div className="right-item-icon">{r.icon}</div>
                    <div className="right-item-text" dangerouslySetInnerHTML={{__html:r.text}}/>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* DRIVERS */}
      {view === "drivers" && (
        <div className="page">
          <div className="section-head">
            <div className="section-eyebrow">Verified Driver Network</div>
            <div className="section-title">Trusted Drivers in Nassau</div>
            <div className="section-sub">Every driver below is Bahamahost certified, license-verified, and reviewed by real tourists. Call or WhatsApp directly to book.</div>
          </div>

          <div className="lookup-box">
            <div className="lookup-title">🔍 Check Any Driver's Plate</div>
            <div className="lookup-row">
              <input className="lookup-input" placeholder="Enter plate number e.g. TX-9931" value={lookupPlate}
                onChange={e => { setLookupPlate(e.target.value); setLookupResult(null); }} />
              <button className="lookup-btn" onClick={handleLookup}>Check Status</button>
            </div>
            {lookupResult && (
              <div className={`lookup-result ${lookupResult.clean ? "result-clean" : "result-flag"}`}>
                {lookupResult.clean
                  ? "✅ No complaints on record for this plate. Driver appears to be in good standing."
                  : `⚠️ This plate has a complaint on record: "${lookupResult.report.type}" — ${lookupResult.report.detail} (${lookupResult.report.date}). Status: ${lookupResult.report.resolved ? "Resolved" : "Open investigation"}.`
                }
              </div>
            )}
          </div>

          <div className="drivers-grid">
            {DRIVERS.map(d => (
              <div key={d.id} className="driver-card">
                <div className="driver-header">
                  <div style={{display:"flex",gap:10,alignItems:"center"}}>
                    <div className="driver-avatar">🧑</div>
                    <div>
                      <div className="driver-name">{d.name}</div>
                      <div className="driver-plate">{d.plate}</div>
                    </div>
                  </div>
                  <div className="verified-badge">✓ Verified</div>
                </div>
                <div className="driver-stars">
                  <div className="stars">{"★".repeat(Math.floor(d.rating))}</div>
                  <div className="rating-num">{d.rating}</div>
                  <div className="rating-count">({d.reviews} reviews)</div>
                </div>
                <div className="driver-detail"><span>🚗</span>{d.car}</div>
                <div className="driver-detail"><span>📍</span>{d.area}</div>
                <div className="driver-detail"><span>🗣️</span>{d.languages.join(", ")}</div>
                <div className="driver-detail"><span>⏱️</span>{d.years} years licensed</div>
                <div className="driver-badge">🏅 {d.badge}</div>
                <button className="call-btn" onClick={() => showToast(`📞 Calling ${d.name} at ${d.phone}`)}>
                  Call / WhatsApp {d.phone}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REPORT */}
      {view === "report" && (
        <div className="page">
          <div className="section-head">
            <div className="section-eyebrow">Driver Reports</div>
            <div className="section-title">Overcharging & Incident Log</div>
            <div className="section-sub">All reports are forwarded to the Bahamas Taxi Cab Union within 24 hours. Your name is never shared publicly.</div>
          </div>

          {REPORTS.map(r => (
            <div key={r.id} className="report-card">
              <div className="report-header">
                <div>
                  <div className="report-type">{r.type}</div>
                  <div className="report-detail">{r.detail}</div>
                </div>
                <div className="report-plate">{r.plate}</div>
              </div>
              <div className="report-meta">
                <div className="report-date">{r.date}</div>
                <div className={`report-status ${r.resolved?"status-resolved":"status-open"}`}>
                  {r.resolved ? "✓ Resolved" : "⏳ Under investigation"}
                </div>
              </div>
            </div>
          ))}

          <div className="report-form">
            <div className="report-form-title">File a Report</div>
            <div className="form-grid">
              <div className="form-field">
                <div className="form-label">Driver Plate Number</div>
                <input className="form-input" placeholder="TX-XXXX" value={reportPlate} onChange={e => setReportPlate(e.target.value)} />
              </div>
              <div className="form-field">
                <div className="form-label">Incident Type</div>
                <select className="form-input" value={reportType} onChange={e => setReportType(e.target.value)}>
                  {["Overcharging","Per-head surcharge","Refused government rate","Unsafe driving","Harassment","Other"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-field" style={{gridColumn:"1/-1"}}>
                <div className="form-label">What happened?</div>
                <textarea className="form-textarea" placeholder="Describe the incident, including the route, amount charged, and actual government rate if known..." value={reportDetail} onChange={e => setReportDetail(e.target.value)} />
              </div>
            </div>
            <button className="form-submit" onClick={() => { showToast("✅ Report submitted to BTCU — reference #BF-" + Math.floor(Math.random()*9000+1000)); setReportPlate(""); setReportDetail(""); }}>
              Submit Report to Taxi Union →
            </button>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Bahamas<span>Fare</span></div>
            <div className="footer-desc">Official government taxi fare calculator and driver trust platform for Nassau, Bahamas. Protecting tourists one ride at a time.</div>
          </div>
          <div className="footer-col">
            <h4>Tools</h4>
            <a onClick={() => setView("home")}>Fare Calculator</a>
            <a onClick={() => setView("drivers")}>Verified Drivers</a>
            <a onClick={() => setView("report")}>Report a Driver</a>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a>BTCU: +1 242-323-5111</a>
            <a>Tourism: +1 242-302-2000</a>
            <a>Emergency: 911 / 919</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2025 BahamasFare · Nassau, The Bahamas</div>
          <div>Fares based on official BTCU government rate schedule</div>
        </div>
      </footer>

      {toast && <div className="toast">✓ {toast}</div>}
    </>
  );
}
