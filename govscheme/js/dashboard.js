// ===== DATA =====
const SCHEMES = [
  {
    id: 1, name: "PM-KISAN", emoji: "🌾", category: "Agriculture",
    desc: "Income support of ₹6,000/year to small and marginal farmers in 3 installments.",
    budget: "₹60,000 Cr", beneficiaries: "11 Cr+ farmers",
    eligibility: { occupation: ["Farmer"], income: ["below1","1to3"] },
    link: "https://pmkisan.gov.in", ministry: "Agriculture",
    criteria: ["Must be a farmer", "Land holding < 2 hectares", "Annual income below ₹3 lakh"]
  },
  {
    id: 2, name: "Ayushman Bharat - PMJAY", emoji: "🏥", category: "Health",
    desc: "Health coverage of ₹5 lakh per family per year for secondary and tertiary hospitalization.",
    budget: "₹7,200 Cr", beneficiaries: "50 Cr+ people",
    eligibility: { income: ["below1","1to3"] },
    link: "https://pmjay.gov.in", ministry: "Health",
    criteria: ["BPL family or income below ₹3 lakh", "No existing health insurance", "All ages covered"]
  },
  {
    id: 3, name: "PM Mudra Yojana", emoji: "💼", category: "Business",
    desc: "Loans up to ₹10 lakh for small and micro businesses under Shishu, Kishor, Tarun categories.",
    budget: "₹3.5L Cr", beneficiaries: "40 Cr+ accounts",
    eligibility: { occupation: ["Self-Employed","Farmer","Unemployed"], income: ["below1","1to3","3to5"] },
    link: "https://mudra.org.in", ministry: "Finance",
    criteria: ["Non-corporate, non-farm enterprise", "Loan up to ₹10 lakh", "No collateral required"]
  },
  {
    id: 4, name: "Beti Bachao Beti Padhao", emoji: "👧", category: "Women",
    desc: "Scheme to address declining Child Sex Ratio and promote welfare of girl child through education.",
    budget: "₹848 Cr", beneficiaries: "Girls across India",
    eligibility: { gender: ["Female"] },
    link: "https://wcd.nic.in", ministry: "Women & Child Development",
    criteria: ["Girl child education support", "Awareness and welfare programs", "State-level implementation"]
  },
  {
    id: 5, name: "PM Awas Yojana (Urban)", emoji: "🏠", category: "Housing",
    desc: "Affordable housing for urban poor with interest subsidy up to ₹2.67 lakh on home loans.",
    budget: "₹1.5L Cr", beneficiaries: "1.2 Cr families",
    eligibility: { income: ["below1","1to3","3to5"] },
    link: "https://pmaymis.gov.in", ministry: "Housing",
    criteria: ["No pucca house in India", "Annual income below ₹18 lakh", "First-time homebuyer"]
  },
  {
    id: 6, name: "National Scholarship Portal", emoji: "🎓", category: "Education",
    desc: "Central scholarships for pre-matric, post-matric and merit-based schemes for students.",
    budget: "₹3,000 Cr", beneficiaries: "1 Cr+ students",
    eligibility: { occupation: ["Student"] },
    link: "https://scholarships.gov.in", ministry: "Education",
    criteria: ["Student enrolled in recognized institution", "Income criteria varies by scheme", "Merit based"]
  },
  {
    id: 7, name: "Pradhan Mantri Fasal Bima Yojana", emoji: "🌱", category: "Agriculture",
    desc: "Crop insurance providing financial support to farmers suffering crop loss/damage due to calamities.",
    budget: "₹15,000 Cr", beneficiaries: "5.5 Cr farmers",
    eligibility: { occupation: ["Farmer"] },
    link: "https://pmfby.gov.in", ministry: "Agriculture",
    criteria: ["Must be a farmer", "Crop notification for the season", "Land records required"]
  },
  {
    id: 8, name: "Sukanya Samriddhi Yojana", emoji: "💰", category: "Women",
    desc: "Small deposit savings scheme for girl child offering interest rate of 8.2% p.a. with tax benefits.",
    budget: "Special savings scheme", beneficiaries: "3 Cr+ accounts",
    eligibility: { gender: ["Female"] },
    link: "https://nsiindia.gov.in", ministry: "Finance",
    criteria: ["Girl child below 10 years", "Max 2 accounts per family", "Min deposit ₹250/year"]
  },
  {
    id: 9, name: "PM Garib Kalyan Anna Yojana", emoji: "🍚", category: "Social",
    desc: "Free food grain distribution — 5 kg per person per month to 81 crore beneficiaries.",
    budget: "₹2L Cr+", beneficiaries: "81 Cr people",
    eligibility: { income: ["below1","1to3"] },
    link: "https://dfpd.gov.in", ministry: "Food & Public Distribution",
    criteria: ["NFSA beneficiary", "Ration card holder", "BPL or Antyodaya category"]
  },
  {
    id: 10, name: "PM SVANidhi", emoji: "🛒", category: "Business",
    desc: "Micro-credit for street vendors to resume livelihoods with working capital loans starting ₹10,000.",
    budget: "₹5,000 Cr", beneficiaries: "50 Lakh vendors",
    eligibility: { occupation: ["Self-Employed","Unemployed"] },
    link: "https://pmsvanidhi.mohua.gov.in", ministry: "Housing & Urban Affairs",
    criteria: ["Street vendor with vending certificate", "Collateral-free loan", "Digital transactions rewarded"]
  },
  {
    id: 11, name: "Atal Pension Yojana", emoji: "👴", category: "Social",
    desc: "Pension scheme for unorganised sector workers with guaranteed minimum pension of ₹1,000–5,000/month.",
    budget: "Government co-contribution", beneficiaries: "5 Cr+ subscribers",
    eligibility: { income: ["below1","1to3","3to5"], occupation: ["Farmer","Self-Employed","Unemployed"] },
    link: "https://npscra.nsdl.co.in", ministry: "Finance",
    criteria: ["Age 18–40 years", "Savings bank account required", "Non-income tax payer"]
  },
  {
    id: 12, name: "Stand Up India", emoji: "🚀", category: "Business",
    desc: "Bank loans between ₹10 lakh and ₹1 crore for SC/ST and women entrepreneurs.",
    budget: "₹10,000 Cr", beneficiaries: "1.8 Lakh+ beneficiaries",
    eligibility: { gender: ["Female"], occupation: ["Self-Employed","Unemployed"] },
    link: "https://standupmitra.in", ministry: "Finance",
    criteria: ["SC/ST or Woman entrepreneur", "First time enterprise in manufacturing/services", "Age 18+"]
  },
];

const NOTIFICATIONS = [
  { id: 1, title: "PM-KISAN 17th Installment Released", body: "₹6,000 crore disbursed to 9.26 crore farmers across India on March 10, 2025.", time: "2 hours ago", type: "success", unread: true },
  { id: 2, title: "Ayushman Bharat Extended to 70+ Age", body: "Senior citizens above 70 years are now eligible for ₹5 lakh health cover under PMJAY scheme.", time: "1 day ago", type: "info", unread: true },
  { id: 3, title: "New Scheme: PM E-Drive Yojana", body: "₹10,900 crore scheme for EV adoption launched. Subsidies available for electric two-wheelers.", time: "3 days ago", type: "new", unread: true },
  { id: 4, title: "Mudra Loan Limit Increased", body: "PM Mudra Yojana Tarun category limit raised from ₹10 lakh to ₹20 lakh effective April 2025.", time: "5 days ago", type: "update", unread: false },
  { id: 5, title: "Scholarship Deadline Reminder", body: "National Scholarship Portal applications closing on March 31, 2025. Apply now!", time: "1 week ago", type: "alert", unread: false },
  { id: 6, title: "PM Awas Yojana 2.0 Launched", body: "Phase 2 of urban housing scheme targets 1 crore additional homes with enhanced subsidy.", time: "2 weeks ago", type: "new", unread: false },
];

const CHAT_RESPONSES = {
  farmer: "🌾 <strong>Schemes for Farmers:</strong><br/>• <strong>PM-KISAN</strong> – ₹6,000/year income support<br/>• <strong>PM Fasal Bima Yojana</strong> – Crop insurance against natural calamities<br/>• <strong>Kisan Credit Card</strong> – Easy credit up to ₹3 lakh<br/>• <strong>PM Krishi Sinchayee</strong> – Irrigation support<br/><br/>Apply at your nearest CSC centre or on the official portals!",
  health: "🏥 <strong>Health Schemes:</strong><br/>• <strong>Ayushman Bharat (PMJAY)</strong> – ₹5 lakh/family/year for hospitalization<br/>• <strong>Janani Suraksha Yojana</strong> – Safe motherhood assistance<br/>• <strong>National Health Mission</strong> – Primary healthcare support<br/><br/>Check eligibility at pmjay.gov.in",
  education: "🎓 <strong>Education & Scholarships:</strong><br/>• <strong>National Scholarship Portal</strong> – Multiple central govt scholarships<br/>• <strong>PM Yasasvi Scheme</strong> – For OBC/EBC students<br/>• <strong>Vidyalaxmi Portal</strong> – Education loans at low interest<br/><br/>Apply at scholarships.gov.in",
  business: "💼 <strong>Business & Entrepreneurship:</strong><br/>• <strong>PM Mudra Yojana</strong> – Loans up to ₹10 lakh<br/>• <strong>Stand Up India</strong> – Loans ₹10L–₹1Cr for women/SC/ST<br/>• <strong>PM SVANidhi</strong> – Micro-credit for street vendors<br/>• <strong>Startup India</strong> – Tax exemptions & funding<br/><br/>Apply at udyamregistration.gov.in",
  housing: "🏠 <strong>Housing Schemes:</strong><br/>• <strong>PM Awas Yojana Urban</strong> – Subsidy up to ₹2.67 lakh<br/>• <strong>PM Awas Yojana Rural</strong> – Pucca house financial assistance<br/>• <strong>PMAY beneficiary limit</strong> – ₹18 lakh annual income<br/><br/>Apply at pmaymis.gov.in",
  women: "👩 <strong>Schemes for Women:</strong><br/>• <strong>Beti Bachao Beti Padhao</strong> – Girl child education & welfare<br/>• <strong>Sukanya Samriddhi Yojana</strong> – 8.2% savings scheme for girls<br/>• <strong>Stand Up India</strong> – Business loans for women entrepreneurs<br/>• <strong>Mahila Shakti Kendra</strong> – Skill development<br/><br/>Visit wcd.nic.in for more details.",
  eligible: null, // handled dynamically
  default: "I can help you with information about Indian government schemes! Try asking:<br/>• \"Schemes for farmers\"<br/>• \"Health schemes in India\"<br/>• \"Education scholarships\"<br/>• \"Business loan schemes\"<br/>• \"Housing schemes\"<br/>• \"What am I eligible for?\""
};

// ===== INIT =====
let currentUser = null;
let chatOpen = false;

document.addEventListener('DOMContentLoaded', () => {
  const cu = localStorage.getItem('govscheme_current');
  if (!cu) { window.location.href = '../index.html'; return; }
  currentUser = JSON.parse(cu);
  initUser();
  renderPeopleCount();
  renderDashboard();
  renderSchemesGrid();
  renderNotifications();
  renderEligibility();
  renderProfile();
  startTips();
});

function initUser() {
  const initial = (currentUser.name || currentUser.username || 'G')[0].toUpperCase();
  document.getElementById('userAvatar').textContent = initial;
  document.getElementById('userDisplayName').textContent = currentUser.name || currentUser.username || 'Guest';
  document.getElementById('spAvatar').textContent = initial;
  document.getElementById('spName').textContent = currentUser.name || currentUser.username || 'Guest';
  document.getElementById('spRole').textContent = currentUser.role === 'admin' ? 'Administrator' : (currentUser.role === 'guest' ? 'Guest User' : 'Citizen');
}

// ===== NAVIGATION =====
function navigate(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const p = document.getElementById('page-' + page);
  const n = document.getElementById('si-' + page);
  if (p) p.classList.add('active');
  if (n) n.classList.add('active');
  if (page === 'registered') renderPeopleTable();
}

// ===== DASHBOARD =====
function renderDashboard() {
  const users = getUsers();
  document.getElementById('sc-registered').textContent = users.length;
  document.getElementById('peopleCount').textContent = users.length;
  renderBarChart();
  renderDonutChart();
  renderRecentSchemes();
  renderNotifList();
}

function refreshDashboard() {
  renderDashboard();
  showToast('✅ Dashboard refreshed!', 'success');
}

function renderBarChart() {
  const data = [
    { label: "Agriculture", val: 60000, color: "#4ade80" },
    { label: "Health", val: 45000, color: "#f87171" },
    { label: "Education", val: 32000, color: "#60a5fa" },
    { label: "Housing", val: 48000, color: "#a78bfa" },
    { label: "Social", val: 75000, color: "#fb923c" },
    { label: "Finance", val: 55000, color: "#34d399" },
  ];
  const maxVal = Math.max(...data.map(d => d.val));
  const container = document.getElementById('barChart');
  container.innerHTML = data.map(d => `
    <div class="bar-item">
      <div class="bar-val">₹${(d.val/1000).toFixed(0)}K Cr</div>
      <div class="bar" style="height:${Math.round((d.val/maxVal)*140)+10}px; background:${d.color}22; border: 1px solid ${d.color}44; position:relative;" title="${d.label}: ₹${(d.val/1000)}K Crore">
        <div style="position:absolute;bottom:0;left:0;right:0;height:100%;background:${d.color};opacity:0.3;border-radius:6px 6px 0 0;"></div>
      </div>
      <div class="bar-label">${d.label}</div>
    </div>
  `).join('');
}

function renderDonutChart() {
  const segments = [
    { label: "Agriculture", pct: 28, color: "#4ade80" },
    { label: "Health", pct: 22, color: "#f87171" },
    { label: "Housing", pct: 18, color: "#a78bfa" },
    { label: "Social", pct: 16, color: "#fb923c" },
    { label: "Education", pct: 16, color: "#60a5fa" },
  ];
  let offset = 0;
  const r = 60, cx = 80, cy = 80, circ = 2 * Math.PI * r;
  const paths = segments.map(s => {
    const len = (s.pct / 100) * circ;
    const gap = 2;
    const path = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="20"
      stroke-dasharray="${len - gap} ${circ - len + gap}" stroke-dashoffset="${-offset}"
      style="transform-origin:${cx}px ${cy}px; transform:rotate(-90deg)" opacity="0.85"/>`;
    offset += len;
    return path;
  });
  document.getElementById('donutChart').innerHTML = `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="80" r="60" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="20"/>
      ${paths.join('')}
      <text x="80" y="75" text-anchor="middle" fill="#e8eaf0" font-size="14" font-weight="700" font-family="Playfair Display">₹12L</text>
      <text x="80" y="92" text-anchor="middle" fill="#7a82a0" font-size="10" font-family="DM Sans">Crore</text>
    </svg>`;
  document.getElementById('donutLegend').innerHTML = segments.map(s => `
    <div class="dl-item">
      <div class="dl-dot" style="background:${s.color}"></div>
      <span>${s.label}</span>
      <span class="dl-val">${s.pct}%</span>
    </div>`).join('');
}

function renderRecentSchemes() {
  const cats = { Agriculture: "#4ade80", Health: "#f87171", Education: "#60a5fa", Women: "#f472b6", Business: "#fb923c", Housing: "#a78bfa", Social: "#fb923c" };
  document.getElementById('recentSchemes').innerHTML = SCHEMES.slice(0, 5).map(s => `
    <div class="recent-item">
      <div class="ri-icon">${s.emoji}</div>
      <div>
        <div class="ri-name">${s.name}</div>
        <div class="ri-desc">${s.desc.substring(0, 70)}...</div>
        <span class="ri-tag" style="background:${cats[s.category]}18;color:${cats[s.category]}">${s.category}</span>
      </div>
    </div>`).join('');
}

function renderNotifList() {
  document.getElementById('notifList').innerHTML = NOTIFICATIONS.slice(0, 4).map(n => {
    const colors = { success: "#4ade80", info: "#60a5fa", new: "#fb923c", update: "#a78bfa", alert: "#f87171" };
    return `<div class="notif-item">
      <div class="ni-dot" style="background:${colors[n.type] || '#7a82a0'}"></div>
      <div>
        <div class="ni-text"><strong style="color:var(--text)">${n.title}</strong><br/>${n.body.substring(0, 80)}...</div>
        <div class="ni-time">${n.time}</div>
      </div>
    </div>`;
  }).join('');
}

// ===== PEOPLE =====
function getUsers() {
  return JSON.parse(localStorage.getItem('govscheme_users') || '[]');
}

function renderPeopleCount() {
  const users = getUsers();
  document.getElementById('peopleCount').textContent = users.length;
}

function renderPeopleTable(filter = '') {
  let users = getUsers();
  if (filter) users = users.filter(u =>
    u.name?.toLowerCase().includes(filter) ||
    u.username?.toLowerCase().includes(filter) ||
    u.email?.toLowerCase().includes(filter) ||
    u.state?.toLowerCase().includes(filter)
  );

  const ps = document.getElementById('peopleStats');
  const all = getUsers();
  ps.innerHTML = `
    <div class="ps-item"><strong>${all.length}</strong> Total Registered</div>
    <div class="ps-item"><strong>${all.filter(u=>u.occupation==='Farmer').length}</strong> Farmers</div>
    <div class="ps-item"><strong>${all.filter(u=>u.state==='Tamil Nadu').length}</strong> Tamil Nadu</div>
    <div class="ps-item"><strong>${all.filter(u=>u.income==='below1').length}</strong> Below ₹1L Income</div>
  `;

  const tbody = document.getElementById('peopleTbody');
  if (!users.length) {
    document.getElementById('noPeople').style.display = 'block';
    tbody.innerHTML = '';
    return;
  }
  document.getElementById('noPeople').style.display = 'none';
  const incomeLabels = { below1: "< ₹1L", "1to3": "₹1–3L", "3to5": "₹3–5L", above5: "> ₹5L" };
  tbody.innerHTML = users.map((u, i) => `
    <tr>
      <td>${i + 1}</td>
      <td class="td-name">${u.name}</td>
      <td>@${u.username}</td>
      <td>${u.email}</td>
      <td>${u.phone}</td>
      <td><span class="td-badge">${u.state || '—'}</span></td>
      <td>${u.occupation || '—'}</td>
      <td>${incomeLabels[u.income] || '—'}</td>
      <td>${u.age || '—'}</td>
      <td>${u.joinedAt ? new Date(u.joinedAt).toLocaleDateString('en-IN') : '—'}</td>
      <td><button class="view-btn" onclick="viewPerson(${u.id})">View</button></td>
    </tr>`).join('');
}

function filterPeople() {
  renderPeopleTable(document.getElementById('peopleSearch').value.toLowerCase());
}

function viewPerson(id) {
  const user = getUsers().find(u => u.id === id);
  if (!user) return;
  const eligible = getEligibleSchemes(user);
  const incomeLabels = { below1: "Below ₹1 Lakh", "1to3": "₹1–3 Lakh", "3to5": "₹3–5 Lakh", above5: "Above ₹5 Lakh" };
  document.getElementById('personModalContent').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
      <div style="width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,var(--saffron),var(--green));display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:900;color:white;">${user.name[0]}</div>
      <div>
        <h2 style="font-family:'Playfair Display',serif;font-size:22px;margin-bottom:4px">${user.name}</h2>
        <p style="color:var(--text-muted);font-size:13px">@${user.username} · Joined ${new Date(user.joinedAt).toLocaleDateString('en-IN')}</p>
      </div>
    </div>
    <div class="info-grid" style="margin-bottom:20px">
      ${[['Email', user.email,'fa-envelope'],['Phone',user.phone,'fa-phone'],['DOB',user.dob,'fa-calendar'],['Age',user.age+' years','fa-user'],['State',user.state,'fa-map'],['Occupation',user.occupation,'fa-briefcase'],['Income',incomeLabels[user.income],'fa-rupee-sign'],['Gender',user.gender,'fa-venus-mars'],['Marital',user.married,'fa-heart'],['Address',user.address,'fa-map-marker-alt']].map(([l,v,ic])=>`
        <div class="info-item"><label><i class="fa ${ic}" style="color:var(--saffron);margin-right:6px"></i>${l}</label><p>${v||'—'}</p></div>
      `).join('')}
    </div>
    <h3 style="margin-bottom:12px;font-size:15px;color:var(--text)">✅ Eligible Schemes (${eligible.length})</h3>
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      ${eligible.map(s=>`<span style="padding:6px 14px;background:rgba(19,136,8,0.1);border:1px solid rgba(19,136,8,0.2);border-radius:20px;font-size:12px;color:#4ade80;">${s.emoji} ${s.name}</span>`).join('')}
      ${!eligible.length ? '<p style="color:var(--text-muted);font-size:13px">No schemes matched based on profile.</p>' : ''}
    </div>`;
  showModal('personModal');
}

function exportPeople() {
  const users = getUsers();
  if (!users.length) { showToast('No data to export', 'error'); return; }
  const headers = ['Name','Username','Email','Phone','State','Occupation','Income','Age','Joined'];
  const incomeLabels = { below1:"< ₹1L", "1to3":"₹1–3L", "3to5":"₹3–5L", above5:"> ₹5L" };
  const rows = users.map(u => [u.name,u.username,u.email,u.phone,u.state,u.occupation,incomeLabels[u.income]||'',u.age,u.joinedAt?new Date(u.joinedAt).toLocaleDateString('en-IN'):''].join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv,' + encodeURIComponent(csv);
  a.download = 'govscheme_registered_people.csv';
  a.click();
  showToast('✅ Data exported as CSV!', 'success');
}

// ===== SCHEMES =====
function getEligibleSchemes(user) {
  if (!user || user.role === 'guest') return [];
  return SCHEMES.filter(s => {
    const e = s.eligibility;
    if (e.occupation && !e.occupation.includes(user.occupation)) return false;
    if (e.income && !e.income.includes(user.income)) return false;
    if (e.gender && !e.gender.includes(user.gender)) return false;
    return true;
  });
}

function renderSchemesGrid(filter = '', category = '') {
  let schemes = [...SCHEMES];
  if (filter) schemes = schemes.filter(s => s.name.toLowerCase().includes(filter) || s.desc.toLowerCase().includes(filter));
  if (category) schemes = schemes.filter(s => s.category === category);

  const eligible = getEligibleSchemes(currentUser).map(s => s.id);
  const catColors = { Agriculture:"#4ade80", Health:"#f87171", Education:"#60a5fa", Women:"#f472b6", Business:"#fb923c", Housing:"#a78bfa", Social:"#fb923c" };

  document.getElementById('schemesGrid').innerHTML = schemes.map(s => {
    const isEligible = eligible.includes(s.id);
    const showEligibility = currentUser && currentUser.role === 'user' && currentUser.occupation;
    const eligHTML = showEligibility
      ? `<div class="sc-eligibility ${isEligible ? 'eligible' : 'not-eligible'}">
          <i class="fa ${isEligible ? 'fa-check-circle' : 'fa-times-circle'}"></i>
          ${isEligible ? 'You are eligible for this scheme!' : 'Not eligible based on your profile'}
        </div>`
      : `<div class="sc-eligibility unknown"><i class="fa fa-question-circle"></i> Login with full profile to check eligibility</div>`;
    return `
      <div class="scheme-card ${s.category}" onclick="viewScheme(${s.id})">
        <div class="sc-top">
          <div class="sc-emoji">${s.emoji}</div>
          <span class="sc-cat-badge" style="background:${catColors[s.category]}18;color:${catColors[s.category]}">${s.category}</span>
        </div>
        <div class="sc-scheme-name">${s.name}</div>
        <div class="sc-scheme-desc">${s.desc}</div>
        <div class="sc-meta">
          <div class="sc-meta-item"><i class="fa fa-rupee-sign"></i>${s.budget}</div>
          <div class="sc-meta-item"><i class="fa fa-users"></i>${s.beneficiaries}</div>
          <div class="sc-meta-item"><i class="fa fa-university"></i>${s.ministry}</div>
        </div>
        ${eligHTML}
        <div class="sc-actions" onclick="event.stopPropagation()">
          ${(showEligibility && !isEligible)
            ? `<button class="sc-apply-btn" disabled style="opacity:0.4;cursor:not-allowed;background:grey;box-shadow:none;"><i class="fa fa-ban"></i> Not Eligible</button>`
            : `<button class="sc-apply-btn" onclick="window.open('${s.link}','_blank')"><i class="fa fa-external-link-alt"></i> Apply Now</button>`
          }
          <button class="sc-detail-btn" onclick="viewScheme(${s.id})"><i class="fa fa-info-circle"></i></button>
        </div>
      </div>`;
  }).join('');
}

function filterSchemes() {
  const q = document.getElementById('schemeSearch').value.toLowerCase();
  const cat = document.getElementById('schemeCat').value;
  renderSchemesGrid(q, cat);
}

function viewScheme(id) {
  const s = SCHEMES.find(x => x.id === id);
  if (!s) return;
  const eligible = getEligibleSchemes(currentUser).map(x => x.id);
  const isEligible = eligible.includes(s.id);
  document.getElementById('schemeModalContent').innerHTML = `
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px">
      <div style="font-size:48px">${s.emoji}</div>
      <div><h2 style="font-family:'Playfair Display',serif;font-size:24px;margin-bottom:6px">${s.name}</h2>
      <p style="color:var(--text-muted);font-size:13px">Ministry of ${s.ministry}</p></div>
    </div>
    <p style="color:var(--text-muted);font-size:14px;line-height:1.7;margin-bottom:20px">${s.desc}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
      <div style="padding:14px;background:var(--card-bg);border:1px solid var(--border);border-radius:12px">
        <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Budget Allocation</div>
        <div style="font-size:18px;font-weight:700;color:var(--saffron)">${s.budget}</div>
      </div>
      <div style="padding:14px;background:var(--card-bg);border:1px solid var(--border);border-radius:12px">
        <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">Beneficiaries</div>
        <div style="font-size:18px;font-weight:700;color:#4ade80">${s.beneficiaries}</div>
      </div>
    </div>
    <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">Eligibility Criteria:</h3>
    <ul style="list-style:none;display:flex;flex-direction:column;gap:8px;margin-bottom:20px">
      ${s.criteria.map(c=>`<li style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--text-muted)"><i class="fa fa-check" style="color:#4ade80;font-size:12px"></i>${c}</li>`).join('')}
    </ul>
    ${currentUser.role==='user'?`<div style="padding:14px 16px;border-radius:12px;border:1px solid;background:${isEligible?'rgba(19,136,8,0.1)':'rgba(239,68,68,0.08)'};border-color:${isEligible?'rgba(19,136,8,0.3)':'rgba(239,68,68,0.25)'};color:${isEligible?'#4ade80':'#f87171'};font-weight:600;font-size:14px;margin-bottom:16px;display:flex;align-items:center;gap:10px">
      <i class="fa ${isEligible?'fa-check-circle':'fa-times-circle'}"></i>
      ${isEligible?'✅ You are eligible for this scheme!':'❌ You are not eligible based on your current profile.'}
    </div>`:''}
    ${(currentUser.role==='user' && !isEligible)
      ? `<button class="btn-primary" disabled style="width:100%;opacity:0.45;cursor:not-allowed;background:grey;box-shadow:none;justify-content:center;">
           <i class="fa fa-ban"></i> Not Eligible — Cannot Apply
         </button>
         <p style="text-align:center;font-size:12px;color:var(--text-muted);margin-top:10px;">
           You do not meet the eligibility criteria for this scheme.
         </p>`
      : `<button class="btn-primary" onclick="window.open('${s.link}','_blank')" style="width:100%">
           <i class="fa fa-external-link-alt"></i> Apply on Official Portal
         </button>`
    }`;
  showModal('schemeModal');
}

// ===== ELIGIBILITY =====
function renderEligibility() {
  const container = document.getElementById('eligibilityContent');
  if (!currentUser || currentUser.role === 'guest') {
    container.innerHTML = `<div style="text-align:center;padding:60px 20px">
      <div style="font-size:48px;margin-bottom:16px">🔐</div>
      <h3 style="color:var(--text);margin-bottom:8px">Login Required</h3>
      <p style="color:var(--text-muted);margin-bottom:20px">Please create an account with your full profile details to check eligibility.</p>
      <button class="btn-primary" onclick="window.location.href='../index.html'" style="margin:auto"><i class="fa fa-user-plus"></i> Create Account</button>
    </div>`; return;
  }
  if (!currentUser.occupation) {
    container.innerHTML = `<div style="text-align:center;padding:60px 20px">
      <div style="font-size:48px;margin-bottom:16px">📋</div>
      <h3 style="color:var(--text);margin-bottom:8px">Incomplete Profile</h3>
      <p style="color:var(--text-muted)">Your profile is missing some details needed for eligibility check.</p>
    </div>`; return;
  }
  const eligible = getEligibleSchemes(currentUser);
  const total = SCHEMES.length;
  container.innerHTML = `
    <div class="elig-banner" style="background:rgba(19,136,8,0.08);border-color:rgba(19,136,8,0.25);">
      <div class="elig-count" style="color:#4ade80">${eligible.length}</div>
      <div>
        <div style="font-size:16px;font-weight:700;color:var(--text)">Schemes you qualify for</div>
        <div style="font-size:13px;color:var(--text-muted)">Out of ${total} total schemes · Based on your profile: ${currentUser.occupation}, ${currentUser.state}, ${currentUser.income} income</div>
      </div>
    </div>
    <div class="schemes-grid">${eligible.length ? eligible.map(s=>`
      <div class="scheme-card ${s.category}" style="border-color:rgba(19,136,8,0.3)">
        <div class="sc-top"><div class="sc-emoji">${s.emoji}</div>
          <span style="padding:3px 9px;border-radius:20px;font-size:10px;font-weight:700;background:rgba(19,136,8,0.15);color:#4ade80;text-transform:uppercase;letter-spacing:.5px">✅ Eligible</span>
        </div>
        <div class="sc-scheme-name">${s.name}</div>
        <div class="sc-scheme-desc">${s.desc}</div>
        <div class="sc-meta">
          <div class="sc-meta-item"><i class="fa fa-rupee-sign"></i>${s.budget}</div>
          <div class="sc-meta-item"><i class="fa fa-users"></i>${s.beneficiaries}</div>
        </div>
        <div class="sc-actions">
          <button class="sc-apply-btn" onclick="window.open('${s.link}','_blank')"><i class="fa fa-external-link-alt"></i> Apply Now</button>
          <button class="sc-detail-btn" onclick="viewScheme(${s.id})"><i class="fa fa-info-circle"></i></button>
        </div>
      </div>`).join('') : '<div style="text-align:center;padding:40px;color:var(--text-muted);grid-column:1/-1">No matching schemes found for your profile.</div>'}</div>`;
}

// ===== NOTIFICATIONS =====
function renderNotifications() {
  const unread = NOTIFICATIONS.filter(n => n.unread).length;
  document.getElementById('notifCount').textContent = unread;
  if (unread > 0) document.getElementById('notifDot').style.display = 'block';
  const icons = { success: "fa-check-circle", info: "fa-info-circle", new: "fa-star", update: "fa-sync", alert: "fa-exclamation-circle" };
  const colors = { success: "#4ade80", info: "#60a5fa", new: "#fb923c", update: "#a78bfa", alert: "#f87171" };
  document.getElementById('notifFullList').innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-card ${n.unread ? 'unread' : ''}">
      <div class="nc-icon" style="background:${colors[n.type]}18;color:${colors[n.type]}"><i class="fa ${icons[n.type]}"></i></div>
      <div style="flex:1">
        <div class="nc-title">${n.title}</div>
        <div class="nc-body">${n.body}</div>
        <div class="nc-time"><i class="fa fa-clock" style="margin-right:4px"></i>${n.time}</div>
      </div>
      ${n.unread ? '<span class="nc-unread-badge">NEW</span>' : ''}
    </div>`).join('');

  document.getElementById('quickNotifList').innerHTML = NOTIFICATIONS.slice(0,3).map(n => `
    <div style="padding:10px 0;border-bottom:1px solid var(--border);font-size:13px">
      <div style="font-weight:600;color:var(--text);margin-bottom:3px">${n.title}</div>
      <div style="color:var(--text-muted)">${n.body.substring(0,80)}...</div>
      <div style="font-size:11px;color:var(--text-dim);margin-top:3px">${n.time}</div>
    </div>`).join('');
}

function clearNotifications() {
  NOTIFICATIONS.forEach(n => n.unread = false);
  document.getElementById('notifCount').textContent = '0';
  document.getElementById('notifDot').style.display = 'none';
  renderNotifications();
  showToast('✅ All notifications marked as read', 'success');
}

// ===== PROFILE =====
function renderProfile() {
  const container = document.getElementById('profileContent');
  if (!currentUser || currentUser.role === 'guest') {
    container.innerHTML = `<div style="text-align:center;padding:60px">
      <div style="font-size:48px;margin-bottom:16px">👤</div>
      <h3 style="color:var(--text);margin-bottom:8px">Guest Session</h3>
      <p style="color:var(--text-muted);margin-bottom:20px">Create an account to have a full profile.</p>
      <button class="btn-primary" onclick="window.location.href='../index.html'" style="margin:auto"><i class="fa fa-user-plus"></i> Create Account</button>
    </div>`; return;
  }
  const u = currentUser;
  const incomeLabels = { below1:"Below ₹1 Lakh","1to3":"₹1–3 Lakh","3to5":"₹3–5 Lakh",above5:"Above ₹5 Lakh"};
  const eligible = getEligibleSchemes(u);
  container.innerHTML = `
    <div class="profile-grid">
      <div>
        <div class="profile-card">
          <div class="prof-avatar">${(u.name||'G')[0]}</div>
          <div class="prof-name">${u.name||u.username}</div>
          <div class="prof-username">@${u.username}</div>
          <div style="padding:10px 14px;background:rgba(19,136,8,0.1);border:1px solid rgba(19,136,8,0.2);border-radius:10px;font-size:13px;color:#4ade80;font-weight:600;margin-bottom:14px">
            ✅ ${eligible.length} Eligible Schemes
          </div>
          <button class="btn-primary" style="width:100%;justify-content:center;margin-bottom:8px" onclick="navigate('eligibility')">
            <i class="fa fa-check-circle"></i> View My Eligibility
          </button>
          <button class="btn-outline" style="width:100%;justify-content:center" onclick="logout()">
            <i class="fa fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </div>
      <div class="profile-info-card">
        <h3 style="font-size:16px;font-weight:700;color:var(--text);margin-bottom:20px;padding-bottom:12px;border-bottom:1px solid var(--border)">Personal Information</h3>
        <div class="info-grid">
          ${[['Full Name',u.name,'fa-id-card'],['Email',u.email,'fa-envelope'],['Phone',u.phone,'fa-phone'],['Date of Birth',u.dob,'fa-calendar'],['Age',u.age+' years','fa-user'],['Gender',u.gender,'fa-venus-mars'],['Marital Status',u.married,'fa-heart'],['Occupation',u.occupation,'fa-briefcase'],['Annual Income',incomeLabels[u.income],'fa-rupee-sign'],['State',u.state,'fa-map'],['Address',u.address,'fa-map-marker-alt'],['Member Since',u.joinedAt?new Date(u.joinedAt).toLocaleDateString('en-IN',''):'—','fa-calendar-check']].map(([l,v,ic])=>`
            <div class="info-item">
              <label><i class="fa ${ic}" style="color:var(--saffron);margin-right:6px;width:14px;text-align:center"></i>${l}</label>
              <p>${v||'—'}</p>
            </div>`).join('')}
        </div>
      </div>
    </div>`;
}

// ===== CHATBOT =====
function toggleChat() {
  chatOpen = !chatOpen;
  const panel = document.getElementById('chatPanel');
  panel.classList.toggle('open', chatOpen);
  if (chatOpen) {
    document.querySelector('.chat-notif-dot').style.display = 'none';
    document.getElementById('chatInput').focus();
  }
}

function chatKey(e) { if (e.key === 'Enter') sendChat(); }

function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';
  addChatMsg(msg, 'user');
  document.getElementById('chatSuggestions').style.display = 'none';
  setTimeout(() => {
    addTyping();
    setTimeout(() => {
      removeTyping();
      addChatMsg(getBotResponse(msg), 'bot');
    }, 900 + Math.random() * 600);
  }, 200);
}

function sendSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendChat();
}

function addChatMsg(text, from) {
  const msgs = document.getElementById('chatMessages');
  const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  const div = document.createElement('div');
  div.className = `msg ${from}`;
  const icon = from === 'bot' ? '<i class="fa fa-robot"></i>' : '<i class="fa fa-user"></i>';
  div.innerHTML = `
    <div class="msg-avatar">${icon}</div>
    <div>
      <div class="msg-bubble">${text}</div>
      <div class="msg-time">${now}</div>
    </div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg bot'; div.id = 'typingMsg';
  div.innerHTML = `<div class="msg-avatar"><i class="fa fa-robot"></i></div>
    <div class="msg-bubble"><div class="typing"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}
function removeTyping() { const t = document.getElementById('typingMsg'); if (t) t.remove(); }

function getBotResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes('farmer') || m.includes('agriculture') || m.includes('kisan') || m.includes('crop')) return CHAT_RESPONSES.farmer;
  if (m.includes('health') || m.includes('medical') || m.includes('hospital') || m.includes('ayushman')) return CHAT_RESPONSES.health;
  if (m.includes('education') || m.includes('scholarship') || m.includes('student') || m.includes('study')) return CHAT_RESPONSES.education;
  if (m.includes('business') || m.includes('loan') || m.includes('mudra') || m.includes('enterprise') || m.includes('entrepreneur')) return CHAT_RESPONSES.business;
  if (m.includes('house') || m.includes('housing') || m.includes('home') || m.includes('awas')) return CHAT_RESPONSES.housing;
  if (m.includes('women') || m.includes('girl') || m.includes('beti') || m.includes('female') || m.includes('sukanya')) return CHAT_RESPONSES.women;
  if (m.includes('eligible') || m.includes('qualify') || m.includes('my scheme') || m.includes('for me')) {
    const eligible = getEligibleSchemes(currentUser);
    if (!currentUser || currentUser.role === 'guest') return '🔐 Please <strong>create an account</strong> with your full profile to check your personal eligibility for schemes!';
    if (!eligible.length) return '❌ Based on your profile, no exact scheme matches were found. Try exploring all schemes in the <strong>Schemes Available</strong> section!';
    return `✅ <strong>You are eligible for ${eligible.length} schemes!</strong><br/><br/>${eligible.map(s=>`${s.emoji} <strong>${s.name}</strong>`).join('<br/>')}
    <br/><br/>Click <strong>"My Eligibility"</strong> in the sidebar to see full details and apply!`;
  }
  if (m.includes('pm-kisan') || m.includes('kisan')) return `🌾 <strong>PM-KISAN</strong><br/>₹6,000/year (₹2,000 × 3 installments) for small farmers with land < 2 hectares.<br/>Apply at: <a href="https://pmkisan.gov.in" target="_blank" style="color:var(--saffron)">pmkisan.gov.in</a>`;
  if (m.includes('hello') || m.includes('hi') || m.includes('hey') || m.includes('namaste')) return `👋 Namaste! I'm <strong>GovBot</strong>, your AI guide for Indian government schemes.<br/>How can I help you today? You can ask about schemes for farmers, health, education, business, housing, or check your eligibility!`;
  if (m.includes('thank')) return `🙏 You're welcome! Feel free to ask if you need more help with government schemes. Jai Hind! 🇮🇳`;
  if (m.includes('social') || m.includes('pension') || m.includes('atal')) return `👴 <strong>Social Welfare Schemes:</strong><br/>• <strong>Atal Pension Yojana</strong> – ₹1,000–₹5,000/month pension for unorganised workers<br/>• <strong>PM Garib Kalyan Anna Yojana</strong> – Free food grains for 81 crore people<br/>• <strong>MGNREGS</strong> – 100 days guaranteed employment<br/>• <strong>PM Jeevan Jyoti Bima</strong> – Life insurance at ₹436/year`;
  return CHAT_RESPONSES.default;
}

function clearChat() {
  document.getElementById('chatMessages').innerHTML = `
    <div class="msg bot">
      <div class="msg-avatar"><i class="fa fa-robot"></i></div>
      <div class="msg-bubble">Chat cleared! How can I help you with government schemes? 🇮🇳</div>
    </div>`;
  document.getElementById('chatSuggestions').style.display = 'flex';
}

// ===== MODALS =====
function showModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ===== MISC =====
function logout() {
  localStorage.removeItem('govscheme_current');
  showToast('👋 Logged out successfully', 'info');
  setTimeout(() => window.location.href = '../index.html', 700);
}

function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'toast ' + type + ' show';
  setTimeout(() => t.classList.remove('show'), 3000);
}

const tips = [
  "Check your eligibility today!",
  "12 live schemes available",
  "PM-KISAN 17th round released!",
  "New health schemes added",
  "Apply for Mudra Yojana now",
];
let tipIdx = 0;
function startTips() {
  const tipEl = document.getElementById('schemeTip').querySelector('span');
  setInterval(() => {
    tipIdx = (tipIdx + 1) % tips.length;
    tipEl.textContent = tips[tipIdx];
  }, 4000);
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    if (chatOpen) toggleChat();
  }
});