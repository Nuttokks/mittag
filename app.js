const restaurants = [
  {
    id: "waldschenke",
    name: "Waldschenke",
    cuisine: "Griechisch",
    phone: "07361 / 74203",
    restDay: "Montag",
    info: "",
    lunchPDF: "assets/pdfs/Waldschenke Mittag.pdf",
    menuPDF: "assets/pdfs/Waldschenke Speisekarte.pdf",
    website: ""
  },
  {
    id: "labussola",
    name: "La Bussola",
    cuisine: "Italiener",
    phone: "07361 / 62205",
    restDay: "Dienstag",
    info: "Kein Mittagstisch vorhanden",
    lunchPDF: "",
    menuPDF: "assets/pdfs/La Bussola Speisekarte .pdf",
    website: ""
  },
  {
    id: "lotus",
    name: "Lotus Ekelasiate",
    cuisine: "Asiate",
    phone: "07361 / 9757667",
    restDay: "Mittwoch",
    info: "",
    lunchPDF: "assets/pdfs/Lotus Mittagskarte.pdf",
    menuPDF: "",
    website: ""
  },
  {
    id: "dafernando",
    name: "Da Fernando am E-Center",
    cuisine: "Pizza/Pasta",
    phone: "0176 / 41357303",
    restDay: "Sonntag",
    info: "Wird nachgereicht",
    lunchPDF: "",
    menuPDF: "",
    website: ""
  },
  {
    id: "anh",
    name: "ANH Asia Imbiss am E-Center",
    cuisine: "Asiate",
    phone: "07361 / 9751779",
    restDay: "Sonntag",
    info: "Wird nachgereicht",
    lunchPDF: "",
    menuPDF: "",
    website: ""
  },
  {
    id: "niyo",
    name: "Niyo Kebab",
    cuisine: "Döner/Pizza",
    phone: "07361 / 5568266",
    restDay: "",
    info: "Infos werden nachgereicht",
    lunchPDF: "",
    menuPDF: "",
    website: ""
  },
  {
    id: "gourmetexpress",
    name: "Gourmet Express (Lieferung)",
    cuisine: "Lieferung",
    phone: "07361 / 975412",
    restDay: "",
    info: "Bis 9:30 Uhr bestellen",
    lunchPDF: "",
    menuPDF: "",
    website: "https://www.g-e-s.org/speisekarten-angebote/speisekarten/"
  }
];

const weekdayDE = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
const todayName = () => weekdayDE[new Date().getDay()];

function isOpenToday(r){
  if(!r.restDay) return true;
  return r.restDay !== todayName();
}

function escapeHTML(s){
  return (s||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}

const elGrid = document.getElementById("grid");
const elSearch = document.getElementById("search");
const elOpenToday = document.getElementById("openToday");

function render(){
  const q = (elSearch.value || "").trim().toLowerCase();
  const onlyOpen = elOpenToday.checked;

  const filtered = restaurants.filter(r => {
    const matches = !q
      || r.name.toLowerCase().includes(q)
      || (r.info||"").toLowerCase().includes(q)
      || (r.cuisine||"").toLowerCase().includes(q);
    const open = !onlyOpen || isOpenToday(r);
    return matches && open;
  });

  elGrid.innerHTML = filtered.map(r => tileHTML(r)).join("");
  document.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
}

function tileHTML(r){
  const open = isOpenToday(r);
  const pill = open
    ? `<span class="pill pill--open">Heute geöffnet</span>`
    : `<span class="pill pill--closed">Heute geschlossen</span>`;

  const infoLine = r.info ? `<div class="tile__info">${escapeHTML(r.info)}</div>` : `<div class="tile__info"> </div>`;
  const rest = r.restDay ? `Ruhetag: ${r.restDay}` : "Ruhetag: —";

  let badges = "";
  if (r.id === "gourmetexpress" && r.website) {
    badges = `
      <div class="badges">
        <a class="badge badge--link" href="${r.website}" target="_blank" rel="noopener">Speisekarte</a>
      </div>
    `;
  } else {
    badges = `
      <div class="badges">
        <span class="badge">${r.lunchPDF ? "Mittagstisch" : "Mittagstisch: wird nachgereicht"}</span>
        <span class="badge">${r.menuPDF ? "Speisekarte" : "Speisekarte: wird nachgereicht"}</span>
      </div>
    `;
  }

  return `
    <article class="tile" data-open="${r.id}">
      <div class="tile__top">
        <div>
          <div class="tile__name">${r.name}</div>
          <div class="tile__cuisine">${escapeHTML(r.cuisine || "")}</div>
          ${infoLine}
        </div>
        ${pill}
      </div>

      <div class="tile__meta">
        <div>☎ ${escapeHTML(r.phone)}</div>
        <div>${escapeHTML(rest)}</div>
      </div>

      ${badges}
    </article>
  `;
}

// Modal
const modal = document.getElementById("modal");
const mTitle = document.getElementById("mTitle");
const mMeta = document.getElementById("mMeta");
const mPills = document.getElementById("mPills");
const mContact = document.getElementById("mContact");
const mLunch = document.getElementById("mLunch");
const mMenu = document.getElementById("mMenu");

function openModal(id){
  const r = restaurants.find(x => x.id === id);
  if(!r) return;

  const open = isOpenToday(r);
  mTitle.textContent = r.name;
  mMeta.textContent = open ? "Heute geöffnet" : `Heute geschlossen (Ruhetag: ${r.restDay || "—"})`;

  mPills.innerHTML = [
    `<span class="pill ${open ? "pill--open":"pill--closed"}">${open ? "Heute geöffnet" : "Heute geschlossen"}</span>`,
    r.cuisine ? `<span class="pill pill--neutral">${escapeHTML(r.cuisine)}</span>` : "",
    `<span class="pill pill--neutral">Ruhetag: ${r.restDay || "—"}</span>`,
    r.info ? `<span class="pill pill--neutral">${escapeHTML(r.info)}</span>` : ""
  ].filter(Boolean).join("");

  const tel = r.phone.replaceAll(" ","").replaceAll("/","");
  const telLink = `tel:${tel}`;

  mContact.innerHTML = `
    <div><b>Telefon:</b> <a href="${telLink}">${escapeHTML(r.phone)}</a></div>
    ${r.website ? `<div style="margin-top:8px"><b>Website:</b> <a href="${r.website}" target="_blank" rel="noopener">öffnen</a></div>` : ""}
    <div style="margin-top:10px; color: rgba(255,255,255,.62); font-size: 13px">
      Tipp: In Safari kannst du die Seite über „Teilen → Zum Dock hinzufügen“ wie eine App nutzen.
    </div>
  `;

  if (r.id === "gourmetexpress" && r.website) {
    mLunch.innerHTML = `<a href="${r.website}" target="_blank" rel="noopener">Speisekarte</a>`;
    mMenu.innerHTML = `<span>—</span>`;
  } else {
    mLunch.innerHTML = r.lunchPDF
      ? `<a href="${r.lunchPDF}" target="_blank" rel="noopener">PDF öffnen</a>`
      : `<span>Wird nachgereicht.</span>`;

    mMenu.innerHTML = r.menuPDF
      ? `<a href="${r.menuPDF}" target="_blank" rel="noopener">PDF öffnen</a>`
      : `<span>Wird nachgereicht.</span>`;
  }

  modal.showModal();
}

elSearch.addEventListener("input", render);
elOpenToday.addEventListener("change", render);
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
