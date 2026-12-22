const STORAGE_KEY = "smart_davomat_keldim_ketdim_v11";
const TEACHER_PIN = "1234";

const STAFF_DB = [
  { id: "st-1", name: "XAMIDOVA MADINA ABDUNABI QIZI", role: "o‘qituvchi" },
  { id: "st-2", name: "YULDASHEVA MOHIRA MAXAMATOVNA", role: "o‘qituvchi" },
  { id: "st-3", name: "MAMADALIYEVA SEVARA XURRAMOVNA", role: "o‘qituvchi" },
  { id: "st-4", name: "SHARIPOVA MADINA ZOKIR QIZI", role: "o‘qituvchi" },
  { id: "st-5", name: "XOLIYAROVA YOQUTXON RO‘ZIMUROT QIZI", role: "o‘qituvchi" },
  { id: "st-6", name: "MUQIMOVA AZIZA RAJAB QIZI", role: "o‘qituvchi" },
  { id: "st-7", name: "SOLIYEVA MUKADDAMXON DJAXONALIYEVNA", role: "o‘qituvchi" },
  { id: "st-8", name: "ALIYEVA NAVRO‘ZBIBI ABDUJALILOVNA", role: "o‘qituvchi" },
  { id: "st-9", name: "ISTAMBOYEVA OZODAXON KOMILJON QIZI", role: "o‘qituvchi" },
  { id: "st-10", name: "BERDIQULOVA MUYASSAR MAMARAJABOVNA", role: "o‘qituvchi" },
  { id: "st-11", name: "IRNIYAZOVA MEHRINISO RUZIBOBOYEVNA", role: "o‘qituvchi" },
  { id: "st-12", name: "JUMAYEVA SHAXNOZA ABDULAJONOVNA", role: "o‘qituvchi" },
  { id: "st-13", name: "RASHIDOVA KOMILA XUSRAVZODA", role: "o‘qituvchi" },
  { id: "st-14", name: "BAZAROVA ADOLAT MUSTAFAQULOVNA", role: "o‘qituvchi" },
  { id: "st-15", name: "JO‘RAYEV G‘ANISHER ASHURMAHMAT O‘G‘LI", role: "o‘qituvchi" },
  { id: "st-16", name: "MALIKOVA NAZOKAT RAXMATULLOYEVNA", role: "o‘qituvchi" },
  { id: "st-17", name: "BOYMATOVA TABASSUM HASAN QIZI", role: "o‘qituvchi" },
  { id: "st-18", name: "NARZIYEVA DILOROM YODGOROVNA", role: "o‘qituvchi" },
  { id: "st-19", name: "OLLABERGANOVA FAZILAT HAKIMBOYEVNA", role: "o‘qituvchi" },
  { id: "st-20", name: "XODJAMBERDIYEVA NILUFAR ADXAMOVNA", role: "o‘qituvchi" },
  { id: "st-21", name: "TULAGANOVA SALOMAT BOYNAZAROVNA", role: "o‘qituvchi" },
  { id: "st-22", name: "HAYITOVA MUHABBAT YANGIMUROTOVNA", role: "o‘qituvchi" },
  { id: "st-23", name: "BOYMATOV SARDORBEK BAXODIR O‘G‘LI", role: "o‘qituvchi" },
  { id: "st-24", name: "NIYOZOVA SABRINA DAVLATMURODOVNA", role: "o‘qituvchi" },
  { id: "st-25", name: "JUMAYEVA ZAYNURA XAMROKULOVNA", role: "o‘qituvchi" },
  { id: "st-26", name: "SAFAROVA AZIZA BAXROMIDDINOVNA", role: "o‘qituvchi" },
  { id: "st-27", name: "KIYAMUTDINOVA MARGUBA NEMATOVNA", role: "o‘qituvchi" },
  { id: "st-28", name: "NOMOZOVA NIGINA ABDUNABIYEVNA", role: "o‘qituvchi" },
  { id: "st-29", name: "SATTAROVA YULDUZ GAPPAROVNA", role: "o‘qituvchi" },
  { id: "st-30", name: "RUSTAMOVA GULASAL RUSTAM QIZI", role: "o‘qituvchi" },
  { id: "st-31", name: "YULCHIYEVA NAIMA G‘AFURJONOVNA", role: "o‘qituvchi" },
  { id: "st-32", name: "RAXMONQULOV BAXTIYOR TUYCHIBOYEVICH", role: "o‘qituvchi" },
  { id: "st-33", name: "Badalov Botirjon Kimsanaliyevich", role: "Директор" },
  { id: "st-34", name: "QAYUMOV AZIZJON AZAMAT O‘G‘LI", role: "MMIBDO‘" },
  { id: "st-35", name: "ALLAQULOV XASAN ANVAR O‘G‘LI", role: "MMIBDO‘" },
  { id: "st-36", name: "SAFAROV BAXRAMEDIN XAMIDOVICH", role: "O‘TIBDO‘" },
  { id: "st-37", name: "ABDULLAYEV TOXIR ABDUXALIKOVICH", role: "psixolog" },
  { id: "st-38", name: "MAMARAJABOVA DAVLATBIBI ABDURASHID QIZI", role: "FAR" },
  { id: "st-39", name: "KUPAYSINOVA DILNOZA ABDURASUL QIZI", role: "FAR" },
  { id: "st-40", name: "SHAKIROVA SHAXLO XASANOVNA", role: "FAR" },
  { id: "st-41", name: "SAIDOVA MAYRAM ALI QIZI", role: "o‘t yoquvchi" },
  { id: "st-42", name: "RAXIMOV SAMADAXUN GAZNAXUNOVICH", role: "qorovull" },
  { id: "st-43", name: "XOLBOBOYEV AZIZBEK ALISHER O‘G‘LI", role: "qorovull" },
  { id: "st-44", name: "XALILOV MARALI GANIYEVICH", role: "qorovull" },
  { id: "st-45", name: "MUXAMMADIYEVA ZARIFA BAXTIYOR QIZI", role: "hovli suuruvchi" },
  { id: "st-46", name: "ASHUROVA MUNISAXON ALISHEROVNA", role: "hovli suuruvchi" }
];

function nowHHMM() {
  return new Date().toTimeString().slice(0, 5);
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function createDefaultRecords() {
  return STAFF_DB.map((s) => ({
    id: s.id,
    name: s.name,
    role: s.role,
    arrivedAt: "",
    leftAt: ""
  }));
}

function el(tag, props, kids) {
  const attrs = props || {};
  const children = kids || [];
  const node = document.createElement(tag);

  Object.keys(attrs).forEach((k) => {
    const v = attrs[k];
    if (k === "className") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.indexOf("on") === 0 && typeof v === "function") {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else if (v !== null && v !== undefined) {
      node.setAttribute(k, String(v));
    }
  });

  children.forEach((child) => {
    if (typeof child === "string") node.appendChild(document.createTextNode(child));
    else if (child) node.appendChild(child);
  });

  return node;
}

function injectCss() {
  const style = document.createElement("style");
  style.textContent = [
    "* { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }",
    "body { background: radial-gradient(circle at top, #0f2942 0%, #060b14 70%); color: #f8fafc; padding: 14px; min-height: 100vh; }",
    ".wrap { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }",
    ".hero { background: linear-gradient(135deg, #0f766e 0%, #0f172a 100%); border: 1px solid rgba(52,211,153,0.3); border-radius: 16px; padding: 16px; }",
    ".card { background: #0f172a; border: 1px solid rgba(148,163,184,0.18); border-radius: 16px; padding: 14px; }",
    ".row { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 8px; }",
    ".row-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }",
    ".title { color: #ffffff; font-size: 1.16rem; font-weight: 800; }",
    ".section-title { color: #22d3ee; font-size: 0.92rem; font-weight: 800; }",
    ".muted { color: #94a3b8; font-size: 0.76rem; margin-top: 2px; }",
    ".hero-sub { color: #ccfbf1; font-size: 0.8rem; margin-top: 4px; }",
    ".pill { font-size: 0.72rem; font-weight: 800; padding: 5px 10px; border-radius: 999px; background: rgba(15,23,42,0.55); color: #34d399; border: 1px solid rgba(52,211,153,0.35); }",
    "input, select { background: #16223b; color: #f8fafc; border: 1px solid rgba(148,163,184,0.22); border-radius: 10px; padding: 10px 12px; font-size: 0.86rem; outline: none; width: 100%; }",
    "input:focus, select:focus { border-color: #22d3ee; }",
    ".mode-switch { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #0b1324; padding: 5px; border-radius: 12px; border: 1px solid rgba(148,163,184,0.16); }",
    ".mode-btn { border: none; background: transparent; color: #94a3b8; border-radius: 9px; padding: 10px 8px; font-size: 0.82rem; font-weight: 800; cursor: pointer; }",
    ".mode-btn.active { background: #16223b; color: #22d3ee; border: 1px solid rgba(34,211,238,0.35); }",
    ".grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }",
    ".auth-box { display: grid; grid-template-columns: 1fr auto auto; gap: 8px; margin-top: 10px; }",
    ".btn { border: none; border-radius: 10px; padding: 10px 12px; font-size: 0.8rem; font-weight: 800; cursor: pointer; }",
    ".btn-cyan { background: linear-gradient(90deg, #22d3ee, #38bdf8); color: #041018; }",
    ".btn-dark { background: #16223b; color: #e2e8f0; border: 1px solid rgba(148,163,184,0.22); }",
    ".btn-bio { background: rgba(52, 211, 153, 0.16); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.35); }",
    ".bio-circle-wrap { display: flex; flex-direction: column; align-items: center; margin: 14px 0 8px; gap: 6px; }",
    ".bio-circle { width: 98px; height: 98px; border-radius: 50%; background: rgba(16, 185, 129, 0.18); border: 2px solid #34d399; color: #ffffff; font-weight: 800; font-size: 0.82rem; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; }",
    ".bio-circle.ketdim-mode { background: rgba(56, 189, 248, 0.18); border-color: #38bdf8; }",
    ".summary-box { margin-top: 10px; background: #16223b; border: 1px solid rgba(148,163,184,0.16); border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px; }",
    ".summary-line { display: flex; justify-content: space-between; align-items: center; font-size: 0.82rem; }",
    ".stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 10px; text-align: center; }",
    ".stat { background: #16223b; border: 1px solid rgba(148,163,184,0.14); border-radius: 10px; padding: 8px 4px; }",
    ".stat b { display: block; font-size: 1rem; }",
    ".stat span { font-size: 0.68rem; color: #94a3b8; }",
    ".db-scroll { max-height: 290px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; margin-top: 10px; padding-right: 2px; }",
    ".db-row { background: #16223b; border: 1px solid rgba(148,163,184,0.14); border-radius: 10px; padding: 9px 11px; display: flex; justify-content: space-between; align-items: center; gap: 8px; cursor: pointer; }",
    ".db-row.selected { border-color: #22d3ee; background: rgba(34,211,238,0.12); }",
    ".item-name { font-size: 0.84rem; font-weight: 700; }",
    ".tag { font-size: 0.72rem; font-weight: 800; padding: 4px 8px; border-radius: 999px; white-space: nowrap; }",
    ".msg { margin-top: 8px; font-size: 0.78rem; min-height: 18px; line-height: 1.35; }",
    ".link-box { margin-top: 8px; padding: 8px 10px; background: #16223b; border: 1px dashed rgba(34,211,238,0.35); border-radius: 8px; font-size: 0.72rem; color: #bae6fd; word-break: break-all; }",
    ".time-panel { margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(148,163,184,0.16); }",
    ".modal { position: fixed; inset: 0; background: rgba(2,6,23,0.82); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 999; }",
    ".modal.open { display: flex; }",
    ".modal-box { width: 100%; max-width: 340px; background: #0f172a; border: 1px solid rgba(52,211,153,0.4); border-radius: 16px; padding: 18px; text-align: center; }",
    ".pad { width: 80px; height: 80px; margin: 12px auto; border-radius: 50%; background: rgba(52,211,153,0.14); border: 2px solid #34d399; display: flex; align-items: center; justify-content: center; font-size: 1.9rem; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(style);
}

function parseLink() {
  const q = new URLSearchParams(window.location.search);
  const h = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const rawId = q.get("staff") || h.get("staff") || "";
  const matched = STAFF_DB.find((s) => s.id === rawId);
  const download = (q.get("download") || h.get("download") || "").toLowerCase();
  return {
    staffId: matched ? matched.id : STAFF_DB[0].id,
    hasPersonalLink: Boolean(matched),
    download
  };
}

function loadRecords() {
  const defaults = createDefaultRecords();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (!Array.isArray(parsed) || !parsed.length) return defaults;
    return defaults.map((def) => {
      const found = parsed.find((p) => p && p.id === def.id);
      return found ? Object.assign({}, def, found) : def;
    });
  } catch (e) {
    return defaults;
  }
}

function saveFile(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function tryBiometric() {
  if (window.PublicKeyCredential && navigator.credentials && navigator.credentials.create) {
    try {
      const challenge = new Uint8Array(16);
      crypto.getRandomValues(challenge);
      await navigator.credentials.create({
        publicKey: {
          challenge: challenge,
          rp: { name: "Smart Davomat" },
          user: {
            id: new Uint8Array([1, 2, 3, 4]),
            name: "staff@smartdavomat.uz",
            displayName: "Xodim / Ustoz"
          },
          pubKeyCredParams: [{ alg: -7, type: "public-key" }],
          authenticatorSelection: {
            authenticatorAttachment: "platform",
            userVerification: "required"
          },
          timeout: 5000
        }
      });
      return true;
    } catch (e) {
      return false;
    }
  }
  return false;
}

function initApp() {
  injectCss();
  const root = document.getElementById("app");
  if (!root) return;
  root.textContent = "";

  const init = parseLink();
  let currentId = init.staffId;
  let personalMode = init.hasPersonalLink;
  let activeRoleTab = personalMode ? "teacher" : "admin";
  let unlocked = false;
  let records = loadRecords();

  const directorStaff = STAFF_DB.find((s) => s.role === "Директор") || STAFF_DB[32];

  const lockPill = el("div", { className: "pill", text: "Qulflangan 🔒" });
  const heroSub = el("div", { className: "hero-sub" });

  const btnTeacherMode = el("button", {
    type: "button",
    className: "mode-btn",
    text: "O‘qituvchi"
  });
  const btnAdminMode = el("button", {
    type: "button",
    className: "mode-btn active",
    text: "Direktor (Admin)"
  });

  const adminDbCard = el("div", { className: "card" });
  const roleSelect = el(
    "select",
    {},
    ["ALL"].concat(Array.from(new Set(STAFF_DB.map((s) => s.role)))).map((r) =>
      el("option", { value: r, text: r === "ALL" ? "Barcha lavozimlar (46)" : r })
    )
  );
  const staffSelect = el("select");
  const openDbBox = el("div", { className: "db-scroll" });

  const linkBox = el("div", { className: "link-box" });
  const pinInput = el("input", {
    type: "password",
    inputmode: "numeric",
    maxlength: "6",
    placeholder: "4 xonali PIN-kod (1234)..."
  });
  const msgEl = el("div", {
    className: "msg",
    style: "color:#94a3b8;",
    text: "Barmoq izi yoki PIN (1234) bilan tasdiqlang."
  });
  const statsBox = el("div", { className: "stats" });

  const timePanel = el("div", { className: "time-panel", style: "display:none;" });
  const activeNameEl = el("div", {
    className: "muted",
    style: "color:#22d3ee;font-weight:800;font-size:0.88rem;"
  });
  const activeRoleEl = el("div", { className: "muted" });

  const circleBtn = el("div", { className: "bio-circle" });
  const circleLabel = el("span", { text: "KELDIM" });
  const circleHint = el("div", { className: "muted" });
  circleBtn.appendChild(el("span", { style: "font-size:1.45rem;", text: "👆" }));
  circleBtn.appendChild(circleLabel);

  const summaryArrivedVal = el("b", { style: "color:#34d399;", text: "—" });
  const summaryLeftVal = el("b", { style: "color:#38bdf8;", text: "—" });
  const summaryStateVal = el("b", { style: "color:#94a3b8;", text: "Hali qayd etilmagan" });

  const arrivedInput = el("input", {
    type: "text",
    placeholder: "Kelgan vaqt (08:15)"
  });
  const leftInput = el("input", {
    type: "text",
    placeholder: "Ketgan vaqt (17:00)"
  });

  const padText = el("div", {
    className: "muted",
    style: "color:#34d399;font-weight:700;",
    text: "Barmoq izini tasdiqlash uchun bosing"
  });
  const padIcon = el("div", { className: "pad", text: "👆" });
  const bioModal = el("div", { className: "modal" }, [
    el("div", { className: "modal-box" }, [
      el("div", { className: "title", style: "color:#34d399;", text: "Barmoq izi tasdiqlash" }),
      el("div", { className: "muted", text: "Davomat oynasini ochish" }),
      padIcon,
      padText,
      el("button", {
        type: "button",
        className: "btn btn-dark",
        style: "width:100%;margin-top:10px;",
        text: "Yopish",
        onClick: () => bioModal.classList.remove("open")
      })
    ])
  ]);

  function getStaff(id) {
    return STAFF_DB.find((s) => s.id === id) || STAFF_DB[0];
  }

  function getRecord(id) {
    let rec = records.find((r) => r.id === id);
    if (!rec) {
      const st = getStaff(id);
      rec = {
        id: st.id,
        name: st.name,
        role: st.role,
        arrivedAt: "",
        leftAt: ""
      };
      records.push(rec);
    }
    return rec;
  }

  function saveRecords() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (e) {}
  }

  function buildLink(id, mode) {
    const dlMode = mode || "csv";
    const base = window.location.href.split("#")[0].split("?")[0];
    return `${base}?staff=${encodeURIComponent(id)}&download=${encodeURIComponent(dlMode)}`;
  }

  function syncInputs() {
    const st = getStaff(currentId);
    const rec = getRecord(currentId);
    const hasArrived = Boolean(rec.arrivedAt && rec.arrivedAt.trim() !== "");
    const hasLeft = Boolean(rec.leftAt && rec.leftAt.trim() !== "");

    activeNameEl.textContent = st.name;
    activeRoleEl.textContent = `Lavozimi: ${st.role}`;
    arrivedInput.value = rec.arrivedAt || "";
    leftInput.value = rec.leftAt || "";

    summaryArrivedVal.textContent = hasArrived ? rec.arrivedAt : "—";
    summaryLeftVal.textContent = hasLeft ? rec.leftAt : "—";

    if (hasLeft) {
      summaryStateVal.textContent = "Ketdi";
      summaryStateVal.style.color = "#38bdf8";
    } else if (hasArrived) {
      summaryStateVal.textContent = "Keldi";
      summaryStateVal.style.color = "#34d399";
    } else {
      summaryStateVal.textContent = "Hali qayd etilmagan";
      summaryStateVal.style.color = "#94a3b8";
    }

    if (hasArrived && !hasLeft) {
      circleLabel.textContent = "KETDIM";
      circleBtn.className = "bio-circle ketdim-mode";
      circleHint.textContent = "Ketgan vaqtni qayd etish uchun bosing";
    } else {
      circleLabel.textContent = "KELDIM";
      circleBtn.className = "bio-circle";
      circleHint.textContent = "Kelgan vaqtni qayd etish uchun bosing";
    }

    linkBox.textContent = buildLink(st.id, "csv");
    adminDbCard.style.display = !personalMode && activeRoleTab === "admin" ? "block" : "none";
    heroSub.textContent = personalMode
      ? `Shaxsiy sahifa: ${st.name}`
      : `Direktor: ${directorStaff.name} • Baza: ${STAFF_DB.length} ta`;
  }

  function openTimePanel(statusText) {
    const st = getStaff(currentId);
    unlocked = true;
    timePanel.style.display = "block";
    lockPill.textContent = "Faol ✅";
    lockPill.style.color = "#34d399";
    msgEl.textContent = statusText || `${st.name} uchun davomat oynasi ochildi.`;
    msgEl.style.color = "#34d399";
    syncInputs();
  }

  function lockTimePanel(statusText, color) {
    unlocked = false;
    timePanel.style.display = "none";
    lockPill.textContent = "Qulflangan 🔒";
    lockPill.style.color = "#22d3ee";
    msgEl.textContent = statusText;
    msgEl.style.color = color || "#fbbf24";
  }

  function setRoleTab(mode) {
    activeRoleTab = mode;
    btnTeacherMode.className = activeRoleTab === "teacher" ? "mode-btn active" : "mode-btn";
    btnAdminMode.className = activeRoleTab === "admin" ? "mode-btn active" : "mode-btn";
    adminDbCard.style.display = !personalMode && activeRoleTab === "admin" ? "block" : "none";
    renderAll();
  }

  function renderStats() {
    const arrivedCount = records.filter((r) => r.arrivedAt && r.arrivedAt.trim() !== "").length;
    const leftCount = records.filter((r) => r.leftAt && r.leftAt.trim() !== "").length;

    statsBox.textContent = "";
    [
      ["Jami baza", STAFF_DB.length, "#22d3ee"],
      ["Kelgan vaqt", arrivedCount, "#34d399"],
      ["Ketgan vaqt", leftCount, "#38bdf8"]
    ].forEach((entry) => {
      statsBox.appendChild(
        el("div", { className: "stat" }, [
          el("b", { style: `color:${entry[2]};`, text: String(entry[1]) }),
          el("span", { text: entry[0] })
        ])
      );
    });
  }

  function renderOpenDatabase() {
    openDbBox.textContent = "";
    if (personalMode || activeRoleTab !== "admin") return;

    const r = roleSelect.value;
    const list = r === "ALL" ? STAFF_DB : STAFF_DB.filter((s) => s.role === r);

    list.forEach((st, idx) => {
      const rec = getRecord(st.id);
      const isSelected = st.id === currentId;
      const arr = rec.arrivedAt || "—";
      const lft = rec.leftAt || "—";

      openDbBox.appendChild(
        el(
          "div",
          {
            className: isSelected ? "db-row selected" : "db-row",
            onClick: () => {
              staffSelect.value = st.id;
              selectStaff(st.id, true);
            }
          },
          [
            el("div", {}, [
              el("div", { className: "item-name", text: `${idx + 1}. ${st.name}` }),
              el("div", {
                className: "muted",
                text: `${st.role} • Keldi: ${arr} • Ketdi: ${lft}`
              })
            ]),
            el("span", {
              className: "tag",
              style: rec.leftAt
                ? "color:#38bdf8;background:rgba(56,189,248,0.16);"
                : rec.arrivedAt
                ? "color:#34d399;background:rgba(52,211,153,0.16);"
                : "color:#94a3b8;background:rgba(148,163,184,0.14);",
              text: rec.leftAt ? `Ketdi ${lft}` : rec.arrivedAt ? `Keldi ${arr}` : "—"
            })
          ]
        )
      );
    });
  }

  function renderAll() {
    renderStats();
    renderOpenDatabase();
  }

  function downloadReport(fmt) {
    const st = getStaff(currentId);
    const listForExport = personalMode ? records.filter((r) => r.id === currentId) : records;
    if (fmt === "json") {
      saveFile(
        `smart-davomat-${st.id}-${todayISO()}.json`,
        JSON.stringify(
          {
            app: "Smart Davomat",
            date: todayISO(),
            director: directorStaff,
            staff: st,
            personalMode: personalMode,
            link: buildLink(st.id, "json"),
            records: listForExport
          },
          null,
          2
        ),
        "application/json;charset=utf-8;"
      );
      msgEl.textContent = "JSON hisobot yuklab olindi.";
      msgEl.style.color = "#34d399";
      return;
    }

    const lines = ["Sana,Ism-Sharif,Lavozim,Kelgan_Vaqt,Ketgan_Vaqt"].concat(
      listForExport.map(
        (r) =>
          `"${todayISO()}","${r.name}","${r.role}","${r.arrivedAt || ""}","${r.leftAt || ""}"`
      )
    );
    saveFile(
      `smart-davomat-${st.id}-${todayISO()}.csv`,
      "\uFEFF" + lines.join("\n"),
      "text/csv;charset=utf-8;"
    );
    msgEl.textContent = "CSV hisobot yuklab olindi.";
    msgEl.style.color = "#34d399";
  }

  function selectStaff(id, updateUrl) {
    currentId = id;
    if (updateUrl) {
      try {
        window.history.replaceState(null, "", buildLink(currentId, "csv"));
      } catch (e) {}
    }
    syncInputs();
    renderAll();
  }

  function fillStaffDropdown() {
    const r = roleSelect.value;
    const list = r === "ALL" ? STAFF_DB : STAFF_DB.filter((s) => s.role === r);
    const items = list.length ? list : STAFF_DB;

    staffSelect.textContent = "";
    items.forEach((s, idx) => {
      staffSelect.appendChild(
        el("option", { value: s.id, text: `${idx + 1}. ${s.name} (${s.role})` })
      );
    });

    if (!items.some((s) => s.id === currentId)) {
      selectStaff(items[0].id, false);
    } else {
      staffSelect.value = currentId;
      syncInputs();
    }
    renderOpenDatabase();
  }

  circleBtn.addEventListener("click", () => {
    if (!unlocked) {
      lockTimePanel("Avval barmoq izi yoki PIN (1234) bilan tasdiqlang!", "#fbbf24");
      return;
    }
    const st = getStaff(currentId);
    const rec = getRecord(currentId);
    const t = nowHHMM();

    if (!rec.arrivedAt) {
      rec.arrivedAt = t;
      saveRecords();
      syncInputs();
      renderAll();
      msgEl.textContent = `${st.name} — Kelgan vaqt qayd etildi: ${t}`;
      msgEl.style.color = "#34d399";
    } else if (!rec.leftAt) {
      rec.leftAt = t;
      saveRecords();
      syncInputs();
      renderAll();
      msgEl.textContent = `${st.name} — Ketgan vaqt qayd etildi: ${t}`;
      msgEl.style.color = "#38bdf8";
    } else {
      rec.leftAt = t;
      saveRecords();
      syncInputs();
      renderAll();
      msgEl.textContent = `${st.name} — Ketgan vaqt yangilandi: ${t}`;
      msgEl.style.color = "#38bdf8";
    }
  });

  padIcon.addEventListener("click", () => {
    const st = getStaff(currentId);
    padText.textContent = "Tekshirilmoqda...";
    setTimeout(() => {
      bioModal.classList.remove("open");
      padText.textContent = "Barmoq izini tasdiqlash uchun bosing";
      openTimePanel(`Barmoq izi tasdiqlandi (${st.name}).`);
    }, 400);
  });

  btnTeacherMode.addEventListener("click", () => setRoleTab("teacher"));
  btnAdminMode.addEventListener("click", () => setRoleTab("admin"));
  roleSelect.addEventListener("change", fillStaffDropdown);
  staffSelect.addEventListener("change", () => selectStaff(staffSelect.value, true));

  const triggerBio = async () => {
    const st = getStaff(currentId);
    const ok = await tryBiometric();
    if (ok) {
      openTimePanel(`Barmoq izi tasdiqlandi (${st.name}).`);
    } else {
      padText.textContent = `${st.name} uchun barmoq izini bosing`;
      bioModal.classList.add("open");
    }
  };

  adminDbCard.appendChild(
    el("div", {}, [
      el("div", { className: "row-top" }, [
        el("div", {}, [
          el("div", { className: "section-title", text: "Direktor bazasi (46 nafar)" }),
          el("div", { className: "muted", text: `Direktor: ${directorStaff.name}` })
        ]),
        el("button", {
          type: "button",
          className: "btn btn-dark",
          text: "Direktor (st-33)",
          onClick: () => {
            roleSelect.value = "ALL";
            fillStaffDropdown();
            staffSelect.value = directorStaff.id;
            selectStaff(directorStaff.id, true);
          }
        })
      ]),
      el("div", { className: "grid-2" }, [roleSelect, staffSelect]),
      openDbBox
    ])
  );

  timePanel.appendChild(
    el("div", {}, [
      el("div", { className: "row-top" }, [
        el("div", {}, [activeNameEl, activeRoleEl]),
        el("button", {
          type: "button",
          className: "btn btn-dark",
          text: "Tozalash",
          onClick: () => {
            if (!unlocked) return;
            const rec = getRecord(currentId);
            rec.arrivedAt = "";
            rec.leftAt = "";
            saveRecords();
            syncInputs();
            renderAll();
            msgEl.textContent = "Kelgan va ketgan vaqt tozalandi.";
            msgEl.style.color = "#94a3b8";
          }
        })
      ]),
      el("div", { className: "bio-circle-wrap" }, [
        circleBtn,
        circleHint
      ]),
      el("div", { className: "summary-box" }, [
        el("div", { className: "summary-line" }, [
          el("span", { className: "muted", style: "margin-top:0;", text: "Kelgan vaqt:" }),
          summaryArrivedVal
        ]),
        el("div", { className: "summary-line" }, [
          el("span", { className: "muted", style: "margin-top:0;", text: "Ketgan vaqt:" }),
          summaryLeftVal
        ]),
        el("div", { className: "summary-line" }, [
          el("span", { className: "muted", style: "margin-top:0;", text: "Holat:" }),
          summaryStateVal
        ])
      ]),
      el("div", { className: "grid-2" }, [
        el("div", {}, [
          el("div", { className: "muted", text: "Kelgan vaqt (qo‘lda)" }),
          arrivedInput
        ]),
        el("div", {}, [
          el("div", { className: "muted", text: "Ketgan vaqt (qo‘lda)" }),
          leftInput
        ])
      ]),
      el("button", {
        type: "button",
        className: "btn btn-cyan",
        style: "width:100%;margin-top:10px;",
        text: "Vaqtlarni saqlash",
        onClick: () => {
          if (!unlocked) {
            lockTimePanel("Avval barmoq izi yoki PIN (1234) bilan tasdiqlang!", "#fbbf24");
            return;
          }
          const rec = getRecord(currentId);
          rec.arrivedAt = arrivedInput.value.trim();
          rec.leftAt = leftInput.value.trim();
          saveRecords();
          syncInputs();
          renderAll();
          msgEl.textContent = `${rec.name}: Kelgan ${rec.arrivedAt || "—"}, Ketgan ${rec.leftAt || "—"} saqlandi.`;
          msgEl.style.color = "#34d399";
        }
      })
    ])
  );

  root.appendChild(
    el("div", { className: "wrap" }, [
      el("div", { className: "hero row-top" }, [
        el("div", {}, [
          el("div", { className: "title", text: "Smart Davomat" }),
          heroSub
        ]),
        lockPill
      ]),
      personalMode
        ? null
        : el("div", { className: "mode-switch" }, [btnTeacherMode, btnAdminMode]),
      adminDbCard,
      el("div", { className: "card" }, [
        linkBox,
        el("div", { className: "row" }, [
          el("button", {
            type: "button",
            className: "btn btn-dark",
            text: "Havolani nusxalash",
            onClick: () => {
              const url = buildLink(currentId, "csv");
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).catch(() => {});
              }
              msgEl.textContent = `Havola: ${url}`;
              msgEl.style.color = "#22d3ee";
            }
          }),
          el("button", {
            type: "button",
            className: "btn btn-cyan",
            text: "CSV yuklash",
            onClick: () => downloadReport("csv")
          }),
          el("button", {
            type: "button",
            className: "btn btn-dark",
            text: "JSON yuklash",
            onClick: () => downloadReport("json")
          })
        ]),
        el("div", { className: "auth-box" }, [
          pinInput,
          el("button", {
            type: "button",
            className: "btn btn-cyan",
            text: "PIN",
            onClick: () => {
              if (pinInput.value.trim() === TEACHER_PIN) {
                openTimePanel("PIN tasdiqlandi.");
                pinInput.value = "";
              } else {
                lockTimePanel(`PIN noto‘g‘ri (${TEACHER_PIN}).`, "#f87171");
              }
            }
          }),
          el("button", {
            type: "button",
            className: "btn btn-bio",
            text: "👆 Barmoq izi",
            onClick: triggerBio
          })
        ]),
        msgEl,
        statsBox,
        timePanel
      ]),
      bioModal
    ])
  );

  fillStaffDropdown();
  selectStaff(currentId, false);
  setRoleTab(activeRoleTab);

  if (init.download === "csv" || init.download === "json") {
    setTimeout(() => downloadReport(init.download), 250);
  }
}

initApp();
