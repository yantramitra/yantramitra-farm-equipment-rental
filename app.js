"use strict";

/* ---------------- i18n ---------------- */
const I18N = {
  en: {
    tagline:"Farm equipment, shared across your village",
    farmer:"Farmer", owner:"Owner",
    searchLabel:"Search", searchPh:"Equipment, village or owner",
    distance:"Within", anyDistance:"Any distance",
    needOn:"I need it on",
    all:"All equipment",
    results:n=>n+(n===1?" machine found":" machines found"),
    perDay:"/day", km:"km away", condition:"Condition",
    viewBook:"View & book",
    available:"Available", bookedOut:"Booked on that date",
    details:"Details", availability:"Next 3 weeks",
    requestTitle:"Rental request",
    from:"From", to:"To", name:"Your name", phone:"Phone number", note:"Note (optional)",
    send:"Send request", cancel:"Cancel",
    sent:"Request sent. The owner will accept or decline it, and you will see the status in their dashboard.",
    errName:"Please enter your name.", errPhone:"Please enter a 10-digit phone number.",
    errDates:"Please choose valid dates.", errOverlap:"Those dates overlap a confirmed booking. Pick other dates.",
    myListings:"My equipment", addListing:"Add equipment", requests:"Rental requests",
    noRequests:"No requests yet. Requests from farmers appear here.",
    noListings:"You have no equipment listed yet.",
    accept:"Accept", decline:"Decline", accepted:"Confirmed", declined:"Declined", pending:"Pending",
    type:"Equipment type", price:"Price per day (₹)", village:"Village", dist:"Distance (km)",
    photo:"Photo (optional)", save:"Save listing", cancelAdd:"Cancel",
    errListing:"Please fill type, price, village and distance.",
    listingAdded:"Equipment added.",
    eqTractor:"Tractor", eqHarvester:"Harvester", eqSeeddrill:"Seed drill", eqPump:"Water pump",
    eqRotavator:"Rotavator", eqSprayer:"Power sprayer", eqTiller:"Power tiller", eqTransplanter:"Paddy transplanter",
    ownerLabel:"Owner", callHint:"Contact is shared after the owner accepts.",
    footNote:"Demo data only. Listings, owners and bookings are samples for this hackathon prototype; nothing is sent to anyone.",
    reset:"Reset demo data", closed:"Close", reqFor:"Request for",
    status:"Status", dates:"Dates", farmerName:"Farmer", newReq:"New request from", bookedDatesLabel:"Booked"
  },
  te: {
    tagline:"యంత్రాలు అద్దెకు, మీ ఊరిలోనే",
    farmer:"రైతు", owner:"యజమాని",
    searchLabel:"వెతకండి", searchPh:"యంత్రం, ఊరు లేదా యజమాని",
    distance:"దూరం", anyDistance:"ఏ దూరమైనా",
    needOn:"నాకు కావాల్సిన రోజు",
    all:"అన్ని యంత్రాలు",
    results:n=>n+(n===1?" యంత్రం దొరికింది":" యంత్రాలు దొరికాయి"),
    perDay:"/రోజు", km:"కి.మీ దూరం", condition:"పరిస్థితి",
    viewBook:"చూడండి & బుక్ చేయండి",
    available:"అందుబాటులో", bookedOut:"ఆ రోజు బుక్ అయింది",
    details:"వివరాలు", availability:"రాబోయే 3 వారాలు",
    requestTitle:"అద్దె అభ్యర్థన",
    from:"నుండి", to:"వరకు", name:"మీ పేరు", phone:"ఫోన్ నంబర్", note:"గమనిక (ఐచ్ఛికం)",
    send:"అభ్యర్థన పంపండి", cancel:"రద్దు",
    sent:"అభ్యర్థన పంపబడింది. యజమాని అంగీకరించినా తిరస్కరించినా స్థితి అక్కడ కనిపిస్తుంది.",
    errName:"మీ పేరు రాయండి.", errPhone:"10 అంకెల ఫోన్ నంబర్ రాయండి.",
    errDates:"సరైన తేదీలు ఎంచుకోండి.", errOverlap:"ఆ తేదీలు ఇప్పటికే బుక్ అయ్యాయి. వేరే తేదీలు ఎంచుకోండి.",
    myListings:"నా యంత్రాలు", addListing:"యంత్రం జోడించండి", requests:"అద్దె అభ్యర్థనలు",
    noRequests:"ఇంకా అభ్యర్థనలు లేవు. రైతుల అభ్యర్థనలు ఇక్కడ కనిపిస్తాయి.",
    noListings:"మీరు ఇంకా యంత్రం జోడించలేదు.",
    accept:"అంగీకరించు", decline:"తిరస్కరించు", accepted:"ఖరారైంది", declined:"తిరస్కరించారు", pending:"పెండింగ్",
    type:"యంత్రం రకం", price:"రోజుకు ధర (₹)", village:"ఊరు", dist:"దూరం (కి.మీ)",
    photo:"ఫోటో (ఐచ్ఛికం)", save:"భద్రపరచండి", cancelAdd:"రద్దు",
    errListing:"రకం, ధర, ఊరు, దూరం తప్పనిసరి.",
    listingAdded:"యంత్రం జోడించబడింది.",
    eqTractor:"ట్రాక్టర్", eqHarvester:"హార్వెస్టర్", eqSeeddrill:"విత్తన డ్రిల్", eqPump:"నీటి పంపు",
    eqRotavator:"రోటవేటర్", eqSprayer:"పిచికారీ యంత్రం", eqTiller:"పవర్ టిల్లర్", eqTransplanter:"నాట్లు యంత్రం",
    ownerLabel:"యజమాని", callHint:"యజమాని అంగీకరించిన తర్వాత ఫోన్ నంబర్ ఇస్తారు.",
    footNote:"ఇది డెమో డేటా. యంత్రాలు, యజమానులు, బుకింగ్‌లు నమూనాలు మాత్రమే.",
    reset:"డెమో డేటా రీసెట్", closed:"మూసివేయి", reqFor:"అభ్యర్థన",
    status:"స్థితి", dates:"తేదీలు", farmerName:"రైతు", newReq:"కొత్త అభ్యర్థన", bookedDatesLabel:"బుక్ అయిన రోజులు"
  }
};

const TYPES = [
  {id:"tractor", icon:"tractor"},
  {id:"harvester", icon:"harvester"},
  {id:"seeddrill", icon:"seeddrill"},
  {id:"pump", icon:"pump"},
  {id:"rotavator", icon:"rotavator"},
  {id:"sprayer", icon:"sprayer"},
  {id:"tiller", icon:"tiller"},
  {id:"transplanter", icon:"transplanter"}
];

const ICONS = {
  tractor:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17" r="2.6"/><circle cx="18" cy="18" r="2"/><path d="M4.4 17V12h5.2l1.8 4.2M9.6 12 8.4 7h4.2l1.2 5"/><path d="M14 12h4v4"/></svg>',
  harvester:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="17.5" r="2.4"/><circle cx="17" cy="17.5" r="2.4"/><path d="M4.5 17.5v-5h7l2-4h3v9"/><path d="M13.5 8.5 16 4"/></svg>',
  seeddrill:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15h18M6 15v3M10 15v3M14 15v3M18 15v3"/><path d="M5 11h14l-2-4H7l-2 4Z"/></svg>',
  pump:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="9" width="9" height="7" rx="1.5"/><path d="M14 12h4a2 2 0 0 1 0 4h-4M7 9V6h5"/><path d="M4 19h13"/></svg>',
  rotavator:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="16" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="18" cy="16" r="2"/><path d="M4 11h16M6 11V8h12v3"/></svg>',
  sprayer:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h6v6H8z"/><path d="M8 10v9M14 7h4l1 4M4 19h16"/><path d="M11 13v6"/></svg>',
  tiller:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="17" r="2.4"/><path d="M13.6 17H4M6 17V9h7l3 4"/><path d="M9 9V6"/></svg>',
  transplanter:'<svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18h16"/><path d="M7 18V9l3 3V9l3 3V9l3 3V9"/><path d="M6 18v2M12 18v2M18 18v2"/></svg>'
};

/* ---------------- state ---------------- */
const KEY = "yantramitra.v1";
const ME = "Mandava Sai Kumar";

const state = {
  lang: "en",
  role: "farmer",
  type: "all",
  q: "",
  maxDist: 999,
  needDate: "",
  equipment: [],
  requests: []
};

function t(key, arg){ const v = I18N[state.lang][key]; return typeof v === "function" ? v(arg) : v; }
function typeName(id){ return I18N[state.lang]["eq" + id.charAt(0).toUpperCase() + id.slice(1)] || id; }
function uid(){ return Math.random().toString(36).slice(2, 9); }
function todayISO(){ const d = new Date(); d.setHours(12,0,0,0); return d.toISOString().slice(0,10); }
function addDays(iso, n){ const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); }
function fmtDate(iso){ if(!iso) return "—"; const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString(state.lang === "te" ? "te-IN" : "en-IN", {day:"2-digit", month:"short"}); }
function overlaps(aFrom,aTo,bFrom,bTo){ return aFrom <= bTo && bFrom <= aTo; }
function isFree(eq, from, to){
  return !eq.booked.some(b => overlaps(from, to, b.from, b.to));
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

/* ---------------- seed data ---------------- */
function seed(){
  const t0 = todayISO();
  return {
    equipment: [
      {id:"e1", type:"tractor", owner:ME, village:"Buthumalli", dist:0, price:1800, condition:"Good",
       model:"Mahindra 575 DI, 45 HP", photo:"", booked:[{from:addDays(t0,4), to:addDays(t0,6)}]},
      {id:"e2", type:"sprayer", owner:ME, village:"Buthumalli", dist:0, price:250, condition:"Very good",
       model:"Battery sprayer, 16 L tank", photo:"", booked:[]},
      {id:"e3", type:"harvester", owner:"Anjaneyulu K", village:"Vemuru", dist:6, price:6500, condition:"Good",
       model:"Kubota combine harvester", photo:"", booked:[{from:addDays(t0,2), to:addDays(t0,5)}]},
      {id:"e4", type:"seeddrill", owner:"Ravi Teja P", village:"Jampani", dist:3, price:700, condition:"Good",
       model:"9-row seed drill", photo:"", booked:[]},
      {id:"e5", type:"pump", owner:"Lakshmi Narayana", village:"Buthumalli", dist:1, price:350, condition:"Fair",
       model:"5 HP diesel water pump", photo:"", booked:[{from:addDays(t0,1), to:addDays(t0,2)}]},
      {id:"e6", type:"rotavator", owner:"Venkateswarlu M", village:"Kollur", dist:8, price:900, condition:"Good",
       model:"6 ft rotavator", photo:"", booked:[]},
      {id:"e7", type:"tiller", owner:"Nageswara Rao", village:"Repalle", dist:22, price:1100, condition:"Very good",
       model:"VST power tiller, 13 HP", photo:"", booked:[]},
      {id:"e8", type:"transplanter", owner:"Prasad B", village:"Chunduru", dist:30, price:2500, condition:"Good",
       model:"8-row paddy transplanter", photo:"", booked:[{from:addDays(t0,7), to:addDays(t0,9)}]}
    ],
    requests: [
      {id:"r1", eqId:"e1", name:"Srinivas Rao", phone:"98xxxxxx21", from:addDays(t0,4), to:addDays(t0,6),
       note:"Paddy field, 2 acres", status:"accepted", created:addDays(t0,-2)},
      {id:"r2", eqId:"e2", name:"Koteswara Rao", phone:"97xxxxxx08", from:addDays(t0,3), to:addDays(t0,3),
       note:"", status:"pending", created:addDays(t0,-1)}
    ]
  };
}

function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if(raw){ const d = JSON.parse(raw); state.equipment = d.equipment || []; state.requests = d.requests || []; return; }
  }catch(e){ /* ignore corrupt storage */ }
  const s = seed(); state.equipment = s.equipment; state.requests = s.requests; save();
}
function save(){
  try{ localStorage.setItem(KEY, JSON.stringify({equipment:state.equipment, requests:state.requests})); }
  catch(e){ /* storage may be full or blocked; the app still works for this session */ }
}

/* ---------------- farmer view ---------------- */
function visibleEquipment(){
  const q = state.q.trim().toLowerCase();
  return state.equipment.filter(e => {
    if(state.type !== "all" && e.type !== state.type) return false;
    if(e.dist > state.maxDist) return false;
    if(q){
      const hay = [e.model, e.village, e.owner, typeName(e.type)].join(" ").toLowerCase();
      if(hay.indexOf(q) === -1) return false;
    }
    if(state.needDate){
      const d = state.needDate;
      if(!isFree(e, d, d)) return false;
    }
    return true;
  }).sort((a,b) => a.dist - b.dist || a.price - b.price);
}

function renderChips(){
  const box = document.getElementById("typeChips");
  const all = '<button class="chip" data-type="all" aria-pressed="' + (state.type === "all") + '">' + esc(t("all")) + "</button>";
  box.innerHTML = all + TYPES.map(ty =>
    '<button class="chip" data-type="' + ty.id + '" aria-pressed="' + (state.type === ty.id) + '">' + esc(typeName(ty.id)) + "</button>"
  ).join("");
  box.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    state.type = b.dataset.type; renderChips(); renderFarmer();
  }));
}

function renderFarmer(){
  const list = visibleEquipment();
  const grid = document.getElementById("listings");
  document.getElementById("resultCount").textContent = t("results", list.length);
  const villages = new Set(state.equipment.map(e => e.village)).size;
  document.getElementById("stats").innerHTML =
    "<b>" + state.equipment.length + "</b> " + (state.lang === "te" ? "యంత్రాలు" : "machines") +
    " · <b>" + villages + "</b> " + (state.lang === "te" ? "ఊళ్లు" : "villages");

  if(!list.length){
    grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
      (state.lang === "te" ? "ఈ వెతుకులాటకు ఏమీ దొరకలేదు. దూరం పెంచి చూడండి." : "Nothing matches that search. Try a wider distance or another date.") +
      "</div>";
    return;
  }
  grid.innerHTML = list.map(e => {
    const free = state.needDate ? isFree(e, state.needDate, state.needDate) : true;
    return '<article class="card">' +
      '<div class="thumb">' + (e.photo ? '<img alt="" src="' + e.photo + '">' : ICONS[e.type]) +
        '<span class="badge ' + (free ? "" : "off") + '">' + esc(free ? t("available") : t("bookedOut")) + "</span>" +
      "</div>" +
      '<div class="body">' +
        "<h3>" + esc(e.model) + "</h3>" +
        '<div class="sub">' + esc(typeName(e.type)) + " · " + esc(e.village) + " · " + e.dist + " " + esc(t("km")) + "</div>" +
        '<div class="sub">' + esc(t("condition")) + ": " + esc(e.condition) + "</div>" +
        '<div class="row"><span class="price">₹' + e.price.toLocaleString("en-IN") + "<small>" + esc(t("perDay")) + "</small></span>" +
        '<button class="btn small" data-open="' + e.id + '">' + esc(t("viewBook")) + "</button></div>" +
      "</div></article>";
  }).join("");
  grid.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => openDetail(b.dataset.open)));
}

/* ---------------- detail modal ---------------- */
let modalEqId = null;

function openDetail(id){
  const eq = state.equipment.find(e => e.id === id);
  if(!eq) return;
  modalEqId = id;
  const t0 = todayISO();
  let cal = "";
  const dayNames = state.lang === "te"
    ? ["ఆ","సో","మం","బు","గు","శు","శ"]
    : ["S","M","T","W","T","F","S"];
  cal += dayNames.map(d => "<span>" + d + "</span>").join("");
  const startDow = new Date(t0 + "T12:00:00").getDay();
  for(let i = 0; i < startDow; i++) cal += "<span></span>";
  for(let i = 0; i < 21; i++){
    const d = addDays(t0, i);
    const free = isFree(eq, d, d);
    cal += '<span class="day ' + (free ? "free" : "booked") + '" title="' + d + '">' + new Date(d + "T12:00:00").getDate() + "</span>";
  }

  document.getElementById("mTitle").textContent = eq.model;
  document.getElementById("mSub").textContent = typeName(eq.type) + " · " + eq.village + " · " + eq.dist + " " + t("km") + " · " + eq.owner;
  document.getElementById("mBody").innerHTML =
    '<div class="row"><span class="price" style="font-size:20px">₹' + eq.price.toLocaleString("en-IN") + "<small>" + esc(t("perDay")) + "</small></span>" +
      '<span class="pill">' + esc(t("condition")) + ": " + esc(eq.condition) + "</span></div>" +
    "<div><div class='f'>" + esc(t("availability")) + "</div><div class='cal'>" + cal + "</div>" +
      "<div class='hint' style='margin-top:6px'>" + (state.lang === "te" ? "ఆకుపచ్చ = అందుబాటులో, ఎరుపు = బుక్ అయింది." : "Green = free, red = already booked.") + "</div></div>" +
    "<hr style='border:0;border-top:1px solid var(--line);margin:2px 0'>" +
    "<h3 style='font-size:15px'>" + esc(t("requestTitle")) + "</h3>" +
    '<div class="field-2">' +
      '<div><label class="f" for="rFrom">' + esc(t("from")) + '</label><input type="date" id="rFrom" min="' + t0 + '" value="' + (state.needDate || addDays(t0,1)) + '"></div>' +
      '<div><label class="f" for="rTo">' + esc(t("to")) + '</label><input type="date" id="rTo" min="' + t0 + '" value="' + (state.needDate || addDays(t0,1)) + '"></div>' +
    "</div>" +
    '<div><label class="f" for="rName">' + esc(t("name")) + '</label><input type="text" id="rName" autocomplete="name"></div>' +
    '<div><label class="f" for="rPhone">' + esc(t("phone")) + '</label><input type="tel" id="rPhone" inputmode="numeric" autocomplete="tel"></div>' +
    '<div><label class="f" for="rNote">' + esc(t("note")) + '</label><textarea id="rNote"></textarea></div>' +
    '<div id="mMsg"></div>' +
    '<div class="row"><button class="btn ghost" id="mCancel">' + esc(t("cancel")) + '</button>' +
      '<button class="btn" id="mSend">' + esc(t("send")) + "</button></div>" +
    '<div class="hint">' + esc(t("callHint")) + "</div>";

  document.getElementById("mCancel").addEventListener("click", closeModal);
  document.getElementById("mSend").addEventListener("click", submitRequest);
  document.getElementById("modal").hidden = false;
  document.getElementById("mClose").focus();
}

function closeModal(){
  document.getElementById("modal").hidden = true;
  modalEqId = null;
}

function submitRequest(){
  const eq = state.equipment.find(e => e.id === modalEqId);
  if(!eq) return;
  const from = document.getElementById("rFrom").value;
  const to = document.getElementById("rTo").value;
  const name = document.getElementById("rName").value.trim();
  const phone = document.getElementById("rPhone").value.replace(/\D/g, "");
  const note = document.getElementById("rNote").value.trim();
  const msg = document.getElementById("mMsg");

  if(!name){ msg.innerHTML = '<div class="error">' + esc(t("errName")) + "</div>"; return; }
  if(phone.length !== 10){ msg.innerHTML = '<div class="error">' + esc(t("errPhone")) + "</div>"; return; }
  if(!from || !to || from > to){ msg.innerHTML = '<div class="error">' + esc(t("errDates")) + "</div>"; return; }
  if(!isFree(eq, from, to)){ msg.innerHTML = '<div class="error">' + esc(t("errOverlap")) + "</div>"; return; }

  state.requests.push({id:uid(), eqId:eq.id, name:name, phone:phone.slice(0,2) + "xxxxxx" + phone.slice(-2),
    from:from, to:to, note:note, status:"pending", created:todayISO()});
  save();
  msg.innerHTML = '<div class="ok">' + esc(t("sent")) + "</div>";
  document.getElementById("mSend").disabled = true;
  renderOwner();
}

/* ---------------- owner view ---------------- */
function renderOwner(){
  const mine = state.equipment.filter(e => e.owner === ME);
  const box = document.getElementById("myListings");
  box.innerHTML = mine.length ? mine.map(e =>
    '<div class="item"><h4>' + esc(e.model) + "</h4>" +
    '<div class="sub">' + esc(typeName(e.type)) + " · " + esc(e.village) + " · ₹" + e.price.toLocaleString("en-IN") + esc(t("perDay")) + "</div>" +
    '<div class="sub">' + esc(t("condition")) + ": " + esc(e.condition) + " · " + esc(t("bookedDatesLabel")) + ": " +
      (e.booked.length ? e.booked.map(b => fmtDate(b.from) + "–" + fmtDate(b.to)).join(", ") : (state.lang === "te" ? "లేదు" : "none")) + "</div></div>"
  ).join("") : '<div class="empty">' + esc(t("noListings")) + "</div>";

  const reqs = state.requests.filter(r => mine.some(e => e.id === r.eqId))
    .sort((a,b) => (a.status === "pending" ? -1 : 1) - (b.status === "pending" ? -1 : 1));
  document.getElementById("pendingCount").textContent = reqs.filter(r => r.status === "pending").length + " " + t("pending");

  const rbox = document.getElementById("requestList");
  if(!reqs.length){ rbox.innerHTML = '<div class="empty">' + esc(t("noRequests")) + "</div>"; return; }
  rbox.innerHTML = reqs.map(r => {
    const eq = state.equipment.find(e => e.id === r.eqId);
    return '<div class="item">' +
      '<div class="row"><h4>' + esc(eq ? eq.model : "") + '</h4><span class="pill ' + r.status + '">' + esc(t(r.status)) + "</span></div>" +
      '<div class="sub">' + esc(r.name) + " · " + esc(r.phone) + "</div>" +
      '<div class="sub">' + esc(t("dates")) + ": " + fmtDate(r.from) + " – " + fmtDate(r.to) + "</div>" +
      (r.note ? '<div class="sub">“' + esc(r.note) + "”</div>" : "") +
      (r.status === "pending"
        ? '<div class="row" style="margin-top:8px"><button class="btn small warn" data-decline="' + r.id + '">' + esc(t("decline")) + "</button>" +
          '<button class="btn small" data-accept="' + r.id + '">' + esc(t("accept")) + "</button></div>"
        : "") +
      "</div>";
  }).join("");

  rbox.querySelectorAll("[data-accept]").forEach(b => b.addEventListener("click", () => decide(b.dataset.accept, "accepted")));
  rbox.querySelectorAll("[data-decline]").forEach(b => b.addEventListener("click", () => decide(b.dataset.decline, "declined")));
}

function decide(reqId, status){
  const r = state.requests.find(x => x.id === reqId);
  if(!r) return;
  const eq = state.equipment.find(e => e.id === r.eqId);
  if(status === "accepted" && eq){
    if(!isFree(eq, r.from, r.to)){ alert(t("errOverlap")); return; }
    eq.booked.push({from:r.from, to:r.to});
  }
  r.status = status;
  save();
  renderOwner(); renderFarmer();
}

/* ---------------- add listing ---------------- */
function openAddListing(){
  document.getElementById("mTitle").textContent = t("addListing");
  document.getElementById("mSub").textContent = ME;
  document.getElementById("mBody").innerHTML =
    '<div><label class="f" for="aType">' + esc(t("type")) + '</label><select id="aType">' +
      TYPES.map(ty => '<option value="' + ty.id + '">' + esc(typeName(ty.id)) + "</option>").join("") + "</select></div>" +
    '<div><label class="f" for="aModel">' + (state.lang === "te" ? "మోడల్" : "Model / description") + '</label><input type="text" id="aModel"></div>' +
    '<div class="field-2"><div><label class="f" for="aPrice">' + esc(t("price")) + '</label><input type="number" id="aPrice" min="0" step="50"></div>' +
      '<div><label class="f" for="aCond">' + esc(t("condition")) + '</label><select id="aCond"><option>Good</option><option>Very good</option><option>Fair</option></select></div></div>' +
    '<div class="field-2"><div><label class="f" for="aVillage">' + esc(t("village")) + '</label><input type="text" id="aVillage" value="Buthumalli"></div>' +
      '<div><label class="f" for="aDist">' + esc(t("dist")) + '</label><input type="number" id="aDist" min="0" value="0"></div></div>' +
    '<div><label class="f" for="aPhoto">' + esc(t("photo")) + '</label><input type="file" id="aPhoto" accept="image/*"></div>' +
    '<div id="mMsg"></div>' +
    '<div class="row"><button class="btn ghost" id="mCancel">' + esc(t("cancelAdd")) + "</button>" +
      '<button class="btn" id="aSave">' + esc(t("save")) + "</button></div>";
  document.getElementById("mCancel").addEventListener("click", closeModal);
  document.getElementById("aSave").addEventListener("click", saveListing);
  document.getElementById("modal").hidden = false;
}

function saveListing(){
  const type = document.getElementById("aType").value;
  const model = document.getElementById("aModel").value.trim() || typeName(type);
  const price = parseInt(document.getElementById("aPrice").value, 10);
  const village = document.getElementById("aVillage").value.trim();
  const dist = parseInt(document.getElementById("aDist").value, 10);
  const cond = document.getElementById("aCond").value;
  const file = document.getElementById("aPhoto").files[0];
  const msg = document.getElementById("mMsg");

  if(!type || !village || isNaN(price) || isNaN(dist)){
    msg.innerHTML = '<div class="error">' + esc(t("errListing")) + "</div>"; return;
  }
  const finish = photo => {
    state.equipment.push({id:uid(), type:type, owner:ME, village:village, dist:dist, price:price,
      condition:cond, model:model, photo:photo, booked:[]});
    save(); closeModal(); renderOwner(); renderFarmer();
  };
  if(file && file.size < 400000){
    const fr = new FileReader();
    fr.onload = () => finish(fr.result);
    fr.readAsDataURL(file);
  } else { finish(""); }
}

/* ---------------- language / role ---------------- */
function applyLang(){
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if(I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const k = el.dataset.i18nPh;
    if(I18N[state.lang][k]) el.placeholder = I18N[state.lang][k];
  });
  const opt = document.querySelector('#maxDist option[value="999"]');
  if(opt) opt.textContent = t("anyDistance");
  document.getElementById("langBtn").textContent = state.lang === "en" ? "తెలుగు" : "English";
}

function setRole(role){
  state.role = role;
  const farmer = role === "farmer";
  document.getElementById("tabFarmer").setAttribute("aria-selected", String(farmer));
  document.getElementById("tabOwner").setAttribute("aria-selected", String(!farmer));
  document.getElementById("viewFarmer").hidden = !farmer;
  document.getElementById("viewOwner").hidden = farmer;
  if(!farmer) renderOwner();
}

/* ---------------- wiring ---------------- */
load();
applyLang();
renderChips();
renderFarmer();
renderOwner();

document.getElementById("q").addEventListener("input", e => { state.q = e.target.value; renderFarmer(); });
document.getElementById("maxDist").addEventListener("change", e => { state.maxDist = parseInt(e.target.value, 10); renderFarmer(); });
document.getElementById("needDate").addEventListener("change", e => { state.needDate = e.target.value; renderFarmer(); });
document.getElementById("tabFarmer").addEventListener("click", () => setRole("farmer"));
document.getElementById("tabOwner").addEventListener("click", () => setRole("owner"));
document.getElementById("langBtn").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "te" : "en";
  applyLang(); renderChips(); renderFarmer(); renderOwner();
  if(modalEqId) openDetail(modalEqId);
});
document.getElementById("mClose").addEventListener("click", closeModal);
document.getElementById("modal").addEventListener("click", e => { if(e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", e => { if(e.key === "Escape" && !document.getElementById("modal").hidden) closeModal(); });
document.getElementById("addBtn").addEventListener("click", openAddListing);
document.getElementById("resetBtn").addEventListener("click", () => {
  const s = seed(); state.equipment = s.equipment; state.requests = s.requests; save();
  renderFarmer(); renderOwner();
});
