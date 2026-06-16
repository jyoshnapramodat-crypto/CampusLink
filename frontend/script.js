/* ============================================================
   CampusLink — Main JavaScript (Updated)
   + Background slideshow  + News ticker  + Anchor navigation
   + Round result buttons  + Live accept/reject counts
   + Dashboard ticker after login
   ============================================================ */
'use strict';

/* ── STORAGE HELPERS ── */
const LS = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k,v) => localStorage.setItem(k, JSON.stringify(v)),
  remove: k => localStorage.removeItem(k)
};

/* ── SEED DATA ── */
function seedData() {
  if (LS.get('cl_seeded')) return;
  const seedJobs = [
    { id:'j_seed1', recruiterId:'seed_rec', recruiterName:'Google Recruiter', company:'Google', role:'Software Development Engineer', openings:15, deadline:'2025-08-30', package:'28 LPA', location:'Bangalore / Remote', skills:['Python','Java','Data Structures','Algorithms','System Design'], eligibility:'8.0 CGPA, No backlogs', rounds:4, roundDescs:['Coding Test','Technical Interview 1','Technical Interview 2','HR Round'], desc:'Join Google\'s core engineering team. Work on products used by billions.', postedAt:new Date(Date.now()-86400000*2).toISOString() },
    { id:'j_seed2', recruiterId:'seed_rec2', recruiterName:'Infosys Recruiter', company:'Infosys', role:'Systems Engineer', openings:120, deadline:'2025-09-15', package:'7 LPA', location:'Hyderabad / Pune', skills:['Java','SQL','Communication','Problem Solving'], eligibility:'6.5 CGPA, No active backlogs', rounds:3, roundDescs:['Aptitude Test','Technical Interview','HR Interview'], desc:'Start your career with India\'s top IT company.', postedAt:new Date(Date.now()-86400000*5).toISOString() },
    { id:'j_seed3', recruiterId:'seed_rec3', recruiterName:'Microsoft Recruiter', company:'Microsoft', role:'Data Scientist', openings:8, deadline:'2025-08-20', package:'24 LPA', location:'Hyderabad', skills:['Python','Machine Learning','Statistics','SQL','TensorFlow'], eligibility:'7.5 CGPA', rounds:3, roundDescs:['Online Assessment','Case Study + Technical','Director Round'], desc:'Solve complex problems using data. Join Azure AI team.', postedAt:new Date(Date.now()-86400000).toISOString() },
    { id:'j_seed4', recruiterId:'seed_rec4', recruiterName:'Amazon Recruiter', company:'Amazon', role:'Frontend Developer', openings:20, deadline:'2025-09-01', package:'18 LPA', location:'Chennai / Remote', skills:['React','JavaScript','HTML','CSS','TypeScript'], eligibility:'7.0 CGPA', rounds:3, roundDescs:['Coding Challenge','Bar Raiser Interview','HR'], desc:'Build customer-facing products used by millions daily.', postedAt:new Date(Date.now()-86400000*3).toISOString() },
    { id:'j_seed5', recruiterId:'seed_rec5', recruiterName:'TCS Recruiter', company:'TCS', role:'Cloud Engineer', openings:200, deadline:'2025-09-30', package:'6.5 LPA', location:'Mumbai / Kolkata', skills:['AWS','Azure','Linux','Docker','Networking'], eligibility:'6.0 CGPA, 60% throughout', rounds:2, roundDescs:['TCS NQT Test','HR Interview'], desc:'Work on cloud infrastructure for enterprise clients.', postedAt:new Date(Date.now()-86400000*7).toISOString() },
    { id:'j_seed6', recruiterId:'seed_rec6', recruiterName:'Wipro Recruiter', company:'Wipro', role:'Full Stack Developer', openings:60, deadline:'2025-10-01', package:'8 LPA', location:'Bangalore', skills:['Node.js','React','MongoDB','Express','REST API'], eligibility:'7.0 CGPA', rounds:3, roundDescs:['Online Test','Technical Interview','HR Round'], desc:'Build full stack web applications for global clients.', postedAt:new Date(Date.now()-86400000*4).toISOString() }
  ];
  if (!LS.get('cl_jobs')) LS.set('cl_jobs', seedJobs);
  LS.set('cl_seeded', true);
}

/* ── THEME ── */
function initTheme() {
  const dark = LS.get('cl_dark');
  if (dark) document.body.classList.add('dark');
  const btn = document.getElementById('themeToggle') || document.getElementById('dashThemeToggle');
  if (btn) updateThemeBtn(btn, !!dark);
}
function updateThemeBtn(btn, dark) { btn.innerHTML = dark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>'; }
function setupThemeToggle(btnId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;
  btn.addEventListener('click', () => { const isDark = document.body.classList.toggle('dark'); LS.set('cl_dark', isDark); updateThemeBtn(btn, isDark); });
}

/* ── BACKGROUND SLIDESHOW ── */
function initBgSlideshow() {
  const slides = document.querySelectorAll('.bg-slide');
  if (!slides.length) return;
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000);
}

/* ── LIVE STATS COUNTER (landing hero) ── */
function initLiveStats() {
  const users = LS.get('cl_users') || [];
  const students  = users.filter(u => u.role === 'student').length;
  const recruiters = users.filter(u => u.role === 'recruiter').length;
  const heroS = document.getElementById('heroStudents');
  const heroR = document.getElementById('heroRecruiters');
  if (heroS && students > 0) heroS.textContent = `${2400 + students}+`;
  if (heroR && recruiters > 0) heroR.textContent = `${180 + recruiters}+`;
}

/* ── MOBILE NAV ── */
function toggleMobileNav() {
  document.getElementById('mobileNav')?.classList.toggle('open');
}

/* ── NAVBAR SCROLL ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── TOAST ── */
function showToast(msg, type='') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast show ${type}`;
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── MODALS ── */
function openModal(id)  { document.getElementById(id)?.classList.add('open'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); }
function closeModalOutside(e, id) { if (e.target.id === id) closeModal(id); }
function switchModal(closeId, openId) { closeModal(closeId); setTimeout(() => openModal(openId), 150); }

/* ── LANDING HELPERS ── */
function selectRole(role) {
  const tabMap = { student:0, recruiter:1, head:2 };
  openModal('registerModal');
  setTimeout(() => { const tabs = document.querySelectorAll('#registerModal .rtab'); if (tabs[tabMap[role]]) tabs[tabMap[role]].click(); }, 100);
}

/* ── LOGIN ROLE SWITCHER ── */
let currentLoginRole = 'student';
function switchLoginRole(role, btn) {
  currentLoginRole = role;
  document.getElementById('loginRole').value = role;
  document.querySelectorAll('#loginModal .rtab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

/* ── REGISTER ROLE SWITCHER ── */
function switchRegRole(role, btn) {
  document.querySelectorAll('#registerModal .rtab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  ['regStudent','regRecruiter','regHead'].forEach(id => { const el=document.getElementById(id); if(el) el.style.display='none'; });
  const map = { student:'regStudent', recruiter:'regRecruiter', head:'regHead' };
  const target = document.getElementById(map[role]);
  if (target) target.style.display = 'flex';
}

/* ── PASSWORD TOGGLE ── */
function togglePwd(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.innerHTML = show ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
}

/* ── SKILLS TAG INPUT ── */
function addSkill(e, tagsContainerId, hiddenInputId) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  const inp = e.target;
  const val = inp.value.trim();
  if (!val) return;
  const hidden = document.getElementById(hiddenInputId);
  let skills = JSON.parse(hidden.value || '[]');
  if (skills.includes(val)) { showToast('Skill already added', 'error'); return; }
  skills.push(val);
  hidden.value = JSON.stringify(skills);
  renderSkillTags(document.getElementById(tagsContainerId), skills, hiddenInputId);
  inp.value = '';
}
function renderSkillTags(container, skills, hiddenInputId) {
  container.innerHTML = skills.map((s,i) => `<span class="skill-tag">${s}<button type="button" onclick="removeSkill(${i},'${hiddenInputId}')">✕</button></span>`).join('');
}
function removeSkill(idx, hiddenInputId) {
  const hidden = document.getElementById(hiddenInputId);
  if (!hidden) return;
  let skills = JSON.parse(hidden.value || '[]');
  skills.splice(idx, 1);
  hidden.value = JSON.stringify(skills);
  const wrap = hidden.closest('.skills-input-wrap');
  if (wrap) renderSkillTags(wrap.querySelector('.skills-tags'), skills, hiddenInputId);
}

/* ── FILE NAME DISPLAY ── */
function updateFileName(input, spanId) {
  const span = document.getElementById(spanId);
  if (span && input.files.length > 0) span.textContent = input.files[0].name;
}

/* ── VALIDATION HELPERS ── */
function validateEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function validatePhone(ph) { return /^[6-9]\d{9}$/.test(ph.replace(/\s+/g,'')); }
function validatePincode(pin) { return /^[1-9][0-9]{5}$/.test(pin); }
function validatePassword(pwd) {
  const rules = { length:pwd.length>=8, uppercase:/[A-Z]/.test(pwd), lowercase:/[a-z]/.test(pwd), number:/[0-9]/.test(pwd), special:/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(pwd) };
  const score = Object.values(rules).filter(Boolean).length;
  return { rules, score, strong: score === 5 };
}
function showFormError(el, msg) { if(el){ el.textContent=msg; el.style.display='block'; } }

/* ── PASSWORD STRENGTH METER ── */
function attachPasswordStrength(inputId, meterId) {
  const input = document.getElementById(inputId);
  const meter = document.getElementById(meterId);
  if (!input || !meter) return;
  input.addEventListener('input', () => {
    const { score, rules } = validatePassword(input.value);
    const labels = ['','Very Weak','Weak','Fair','Strong','Very Strong'];
    const colors = ['','#ef4444','#f97316','#eab308','#22c55e','#16a34a'];
    meter.innerHTML = `<div class="pwd-bar-wrap"><div class="pwd-bar" style="width:${score*20}%;background:${colors[score]};transition:width 0.3s,background 0.3s"></div></div><div class="pwd-rules"><span class="${rules.length?'rule-ok':'rule-bad'}"><i class="fas fa-${rules.length?'check':'times'}"></i> 8+ chars</span><span class="${rules.uppercase?'rule-ok':'rule-bad'}"><i class="fas fa-${rules.uppercase?'check':'times'}"></i> Uppercase</span><span class="${rules.lowercase?'rule-ok':'rule-bad'}"><i class="fas fa-${rules.lowercase?'check':'times'}"></i> Lowercase</span><span class="${rules.number?'rule-ok':'rule-bad'}"><i class="fas fa-${rules.number?'check':'times'}"></i> Number</span><span class="${rules.special?'rule-ok':'rule-bad'}"><i class="fas fa-${rules.special?'check':'times'}"></i> Special</span></div><div style="color:${colors[score]};font-size:0.75rem;font-weight:600;margin-top:3px">${labels[score]}</div>`;
  });
}
function initPasswordMeters() {
  attachPasswordStrength('s_pwd','s_pwdMeter');
  attachPasswordStrength('r_pwd','r_pwdMeter');
  attachPasswordStrength('h_pwd','h_pwdMeter');
  attachPasswordStrength('fp_newPwd','fp_pwdMeter');
}

/* ── AUTH: REGISTER ── */
function handleRegister(e, role) {
  e.preventDefault();
  const errEl = document.getElementById('regError');
  let userData = {};

  if (role === 'student') {
    const fname=document.getElementById('s_fname').value.trim(), mname=document.getElementById('s_mname').value.trim(), lname=document.getElementById('s_lname').value.trim();
    const email=document.getElementById('s_email').value.trim(), phone=document.getElementById('s_phone').value.trim();
    const pwd=document.getElementById('s_pwd').value, uni=document.getElementById('s_uni').value.trim();
    const loc=document.getElementById('s_loc').value.trim(), pin=document.getElementById('s_pin').value.trim();
    const skills=JSON.parse(document.getElementById('s_skills').value||'[]');
    if (!validateEmail(email)) { showFormError(errEl,'Invalid email format.'); return; }
    if (!validatePhone(phone)) { showFormError(errEl,'Phone must be a valid 10-digit Indian number (starts with 6-9).'); return; }
    if (!validatePincode(pin)) { showFormError(errEl,'Enter a valid 6-digit pincode.'); return; }
    if (!validatePassword(pwd).strong) { showFormError(errEl,'Password must be 8+ chars with uppercase, lowercase, number & special character.'); return; }
    if (pwd !== document.getElementById('s_cpwd')?.value) { showFormError(errEl,'Passwords do not match.'); return; }
    userData = { id:genId(), role, fname, mname, lname, name:`${fname} ${lname}`, email, phone, pwd, uni, loc, pin, skills, registeredAt:new Date().toISOString(), additionalFilled:false };
  } else if (role === 'recruiter') {
    const name=document.getElementById('r_name').value.trim(), company=document.getElementById('r_company').value.trim();
    const email=document.getElementById('r_email').value.trim(), phone=document.getElementById('r_phone').value.trim();
    const pwd=document.getElementById('r_pwd').value, desig=document.getElementById('r_desig').value.trim();
    if (!validateEmail(email)) { showFormError(errEl,'Invalid email format.'); return; }
    if (!validatePhone(phone)) { showFormError(errEl,'Phone must be a valid 10-digit Indian number (starts with 6-9).'); return; }
    if (!validatePassword(pwd).strong) { showFormError(errEl,'Password must be 8+ chars with uppercase, lowercase, number & special character.'); return; }
    if (pwd !== document.getElementById('r_cpwd')?.value) { showFormError(errEl,'Passwords do not match.'); return; }
    userData = { id:genId(), role, name, company, email, phone, pwd, desig, registeredAt:new Date().toISOString() };
  } else if (role === 'head') {
    const name=document.getElementById('h_name').value.trim(), email=document.getElementById('h_email').value.trim();
    const pwd=document.getElementById('h_pwd').value, inst=document.getElementById('h_inst').value.trim();
    if (!validateEmail(email)) { showFormError(errEl,'Invalid email format.'); return; }
    if (!validatePassword(pwd).strong) { showFormError(errEl,'Password must be 8+ chars with uppercase, lowercase, number & special character.'); return; }
    if (pwd !== document.getElementById('h_cpwd')?.value) { showFormError(errEl,'Passwords do not match.'); return; }
    userData = { id:genId(), role, name, email, pwd, inst, registeredAt:new Date().toISOString() };
  }

  const users = LS.get('cl_users') || [];
  if (users.find(u => u.email === userData.email)) { showFormError(errEl,'An account with this email already exists.'); return; }
  users.push(userData);
  LS.set('cl_users', users);
  closeModal('registerModal');
  showToast('Account created! Please login.', 'success');
}

/* ── AUTH: LOGIN ── */
function handleLogin(e) {
  e.preventDefault();
  const errEl=document.getElementById('loginError');
  const email=document.getElementById('loginEmail').value.trim();
  const pwd=document.getElementById('loginPassword').value;
  const role=document.getElementById('loginRole').value;
  const users=LS.get('cl_users')||[];
  const user=users.find(u => u.email===email && u.pwd===pwd && u.role===role);
  if (!user) { showFormError(errEl,'Invalid email, password, or role. Please check and try again.'); return; }
  LS.set('cl_session', { userId:user.id, role:user.role });
  closeModal('loginModal');
  showToast(`Welcome back, ${user.name||user.fname}!`, 'success');
  setTimeout(() => { const routes={student:'student.html',recruiter:'recruiter.html',head:'head.html'}; window.location.href=routes[role]; }, 600);
}

/* ── LOGOUT ── */
function logout() { LS.remove('cl_session'); showToast('Logged out successfully.'); setTimeout(()=>window.location.href='index.html',600); }

/* ── SESSION CHECK ── */
function requireSession(expectedRole) {
  const session=LS.get('cl_session');
  if (!session||session.role!==expectedRole) { window.location.href='index.html'; return null; }
  const users=LS.get('cl_users')||[];
  return users.find(u=>u.id===session.userId)||null;
}

/* ── FORGOT PASSWORD ── */
function showForgotPassword() { closeModal('loginModal'); setTimeout(()=>openModal('forgotModal'),150); }
function handleForgotPassword(e) {
  e.preventDefault();
  const email=document.getElementById('fp_email').value.trim(), role=document.getElementById('fp_role').value;
  const errEl=document.getElementById('fpError'), users=LS.get('cl_users')||[];
  const user=users.find(u=>u.email===email&&u.role===role);
  if (!user) { showFormError(errEl,'No account found with this email and role.'); return; }
  document.getElementById('fpStep1').style.display='none';
  document.getElementById('fpStep2').style.display='flex';
  document.getElementById('fp_resetEmail').value=email;
  document.getElementById('fp_resetRole').value=role;
  if (errEl) errEl.style.display='none';
}
function handleResetPassword(e) {
  e.preventDefault();
  const email=document.getElementById('fp_resetEmail').value, role=document.getElementById('fp_resetRole').value;
  const newPwd=document.getElementById('fp_newPwd').value, confPwd=document.getElementById('fp_confPwd').value;
  const errEl=document.getElementById('fpError2');
  if (!validatePassword(newPwd).strong) { showFormError(errEl,'Password must be 8+ chars with uppercase, lowercase, number & special character.'); return; }
  if (newPwd!==confPwd) { showFormError(errEl,'Passwords do not match.'); return; }
  const users=LS.get('cl_users')||[];
  const idx=users.findIndex(u=>u.email===email&&u.role===role);
  if (idx===-1) { showFormError(errEl,'Account not found.'); return; }
  users[idx].pwd=newPwd;
  LS.set('cl_users',users);
  closeModal('forgotModal');
  showToast('Password reset successfully! Please login.','success');
  document.getElementById('fpStep1').style.display='flex';
  document.getElementById('fpStep2').style.display='none';
}

/* ── MISC ── */
function genId() { return 'id_'+Date.now()+'_'+Math.random().toString(36).slice(2,8); }
function setText(id,val) { const el=document.getElementById(id); if(el) el.textContent=val; }
function fmtDate(iso) { return new Date(iso).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}); }
function timeAgo(iso) {
  const diff=Date.now()-new Date(iso).getTime(), m=Math.floor(diff/60000);
  if(m<1) return 'Just now'; if(m<60) return `${m}m ago`;
  const h=Math.floor(m/60); if(h<24) return `${h}h ago`;
  return `${Math.floor(h/24)}d ago`;
}
function statusText(st) { return {applied:'Applied',in_progress:'In Progress',selected:'Selected ✅',rejected:'Rejected'}[st]||st; }

/* ── SIDEBAR & PAGE NAVIGATION ── */
function toggleSidebar() { document.getElementById('sidebar')?.classList.toggle('open'); }

function showPage(name, clickedEl) {
  document.querySelectorAll('.page').forEach(p => p.style.display='none');
  const target=document.getElementById(`page-${name}`);
  if (target) { target.style.display='block'; target.style.animation='fadeIn 0.35s ease'; }
  document.querySelectorAll('.snav-item').forEach(i=>i.classList.remove('active'));
  if (clickedEl) clickedEl.classList.add('active');
  const title=clickedEl?.querySelector('span')?.textContent||name;
  const topbarTitle=document.getElementById('topbarTitle');
  if (topbarTitle) topbarTitle.textContent=title;
  if (window.innerWidth<960) document.getElementById('sidebar')?.classList.remove('open');

  if (name==='jobs') renderStudentJobs();
  if (name==='applications') { if(document.querySelector('.recruiter-theme')) renderRecruiterApps(); else renderStudentApps('all'); }
  if (name==='notifications') renderNotifications();
  if (name==='profile') renderProfilePage();
  if (name==='myjobs') renderMyJobs();
  if (name==='overview'&&document.querySelector('.recruiter-theme')) renderRecruiterOverview();
  if (name==='students') renderStudentsTable();
  if (name==='companies') renderCompaniesGrid();
  if (name==='jobs'&&document.querySelector('.head-theme')) renderHeadJobs();
}

/* ── MATCH SCORE ── */
function calcMatchScore(studentSkills, jobSkills) {
  if (!jobSkills||jobSkills.length===0) return 100;
  if (!studentSkills||studentSkills.length===0) return 0;
  const matched=jobSkills.filter(js=>(studentSkills||[]).some(ss=>ss.toLowerCase().includes(js.toLowerCase())||js.toLowerCase().includes(ss.toLowerCase())));
  return Math.round((matched.length/jobSkills.length)*100);
}
function matchLabel(score) { return score>=70?'badge-high':score>=40?'badge-med':'badge-low'; }
function matchLabelText(score) { return score>=70?'High Match':score>=40?'Moderate':'Low Match'; }
function fillClass(score) { return score>=70?'fill-high':score>=40?'fill-medium':'fill-low'; }

/* ── RENDER JOB CARD (Student) ── */
function renderJobCard(job, studentSkills, applications) {
  const score=calcMatchScore(studentSkills,job.skills);
  const applied=applications.find(a=>a.jobId===job.id);
  const isNew=(Date.now()-new Date(job.postedAt).getTime())<86400000*3;
  const matchedSkills=(job.skills||[]).map(sk=>{
    const matched=(studentSkills||[]).some(ss=>ss.toLowerCase().includes(sk.toLowerCase())||sk.toLowerCase().includes(ss.toLowerCase()));
    return `<span class="js-tag ${matched?'matched':''}">${sk}</span>`;
  }).join('');
  const deadline=new Date(job.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'short'});

  return `<div class="job-card" id="jcard_${job.id}">
    <div class="job-card-header">
      <div class="job-company-icon">${job.company[0]}</div>
      <div class="job-badges">
        <span class="match-badge ${matchLabel(score)}">${matchLabelText(score)} · ${score}%</span>
        ${isNew?'<span class="new-badge">New</span>':''}
      </div>
    </div>
    <div class="job-role">${job.role}</div>
    <div class="job-company">${job.company}</div>
    <div class="match-bar-wrap">
      <div class="match-bar-label"><span>Skill Match</span><span>${score}%</span></div>
      <div class="match-bar"><div class="match-bar-fill ${fillClass(score)}" style="width:${score}%"></div></div>
    </div>
    <div class="job-meta">
      <span class="jm-chip"><i class="fas fa-map-marker-alt"></i>${job.location||'India'}</span>
      <span class="jm-chip"><i class="fas fa-rupee-sign"></i>${job.package||'N/A'}</span>
      <span class="jm-chip"><i class="fas fa-users"></i>${job.openings} openings</span>
      <span class="jm-chip"><i class="fas fa-calendar"></i>${deadline}</span>
    </div>
    <div class="job-skills">${matchedSkills}</div>
    <div class="job-card-footer">
      ${applied
        ?`<button class="btn-apply" disabled>✓ Applied — ${statusText(applied.status)}</button>`
        :`<button class="btn-apply" onclick="applyJob('${job.id}')">Apply Now</button>`}
      <button class="btn-details" onclick="openJobDetail('${job.id}')"><i class="fas fa-info-circle"></i></button>
    </div>
  </div>`;
}

/* ── JOB DETAIL MODAL ── */
function openJobDetail(jobId) {
  const jobs=LS.get('cl_jobs')||[];
  const job=jobs.find(j=>j.id===jobId);
  if (!job) return;
  const rounds=(job.roundDescs||[]).map((rd,i)=>`<div class="round-item"><div class="ri-num">${i+1}</div><div class="ri-text">${rd}</div></div>`).join('');
  document.getElementById('jobDetailContent').innerHTML=`
    <button class="modal-close" onclick="closeModal('jobDetailModal')"><i class="fas fa-times"></i></button>
    <div class="job-detail-header">
      <div class="job-detail-company-row">
        <div class="jd-icon">${job.company[0]}</div>
        <div><div class="jd-role">${job.role}</div><div class="jd-company">${job.company}</div></div>
      </div>
      <div class="jd-meta">
        <span class="jd-chip"><i class="fas fa-map-marker-alt"></i> ${job.location||'India'}</span>
        <span class="jd-chip"><i class="fas fa-rupee-sign"></i> ${job.package||'N/A'}</span>
        <span class="jd-chip"><i class="fas fa-users"></i> ${job.openings} openings</span>
        <span class="jd-chip"><i class="fas fa-calendar"></i> Deadline: ${new Date(job.deadline).toLocaleDateString()}</span>
        <span class="jd-chip"><i class="fas fa-check-circle"></i> ${job.eligibility||'Open to all'}</span>
      </div>
      <p style="font-size:0.9rem;color:var(--text2);line-height:1.7">${job.desc||''}</p>
    </div>
    <h4 style="font-size:0.9rem;font-weight:700;margin-bottom:10px">📋 Hiring Process (${job.rounds} rounds)</h4>
    <div class="rounds-list">${rounds}</div>`;
  openModal('jobDetailModal');
}

/* ── APPLY TO JOB ── */
function applyJob(jobId) {
  const user=requireSession('student'); if(!user) return;
  const apps=LS.get('cl_applications')||[];
  if (apps.find(a=>a.jobId===jobId&&a.studentId===user.id)) { showToast('Already applied to this job!','error'); return; }
  const jobs=LS.get('cl_jobs')||[];
  const job=jobs.find(j=>j.id===jobId); if(!job) return;

  const app = {
    id:genId(), jobId, studentId:user.id,
    studentName:user.name||`${user.fname} ${user.lname}`,
    studentEmail:user.email,
    company:job.company, role:job.role, recruiterId:job.recruiterId,
    status:'applied',
    currentRound:0,            // tracks which round they are in
    roundResults:[],           // array of 'passed'|'failed' per round
    appliedAt:new Date().toISOString()
  };
  apps.push(app);
  LS.set('cl_applications',apps);
  addNotification(user.id,{title:'Application Submitted!',msg:`You applied for ${job.role} at ${job.company}.`,icon:'📋',type:'applied'});
  showToast(`Applied to ${job.role} at ${job.company}!`,'success');
  const cardEl=document.getElementById(`jcard_${jobId}`);
  if (cardEl) { const session=LS.get('cl_session'),users=LS.get('cl_users')||[],stu=users.find(u=>u.id===session?.userId); cardEl.outerHTML=renderJobCard(job,stu?.skills||[],LS.get('cl_applications')||[]); }
  updateStudentBadges();
  updateDashTicker();
}

/* ── NOTIFICATIONS ── */
function addNotification(userId,data) {
  const notifs=LS.get('cl_notifs')||[];
  notifs.unshift({id:genId(),userId,...data,read:false,time:new Date().toISOString()});
  LS.set('cl_notifs',notifs);
}
function getUserNotifs(userId) { return (LS.get('cl_notifs')||[]).filter(n=>n.userId===userId); }
function markAllRead() {
  const session=LS.get('cl_session'); if(!session) return;
  const notifs=LS.get('cl_notifs')||[];
  notifs.forEach(n=>{ if(n.userId===session.userId) n.read=true; });
  LS.set('cl_notifs',notifs);
  renderNotifications(); updateStudentBadges(); showToast('All notifications marked as read.');
}

/* ── DASHBOARD TICKER ── */
function updateDashTicker() {
  const track = document.getElementById('dashTickerTrack');
  if (!track) return;
  const jobs = LS.get('cl_jobs') || [];
  const apps = LS.get('cl_applications') || [];
  const users = LS.get('cl_users') || [];

  const updates = [];
  const recentApps = apps.slice(-5).reverse();
  recentApps.forEach(a => {
    if (a.status === 'selected') updates.push(`🎉 ${a.studentName} was selected at ${a.company} for ${a.role}`);
    else if (a.status === 'in_progress') updates.push(`⏳ ${a.studentName} is in progress at ${a.company}`);
    else updates.push(`📋 ${a.studentName} applied for ${a.role} at ${a.company}`);
  });

  const newJobs = jobs.slice(0,3);
  newJobs.forEach(j => { updates.push(`🆕 New job: ${j.role} at ${j.company} — ${j.openings} openings`); });

  const selected = apps.filter(a => a.status === 'selected').length;
  const total = users.filter(u => u.role === 'student').length;
  if (total > 0) updates.push(`📊 Placement rate: ${Math.round((selected/total)*100)}% — ${selected} students selected so far`);

  if (updates.length === 0) updates.push('🎓 Welcome to CampusLink placement season 2025-26!');

  track.innerHTML = updates.map(u => `<span class="ticker-item">${u}</span>`).join('');
  // Reset animation
  track.style.animation = 'none';
  track.offsetHeight; // reflow
  track.style.animation = '';
}

/* ══════════════════════════════════════════════
   STUDENT DASHBOARD
   ══════════════════════════════════════════════ */
function initStudentDashboard() {
  const user=requireSession('student'); if(!user) return;
  seedData(); initTheme(); setupThemeToggle('dashThemeToggle');
  const displayName=user.fname||user.name||'Student';
  const initials=((user.fname||'S')[0]+(user.lname||'')[0]).toUpperCase();
  setText('sideUsername',displayName); setText('welcomeName',displayName);
  ['sideAvatar','topAvatar'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=initials; });
  updateStudentBadges();
  renderOverviewStats();
  renderRecommendedJobs();
  renderRecentApps();
  if(!user.additionalFilled) document.getElementById('additionalFormCard').style.display='block';
  else document.getElementById('additionalFormCard').style.display='none';
  updateDashTicker();
}

function updateStudentBadges() {
  const session=LS.get('cl_session'); if(!session) return;
  const apps=(LS.get('cl_applications')||[]).filter(a=>a.studentId===session.userId);
  const notifs=getUserNotifs(session.userId);
  const unread=notifs.filter(n=>!n.read).length;
  setText('jobCountBadge',(LS.get('cl_jobs')||[]).length);
  setText('appCountBadge',apps.length);
  setText('notifBadge',unread);
  const dot=document.getElementById('notifDot');
  if(dot) dot.style.display=unread>0?'block':'none';
}

function renderOverviewStats() {
  const session=LS.get('cl_session'); if(!session) return;
  const apps=(LS.get('cl_applications')||[]).filter(a=>a.studentId===session.userId);
  const users=LS.get('cl_users')||[];
  const user=users.find(u=>u.id===session.userId);
  const jobs=LS.get('cl_jobs')||[];
  const matched=jobs.filter(j=>calcMatchScore(user?.skills||[],j.skills)>=40).length;
  setText('ov_totalApps',apps.length);
  setText('ov_inProgress',apps.filter(a=>a.status==='in_progress').length);
  setText('ov_selected',apps.filter(a=>a.status==='selected').length);
  setText('ov_matched',matched);
}

function renderRecommendedJobs() {
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[],user=users.find(u=>u.id===session.userId);
  const jobs=LS.get('cl_jobs')||[],apps=LS.get('cl_applications')||[];
  const sorted=[...jobs].sort((a,b)=>calcMatchScore(user?.skills||[],b.skills)-calcMatchScore(user?.skills||[],a.skills)).slice(0,4);
  const container=document.getElementById('ov_recommendedJobs'); if(!container) return;
  if(!sorted.length){ container.innerHTML='<div class="empty-state"><i class="fas fa-briefcase"></i><p>No jobs available yet.</p></div>'; return; }
  container.innerHTML=sorted.map(j=>renderJobCard(j,user?.skills||[],apps)).join('');
}

function renderRecentApps() {
  const session=LS.get('cl_session'); if(!session) return;
  const apps=(LS.get('cl_applications')||[]).filter(a=>a.studentId===session.userId).slice(0,3);
  const container=document.getElementById('ov_recentApps'); if(!container) return;
  if(!apps.length){ container.innerHTML='<div class="empty-state"><i class="fas fa-file-alt"></i><p>No applications yet. Start applying!</p></div>'; return; }
  container.innerHTML=apps.map(a=>renderAppCard(a)).join('');
}

/* ── APP CARD with Round Progress (Student) ── */
function renderAppCard(app) {
  const jobs = LS.get('cl_jobs') || [];
  const job = jobs.find(j => j.id === app.jobId);
  const totalRounds = job?.rounds || 3;
  const roundDescs = job?.roundDescs || [];
  const roundResults = app.roundResults || [];
  const currentRound = app.currentRound || 0;
  const rejected = app.status === 'rejected';

  // Build round steps
  let roundSteps = '';
  if (totalRounds > 0 && (app.status === 'in_progress' || app.status === 'selected' || app.status === 'rejected')) {
    const steps = Array.from({length: totalRounds}, (_,i) => {
      let cls = '';
      if (i < roundResults.length) cls = roundResults[i] === 'passed' ? 'passed' : 'failed';
      else if (i === currentRound && !rejected) cls = 'current';
      const label = (roundDescs[i] || `Round ${i+1}`).substring(0,8);
      const icon = cls === 'passed' ? '✓' : cls === 'failed' ? '✗' : i+1;
      return `<div class="rs-step ${cls}"><div class="rs-dot">${icon}</div><div class="rs-label">${label}</div></div>`;
    }).join('');
    roundSteps = `<div class="round-progress"><div class="round-progress-label">Round Progress:</div><div class="round-steps">${steps}</div></div>`;
  }

  const steps = ['applied','in_progress','selected'];
  const idx = rejected ? -1 : steps.indexOf(app.status);
  const tracker = steps.map((s,i) => `<div class="st-step ${i<idx?'done':''} ${i===idx?'active':''}"><div class="st-dot"></div><div class="st-label">${s==='in_progress'?'In Progress':s.charAt(0).toUpperCase()+s.slice(1)}</div></div>`).join('');

  return `<div class="app-card">
    <div class="app-company-icon">${app.company[0]}</div>
    <div class="app-info">
      <div class="app-role">${app.role}</div>
      <div class="app-company">${app.company}</div>
      ${roundSteps}
      <div class="status-tracker">${tracker}</div>
      <div class="app-date">${timeAgo(app.appliedAt)}</div>
    </div>
    <span class="app-status status-${app.status}">${statusText(app.status)}</span>
  </div>`;
}

/* ── STUDENT: JOB BOARD ── */
let showMatchFilter=true, allJobs=[], studentUser=null;

function renderStudentJobs() {
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[];
  studentUser=users.find(u=>u.id===session.userId);
  allJobs=LS.get('cl_jobs')||[];
  const roles=[...new Set(allJobs.map(j=>j.role))], companies=[...new Set(allJobs.map(j=>j.company))];
  const roleFilter=document.getElementById('roleFilter'), companyFilter=document.getElementById('companyFilter');
  if(roleFilter) roleFilter.innerHTML='<option value="">All Roles</option>'+roles.map(r=>`<option>${r}</option>`).join('');
  if(companyFilter) companyFilter.innerHTML='<option value="">All Companies</option>'+companies.map(c=>`<option>${c}</option>`).join('');
  filterJobs();
}

function filterJobs() {
  const query=(document.getElementById('jobSearch')?.value||'').toLowerCase();
  const role=document.getElementById('roleFilter')?.value||'';
  const company=document.getElementById('companyFilter')?.value||'';
  const apps=LS.get('cl_applications')||[];
  let filtered=allJobs.filter(j=>{
    const matchQ=!query||j.role.toLowerCase().includes(query)||j.company.toLowerCase().includes(query)||(j.skills||[]).some(s=>s.toLowerCase().includes(query));
    return matchQ&&(!role||j.role===role)&&(!company||j.company===company);
  });
  if(showMatchFilter) filtered.sort((a,b)=>calcMatchScore(studentUser?.skills||[],b.skills)-calcMatchScore(studentUser?.skills||[],a.skills));
  const grid=document.getElementById('jobsGrid'), tag=document.getElementById('jobTotalTag');
  if(!grid) return;
  if(tag) tag.textContent=`${filtered.length} job${filtered.length!==1?'s':''}`;
  if(!filtered.length){ grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-search"></i><p>No jobs match your filters.</p></div>'; return; }
  grid.innerHTML=filtered.map(j=>renderJobCard(j,studentUser?.skills||[],apps)).join('');
}

function toggleMatchFilter(btn) { showMatchFilter=!showMatchFilter; btn.classList.toggle('active',showMatchFilter); filterJobs(); }

/* ── STUDENT: APPLICATIONS ── */
let currentAppFilter='all';
function filterApps(status,btn) { currentAppFilter=status; document.querySelectorAll('.stab').forEach(t=>t.classList.remove('active')); btn.classList.add('active'); renderStudentApps(status); }
function renderStudentApps(status) {
  const session=LS.get('cl_session'); if(!session) return;
  let apps=(LS.get('cl_applications')||[]).filter(a=>a.studentId===session.userId);
  if(status!=='all') apps=apps.filter(a=>a.status===status);
  const container=document.getElementById('appsList'); if(!container) return;
  if(!apps.length){ container.innerHTML='<div class="empty-state"><i class="fas fa-file-alt"></i><p>No applications found.</p></div>'; return; }
  container.innerHTML=apps.map(a=>renderAppCard(a)).join('');
}

/* ── STUDENT: NOTIFICATIONS ── */
function renderNotifications() {
  const session=LS.get('cl_session'); if(!session) return;
  const notifs=getUserNotifs(session.userId);
  const container=document.getElementById('notifList'); if(!container) return;
  if(!notifs.length){ container.innerHTML='<div class="empty-state"><i class="fas fa-bell-slash"></i><p>No notifications yet.</p></div>'; return; }
  container.innerHTML=notifs.map(n=>`<div class="notif-item ${n.read?'':'unread'}"><div class="notif-icon">${n.icon||'🔔'}</div><div class="notif-content"><div class="notif-title">${n.title}</div><div class="notif-msg">${n.msg}</div><div class="notif-time">${timeAgo(n.time)}</div></div>${!n.read?'<div class="notif-dot-badge"></div>':''}</div>`).join('');
}

/* ── STUDENT: PROFILE ── */
function renderProfilePage() {
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[];
  const user=users.find(u=>u.id===session.userId); if(!user) return;
  const initials=((user.fname||'S')[0]+(user.lname||'')[0]).toUpperCase();
  setText('profileAvatar',initials); setText('profileName',`${user.fname||''} ${user.lname||''}`.trim()); setText('profileUni',user.uni||'—');
  const skillsDisp=document.getElementById('profileSkillsDisp');
  if(skillsDisp) skillsDisp.innerHTML=(user.skills||[]).map(s=>`<span class="skill-tag">${s}</span>`).join('');
  setText('pd_email',user.email||'—'); setText('pd_phone',user.phone||'—'); setText('pd_loc',user.loc||'—'); setText('pd_pin',user.pin||'—'); setText('pd_uni',user.uni||'—'); setText('pd_exp',user.exp||'Fresher');
  const addCard=document.getElementById('additionalFormCard');
  if(addCard) addCard.style.display=user.additionalFilled?'none':'block';
}
function openProfileEdit() {
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[], user=users.find(u=>u.id===session.userId); if(!user) return;
  document.getElementById('ep_fname').value=user.fname||''; document.getElementById('ep_lname').value=user.lname||''; document.getElementById('ep_phone').value=user.phone||''; document.getElementById('ep_loc').value=user.loc||'';
  const hidden=document.getElementById('ep_skills'); hidden.value=JSON.stringify(user.skills||[]);
  renderSkillTags(document.getElementById('ep_skillsTags'),user.skills||[],'ep_skills');
  openModal('profileEditModal');
}
function saveProfileEdit(e) {
  e.preventDefault();
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[], idx=users.findIndex(u=>u.id===session.userId); if(idx===-1) return;
  users[idx].fname=document.getElementById('ep_fname').value.trim(); users[idx].lname=document.getElementById('ep_lname').value.trim();
  users[idx].name=`${users[idx].fname} ${users[idx].lname}`; users[idx].phone=document.getElementById('ep_phone').value.trim();
  users[idx].loc=document.getElementById('ep_loc').value.trim(); users[idx].skills=JSON.parse(document.getElementById('ep_skills').value||'[]');
  LS.set('cl_users',users); closeModal('profileEditModal'); showToast('Profile updated!','success'); renderProfilePage();
}
function saveAdditionalDetails(e) {
  e.preventDefault();
  const session=LS.get('cl_session'); if(!session) return;
  const users=LS.get('cl_users')||[], idx=users.findIndex(u=>u.id===session.userId); if(idx===-1) return;
  users[idx].prefRoles=document.getElementById('ad_roles')?.value.split(',').map(s=>s.trim()).filter(Boolean)||[];
  users[idx].intCompanies=document.getElementById('ad_companies')?.value.split(',').map(s=>s.trim()).filter(Boolean)||[];
  users[idx].exp=document.getElementById('ad_exp')?.value||'fresher'; users[idx].additionalFilled=true;
  LS.set('cl_users',users); showToast('Profile details saved!','success');
  document.getElementById('additionalFormCard').style.display='none'; renderProfilePage();
}

/* ══════════════════════════════════════════════
   RECRUITER DASHBOARD
   ══════════════════════════════════════════════ */
function initRecruiterDashboard() {
  const user=requireSession('recruiter'); if(!user) return;
  seedData(); initTheme(); setupThemeToggle('dashThemeToggle');
  const initials=(user.name||'RC').substring(0,2).toUpperCase();
  setText('sideUsername',user.name||'Recruiter'); setText('welcomeName',user.name||'Recruiter');
  ['sideAvatar','topAvatar'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=initials; });
  generateRoundInputs(3); renderRecruiterOverview();
  updateDashTicker();
}

function renderRecruiterOverview() {
  const session=LS.get('cl_session'); if(!session) return;
  const myJobs=(LS.get('cl_jobs')||[]).filter(j=>j.recruiterId===session.userId);
  const myJobIds=myJobs.map(j=>j.id);
  const apps=(LS.get('cl_applications')||[]).filter(a=>myJobIds.includes(a.jobId));
  setText('rc_postedJobs',myJobs.length); setText('rc_totalApps',apps.length);
  setText('rc_selected',apps.filter(a=>a.status==='selected').length);
  setText('rc_pending',apps.filter(a=>a.status==='applied').length);
  setText('appCountBadge',apps.length);
  const recentJobsEl=document.getElementById('rc_recentJobs');
  if(recentJobsEl){ if(!myJobs.length){ recentJobsEl.innerHTML='<div class="empty-state"><i class="fas fa-briefcase"></i><p>No jobs posted yet.</p></div>'; } else { recentJobsEl.innerHTML=myJobs.slice(0,3).map(j=>renderRecruiterJobCard(j,apps)).join(''); } }
  const recentAppsEl=document.getElementById('rc_recentApps');
  if(recentAppsEl){ if(!apps.length){ recentAppsEl.innerHTML='<div class="empty-state"><i class="fas fa-users"></i><p>No applications yet.</p></div>'; } else { recentAppsEl.innerHTML=apps.slice(0,3).map(a=>renderApplicantRow(a,true)).join(''); } }
}

function renderRecruiterJobCard(job,allApps) {
  const jobApps=(allApps||[]).filter(a=>a.jobId===job.id);
  const deadline=new Date(job.deadline).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
  const isExpired=new Date(job.deadline)<new Date();
  return `<div class="job-card"><div class="job-card-header"><div class="job-company-icon">${job.company[0]}</div><span class="jm-chip" style="background:${isExpired?'#FEE2E2':'#D1FAE5'};color:${isExpired?'#991B1B':'#065F46'}">${isExpired?'Expired':'Active'}</span></div><div class="job-role">${job.role}</div><div class="job-company">${job.company}</div><div class="job-meta"><span class="jm-chip"><i class="fas fa-users"></i>${jobApps.length} applicants</span><span class="jm-chip"><i class="fas fa-door-open"></i>${job.openings} openings</span><span class="jm-chip"><i class="fas fa-calendar"></i>${deadline}</span></div><div class="job-card-footer"><button class="btn-apply" onclick="showPage('applications',document.querySelector('[data-page=applications]'))">View Applicants</button><button class="btn-details" onclick="deleteJob('${job.id}')" style="color:#ef4444" title="Delete job"><i class="fas fa-trash"></i></button></div></div>`;
}

function deleteJob(jobId) {
  if (!confirm('Delete this job posting?')) return;
  const jobs=(LS.get('cl_jobs')||[]).filter(j=>j.id!==jobId);
  LS.set('cl_jobs',jobs);
  showToast('Job deleted.','success');
  renderMyJobs(); renderRecruiterOverview();
}

/* ── POST JOB ── */
function generateRoundInputs(n) {
  const container=document.getElementById('roundsContainer'); if(!container) return;
  n=Math.max(1,Math.min(10,parseInt(n)||1));
  container.innerHTML=Array.from({length:n},(_,i)=>`<div class="round-input-wrap"><span class="round-num">Round ${i+1}</span><input type="text" id="round_${i}" placeholder="e.g. Coding Test, HR Interview..." required/></div>`).join('');
}

function postJob(e) {
  e.preventDefault();
  const session=LS.get('cl_session'), users=LS.get('cl_users')||[], user=users.find(u=>u.id===session?.userId); if(!user) return;
  const rounds=parseInt(document.getElementById('j_rounds')?.value)||1;
  const roundDescs=Array.from({length:rounds},(_,i)=>document.getElementById(`round_${i}`)?.value?.trim()||`Round ${i+1}`);
  const job={ id:genId(), recruiterId:user.id, recruiterName:user.name, company:document.getElementById('j_company').value.trim(), role:document.getElementById('j_role').value.trim(), openings:parseInt(document.getElementById('j_openings').value)||1, deadline:document.getElementById('j_deadline').value, package:document.getElementById('j_package').value.trim(), location:document.getElementById('j_loc').value.trim(), skills:JSON.parse(document.getElementById('j_skills').value||'[]'), eligibility:document.getElementById('j_eligibility').value.trim(), rounds, roundDescs, desc:document.getElementById('j_desc').value.trim(), postedAt:new Date().toISOString() };
  const jobs=LS.get('cl_jobs')||[];
  jobs.unshift(job); LS.set('cl_jobs',jobs);
  showToast(`"${job.role}" posted at ${job.company}!`,'success');
  document.getElementById('postJobForm').reset(); generateRoundInputs(3);
  document.getElementById('j_skillsTags').innerHTML=''; document.getElementById('j_skills').value='[]';
  setTimeout(()=>showPage('myjobs',document.querySelector('[data-page=myjobs]')),500);
}

function renderMyJobs() {
  const session=LS.get('cl_session'); if(!session) return;
  const jobs=(LS.get('cl_jobs')||[]).filter(j=>j.recruiterId===session.userId);
  const apps=LS.get('cl_applications')||[];
  const grid=document.getElementById('myJobsGrid'); if(!grid) return;
  if(!jobs.length){ grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-briefcase"></i><p>No jobs posted yet.</p></div>'; return; }
  grid.innerHTML=jobs.map(j=>renderRecruiterJobCard(j,apps)).join('');
}

/* ── RECRUITER APPLICATIONS with ROUND RESULT BUTTONS ── */
function renderRecruiterApps() {
  const session=LS.get('cl_session'); if(!session) return;
  const myJobs=(LS.get('cl_jobs')||[]).filter(j=>j.recruiterId===session.userId);
  const myJobIds=myJobs.map(j=>j.id);
  const apps=(LS.get('cl_applications')||[]).filter(a=>myJobIds.includes(a.jobId));
  const jobFilter=document.getElementById('appJobFilter');
  if(jobFilter) jobFilter.innerHTML='<option value="">All Jobs</option>'+myJobs.map(j=>`<option value="${j.id}">${j.role} — ${j.company}</option>`).join('');
  renderApplicantsTable(apps);
}

function filterRecruiterApps() {
  const session=LS.get('cl_session'); if(!session) return;
  const myJobs=(LS.get('cl_jobs')||[]).filter(j=>j.recruiterId===session.userId);
  const myJobIds=myJobs.map(j=>j.id);
  let apps=(LS.get('cl_applications')||[]).filter(a=>myJobIds.includes(a.jobId));
  const q=(document.getElementById('appSearch')?.value||'').toLowerCase();
  const jobId=document.getElementById('appJobFilter')?.value;
  const status=document.getElementById('appStatusFilter')?.value;
  if(q) apps=apps.filter(a=>a.studentName.toLowerCase().includes(q)||a.role.toLowerCase().includes(q)||a.company.toLowerCase().includes(q));
  if(jobId) apps=apps.filter(a=>a.jobId===jobId);
  if(status) apps=apps.filter(a=>a.status===status);
  renderApplicantsTable(apps);
}

function renderApplicantsTable(apps) {
  const tbody=document.getElementById('applicantsBody'), empty=document.getElementById('appsEmpty'), table=document.getElementById('applicantsTable');
  if(!tbody) return;
  if(!apps.length){ tbody.innerHTML=''; if(empty) empty.style.display='flex'; if(table) table.style.display='none'; return; }
  if(empty) empty.style.display='none'; if(table) table.style.display='table';

  const jobs = LS.get('cl_jobs') || [];

  tbody.innerHTML=apps.map(a=>{
    const job = jobs.find(j => j.id === a.jobId);
    const totalRounds = job?.rounds || 3;
    const roundDescs = job?.roundDescs || [];
    const roundResults = a.roundResults || [];
    const currentRound = a.currentRound || 0;

    // Current round description
    const currentRoundName = roundDescs[currentRound] || `Round ${currentRound + 1}`;

    // Round result buttons — only show if in_progress and not at final decision
    let roundActionHtml = '';
    if (a.status === 'in_progress') {
      roundActionHtml = `<div class="round-result-cell">
        <div class="round-info">📍 ${currentRoundName} (${currentRound + 1}/${totalRounds})</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="btn-pass" onclick="markRoundResult('${a.id}','passed')">✓ Pass</button>
          <button class="btn-fail" onclick="markRoundResult('${a.id}','failed')">✗ Fail</button>
        </div>
      </div>`;
    } else if (a.status === 'applied') {
      roundActionHtml = `<div class="round-result-cell"><button class="btn-advance" onclick="updateAppStatus('${a.id}','in_progress')">Start Review →</button></div>`;
    } else {
      const icon = a.status === 'selected' ? '✅' : '❌';
      roundActionHtml = `<span style="font-size:0.8rem;font-weight:700;color:var(--text3)">${icon} Final</span>`;
    }

    return `<tr id="approw_${a.id}">
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar" style="width:34px;height:34px;font-size:0.75rem">${a.studentName.substring(0,2).toUpperCase()}</div>
          <div><div style="font-weight:700">${a.studentName}</div><div style="font-size:0.76rem;color:var(--text3)">${a.studentEmail||''}</div></div>
        </div>
      </td>
      <td>${a.role}</td>
      <td>${a.company}</td>
      <td><span class="round-chip"><i class="fas fa-layer-group"></i> ${currentRound + 1}/${totalRounds}</span></td>
      <td><span class="app-status status-${a.status}">${statusText(a.status)}</span></td>
      <td>${fmtDate(a.appliedAt)}</td>
      <td>${roundActionHtml}</td>
    </tr>`;
  }).join('');
}

/* ── MARK ROUND RESULT (pass/fail a specific round) ── */
function markRoundResult(appId, result) {
  const apps = LS.get('cl_applications') || [];
  const idx = apps.findIndex(a => a.id === appId);
  if (idx === -1) return;

  const app = apps[idx];
  const jobs = LS.get('cl_jobs') || [];
  const job = jobs.find(j => j.id === app.jobId);
  const totalRounds = job?.rounds || 3;
  const currentRound = app.currentRound || 0;

  if (!app.roundResults) app.roundResults = [];
  app.roundResults[currentRound] = result;

  const roundName = (job?.roundDescs || [])[currentRound] || `Round ${currentRound + 1}`;

  if (result === 'failed') {
    app.status = 'rejected';
    addNotification(app.studentId, { title: '❌ Round Result Update', msg: `You did not clear ${roundName} at ${app.company} for ${app.role}.`, icon: '❌' });
    showToast(`${app.studentName} failed ${roundName}. Application rejected.`, 'error');
  } else {
    // Passed this round
    const nextRound = currentRound + 1;
    if (nextRound >= totalRounds) {
      // All rounds done — select them
      app.status = 'selected';
      app.currentRound = nextRound;
      addNotification(app.studentId, { title: '🎉 You\'ve been Selected!', msg: `Congratulations! You cleared all ${totalRounds} rounds and are selected for ${app.role} at ${app.company}!`, icon: '🎉' });
      showToast(`${app.studentName} cleared all rounds — SELECTED! 🎉`, 'success');
    } else {
      app.currentRound = nextRound;
      app.status = 'in_progress';
      const nextRoundName = (job?.roundDescs || [])[nextRound] || `Round ${nextRound + 1}`;
      addNotification(app.studentId, { title: `✅ Cleared ${roundName}!`, msg: `You passed ${roundName} at ${app.company}. Next: ${nextRoundName}.`, icon: '✅' });
      showToast(`${app.studentName} passed ${roundName}! Moving to ${nextRoundName}.`, 'success');
    }
  }

  apps[idx] = app;
  LS.set('cl_applications', apps);
  renderRecruiterApps();
  renderRecruiterOverview();
  updateDashTicker();
}

/* ── LEGACY: simple status update ── */
function updateAppStatus(appId, newStatus) {
  const apps=LS.get('cl_applications')||[];
  const idx=apps.findIndex(a=>a.id===appId); if(idx===-1) return;
  const oldStatus=apps[idx].status;
  apps[idx].status=newStatus;
  LS.set('cl_applications',apps);
  const notifMap={ selected:{title:'🎉 You\'ve been Selected!',msg:`Congratulations! You were selected for ${apps[idx].role} at ${apps[idx].company}.`,icon:'🎉'}, rejected:{title:'Application Update',msg:`Your application for ${apps[idx].role} at ${apps[idx].company} was not moved forward.`,icon:'📢'}, in_progress:{title:'Application In Progress',msg:`Your application for ${apps[idx].role} at ${apps[idx].company} is under review.`,icon:'⏳'} };
  if(notifMap[newStatus]&&oldStatus!==newStatus) addNotification(apps[idx].studentId,notifMap[newStatus]);
  showToast(`Application marked as "${statusText(newStatus)}"`, 'success');
  renderRecruiterApps(); renderRecruiterOverview(); updateDashTicker();
}

function renderApplicantRow(app,compact=false) {
  return `<div class="app-card" style="border-left:4px solid var(--blue)"><div class="app-company-icon">${app.company[0]}</div><div class="app-info"><div class="app-role">${app.studentName}</div><div class="app-company">${app.role} · ${app.company}</div><div class="app-date">${timeAgo(app.appliedAt)}</div></div><span class="app-status status-${app.status}">${statusText(app.status)}</span></div>`;
}

/* ══════════════════════════════════════════════
   PLACEMENT HEAD DASHBOARD
   ══════════════════════════════════════════════ */
function initHeadDashboard() {
  const user=requireSession('head'); if(!user) return;
  seedData(); initTheme(); setupThemeToggle('dashThemeToggle');
  const initials=(user.name||'PH').substring(0,2).toUpperCase();
  setText('sideUsername',user.name||'Placement Head');
  ['sideAvatar','topAvatar'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent=initials; });
  renderHeadOverview();
  updateDashTicker();
  updateHeadLiveCounters();
}

/* Auto-refresh head counts every 10 seconds */
function startHeadAutoRefresh() {
  setInterval(() => { updateHeadLiveCounters(); renderHeadOverview(); }, 10000);
}

function updateHeadLiveCounters() {
  const apps = LS.get('cl_applications') || [];
  const selected = apps.filter(a => a.status === 'selected').length;
  const rejected = apps.filter(a => a.status === 'rejected').length;
  const inProgress = apps.filter(a => a.status === 'in_progress').length;
  const applied = apps.filter(a => a.status === 'applied').length;

  setText('topAccepted', selected);
  setText('topRejected', rejected);
  setText('ph_totalAccepted', selected);
  setText('ph_totalRejected', rejected);
  setText('ph_totalInProgress', inProgress);
  setText('ph_totalApplied', applied);
}

function renderHeadOverview() {
  const students=(LS.get('cl_users')||[]).filter(u=>u.role==='student');
  const jobs=LS.get('cl_jobs')||[];
  const apps=LS.get('cl_applications')||[];
  const companies=[...new Set(jobs.map(j=>j.company))];
  const placedStudents=new Set(apps.filter(a=>a.status==='selected').map(a=>a.studentId));
  const rejectedStudents=new Set(apps.filter(a=>a.status==='rejected').map(a=>a.studentId));
  const inProgress=new Set(apps.filter(a=>a.status==='in_progress'&&!placedStudents.has(a.studentId)).map(a=>a.studentId));

  setText('ph_students',students.length); setText('ph_placed',placedStudents.size);
  setText('ph_companies',companies.length); setText('ph_jobs',jobs.length);
  updateHeadLiveCounters();

  // Donut
  const pct=students.length>0?Math.round((placedStudents.size/students.length)*100):0;
  const donut=document.getElementById('placementDonut');
  if(donut){ donut.style.background=`conic-gradient(#C8F5C0 0% ${pct}%, var(--border) ${pct}% 100%)`; setText('donutPct',pct+'%'); }

  setText('ph_placedLeg',placedStudents.size);
  setText('ph_inProgressLeg',inProgress.size);
  setText('ph_rejectedLeg',apps.filter(a=>a.status==='rejected').length);
  setText('ph_notAppliedLeg',students.length-placedStudents.size-inProgress.size-rejectedStudents.size);

  // Top companies bar chart
  const companyApps={};
  apps.filter(a=>a.status==='selected').forEach(a=>{companyApps[a.company]=(companyApps[a.company]||0)+1;});
  const topCompanies=Object.entries(companyApps).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const maxC=topCompanies[0]?.[1]||1;
  const topChart=document.getElementById('topCompaniesChart');
  if(topChart){ if(!topCompanies.length){ topChart.innerHTML='<div class="empty-state"><p>No selections yet.</p></div>'; } else { const colors=['#A78BFA','#60A5FA','#34D399','#F472B6','#FBBF24']; topChart.innerHTML=topCompanies.map(([co,cnt],i)=>`<div class="bc-item"><div class="bc-label"><span>${co}</span><span>${cnt} selected</span></div><div class="bc-bar"><div class="bc-fill" style="width:${(cnt/maxC)*100}%;background:${colors[i%colors.length]}"></div></div></div>`).join(''); } }

  // Status chart
  const statusCounts={applied:0,in_progress:0,selected:0,rejected:0};
  apps.forEach(a=>{ if(statusCounts[a.status]!==undefined) statusCounts[a.status]++; });
  const maxS=Math.max(...Object.values(statusCounts),1);
  const statusColors={applied:'#60A5FA',in_progress:'#FBBF24',selected:'#34D399',rejected:'#F87171'};
  const statusChart=document.getElementById('statusChart');
  if(statusChart) statusChart.innerHTML=Object.entries(statusCounts).map(([st,cnt])=>`<div class="sc-item"><div class="sc-label-text">${statusText(st)}</div><div class="sc-bar"><div class="sc-fill" style="width:${(cnt/maxS)*100}%;background:${statusColors[st]}"></div></div><div class="sc-count">${cnt}</div></div>`).join('');

  // Skills demand
  const skillCount={};
  jobs.forEach(j=>(j.skills||[]).forEach(s=>{ skillCount[s]=(skillCount[s]||0)+1; }));
  const topSkills=Object.entries(skillCount).sort((a,b)=>b[1]-a[1]).slice(0,12);
  const skillsDemand=document.getElementById('skillsDemand');
  if(skillsDemand) skillsDemand.innerHTML=topSkills.map(([sk,cnt])=>`<div class="sd-chip">${sk}<span class="sd-count">${cnt}</span></div>`).join('');
}

function renderStudentsTable(statusFilter='all') {
  const students=(LS.get('cl_users')||[]).filter(u=>u.role==='student');
  const apps=LS.get('cl_applications')||[];
  const q=(document.getElementById('studentSearch')?.value||'').toLowerCase();
  let filtered=students.filter(s=>!q||s.name?.toLowerCase().includes(q)||s.email?.toLowerCase().includes(q)||s.uni?.toLowerCase().includes(q));

  const getStatus=sid=>{ const sa=apps.filter(a=>a.studentId===sid); if(sa.some(a=>a.status==='selected')) return 'selected'; if(sa.some(a=>a.status==='in_progress')) return 'in_progress'; if(sa.some(a=>a.status==='rejected')) return 'rejected'; if(sa.some(a=>a.status==='applied')) return 'applied'; return 'none'; };
  if(statusFilter!=='all') filtered=filtered.filter(s=>getStatus(s.id)===statusFilter);

  const tbody=document.getElementById('studentsBody'), empty=document.getElementById('studentsEmpty'), table=document.getElementById('studentsTable');
  if(!tbody) return;
  if(!filtered.length){ tbody.innerHTML=''; if(empty) empty.style.display='flex'; if(table) table.style.display='none'; return; }
  if(empty) empty.style.display='none'; if(table) table.style.display='table';

  tbody.innerHTML=filtered.map(s=>{
    const sa=apps.filter(a=>a.studentId===s.id);
    const bestStatus=getStatus(s.id);
    const accepted=sa.filter(a=>a.status==='selected').length;
    const rejected=sa.filter(a=>a.status==='rejected').length;
    return `<tr><td><div style="display:flex;align-items:center;gap:10px"><div class="avatar" style="width:34px;height:34px;font-size:0.75rem">${((s.fname||s.name||'?')[0]+(s.lname||'')[0]).toUpperCase()}</div><div><div style="font-weight:700">${s.fname||''} ${s.lname||''}</div><div style="font-size:0.76rem;color:var(--text3)">${s.email}</div></div></div></td><td>${s.uni||'—'}</td><td>${(s.skills||[]).slice(0,3).map(sk=>`<span class="skill-tag" style="font-size:0.72rem">${sk}</span>`).join('')}${(s.skills||[]).length>3?`<span style="font-size:0.72rem;color:var(--text3)"> +${(s.skills||[]).length-3}</span>`:''}</td><td style="font-weight:700">${sa.length}</td><td class="acc-count">${accepted}</td><td class="rej-count">${rejected}</td><td><span class="app-status status-${bestStatus}">${bestStatus==='none'?'Not Applied':statusText(bestStatus)}</span></td></tr>`;
  }).join('');
}

let currentStudentStatusFilter='all';
function filterStudentsByStatus(status,btn) { currentStudentStatusFilter=status; document.querySelectorAll('.stab').forEach(t=>t.classList.remove('active')); btn.classList.add('active'); renderStudentsTable(status); }
function filterStudentTable() { renderStudentsTable(currentStudentStatusFilter); }

function renderCompaniesGrid() {
  const jobs=LS.get('cl_jobs')||[], apps=LS.get('cl_applications')||[], companies={};
  jobs.forEach(j=>{ if(!companies[j.company]) companies[j.company]={name:j.company,jobs:0,selected:0,rejected:0}; companies[j.company].jobs++; });
  apps.filter(a=>a.status==='selected').forEach(a=>{ if(companies[a.company]) companies[a.company].selected++; });
  apps.filter(a=>a.status==='rejected').forEach(a=>{ if(companies[a.company]) companies[a.company].rejected++; });
  const grid=document.getElementById('companiesGrid'); if(!grid) return;
  const list=Object.values(companies);
  if(!list.length){ grid.innerHTML='<div class="empty-state"><i class="fas fa-building"></i><p>No companies registered yet.</p></div>'; return; }
  grid.innerHTML=list.map(c=>`<div class="company-card"><div class="company-logo">${c.name[0]}</div><div class="company-name">${c.name}</div><div class="company-jobs">${c.jobs} job listing${c.jobs!==1?'s':''}</div>${c.selected>0?`<span class="company-badge">✅ ${c.selected} selected</span>`:''}</div>`).join('');
}

function renderHeadJobs() {
  const jobs=LS.get('cl_jobs')||[], grid=document.getElementById('headJobsGrid'); if(!grid) return;
  if(!jobs.length){ grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><i class="fas fa-briefcase"></i><p>No jobs posted yet.</p></div>'; return; }
  grid.innerHTML=jobs.map(j=>`<div class="job-card"><div class="job-card-header"><div class="job-company-icon">${j.company[0]}</div><span class="jm-chip" style="font-size:0.72rem">${j.rounds} rounds</span></div><div class="job-role">${j.role}</div><div class="job-company">${j.company}</div><div class="job-meta"><span class="jm-chip"><i class="fas fa-users"></i>${j.openings} openings</span><span class="jm-chip"><i class="fas fa-rupee-sign"></i>${j.package||'N/A'}</span><span class="jm-chip"><i class="fas fa-calendar"></i>${new Date(j.deadline).toLocaleDateString()}</span></div><div class="job-skills">${(j.skills||[]).map(s=>`<span class="js-tag">${s}</span>`).join('')}</div></div>`).join('');
}

/* ── LANDING PAGE INIT ── */
if (document.getElementById('navbar')) {
  initTheme(); setupThemeToggle('themeToggle'); seedData();
  document.addEventListener('DOMContentLoaded', initPasswordMeters);
  const navLinks=document.querySelectorAll('.nav-link');
  const sections=['home','about','roles'];
  window.addEventListener('scroll',()=>{ let current='home'; sections.forEach(id=>{ const sec=document.getElementById(id); if(sec&&window.scrollY>=sec.offsetTop-120) current=id; }); navLinks.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+current)); });
}
