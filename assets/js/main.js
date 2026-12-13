window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-21YMXS8HMY');

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const icons = {
linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"/></svg>',
download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>'
};

function buttons(includeResume) {
const L = DATA.links;
let html = "";
if (includeResume && DATA.resume)
    html += `<a class="btn primary" href="${esc(DATA.resume)}" download>${icons.download}Download Resume</a>`;
if (L.linkedin) html += `<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}LinkedIn</a>`;
if (L.email)    html += `<a class="btn" href="mailto:${esc(L.email)}">${icons.mail}Email</a>`;
if (L.github)   html += `<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">${icons.github}GitHub</a>`;
return html;
}

function timeline(list) {
return list.map(x => `
    <div class="item">
    <div class="item-head">
        <h3>${esc(x.role || x.title)} <span class="org">· ${esc(x.org)}</span></h3>
        <span class="meta">${esc(x.period)}${x.location ? " · " + esc(x.location) : ""}</span>
    </div>
    ${x.points ? `<ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    ${x.note ? `<p class="note">${esc(x.note)}</p>` : ""}
    </div>`).join("");
}

// Hero
function trimImage(im) {
try {
    const c = document.createElement("canvas");
    c.width = im.naturalWidth; c.height = im.naturalHeight;
    const ctx = c.getContext("2d");
    ctx.drawImage(im, 0, 0);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    const bg = [d[0], d[1], d[2], d[3]];
    const isBg = i => d[i + 3] < 16 ||
    (bg[3] > 240 && Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]) < 30);
    let top = c.height, left = c.width, right = -1, bottom = -1;
    for (let y = 0; y < c.height; y++)
    for (let x = 0; x < c.width; x++)
        if (!isBg((y * c.width + x) * 4)) {
        if (x < left) left = x; if (x > right) right = x;
        if (y < top) top = y; if (y > bottom) bottom = y;
        }
    if (right < 0) return im;
    const w = right - left + 1, h = bottom - top + 1, s = Math.max(w, h);
    const out = document.createElement("canvas");
    out.width = s; out.height = s;
    out.getContext("2d").drawImage(c, -left + (s - w) / 2, -top + (s - h) / 2);
    const res = new Image();
    res.alt = im.alt;
    res.src = out.toDataURL("image/png");
    return res;
} catch (e) {
    return im;   // e.g. page opened by double-click from disk: show the photo as-is
}
}

$("name").textContent = DATA.name;
$("role").textContent = DATA.role;
$("tagline").textContent = DATA.tagline;
const initials = DATA.name.split(" ").map(w => w[0]).join("").slice(0, 2);
const img = new Image();
img.alt = DATA.name;
img.onload = () => { $("photo").innerHTML = ""; $("photo").appendChild(trimImage(img)); };
$("photo").textContent = initials;          // shown until/unless the photo loads
img.src = DATA.photo;
$("hero-actions").innerHTML = buttons(true);
$("contact-actions").innerHTML = buttons(true);

// Impact
$("impact").innerHTML = DATA.impact.map(i => `<div><strong>${esc(i.value)}</strong><span>${esc(i.label)}</span></div>`).join("");

// About
$("about-cards").innerHTML = DATA.about.map(a => `<div class="card"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p></div>`).join("");

// Skills
$("skills-list").innerHTML = DATA.skills.map(s => `
<div class="skill-row"><div class="label">${esc(s.label)}</div>
<div class="chips">${s.items.map(i => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("");

// Timelines
$("exp-list").innerHTML = timeline(DATA.experience);
$("edu-list").innerHTML = timeline(DATA.education);
$("train-list").innerHTML = timeline(DATA.training);

// Projects (hidden when empty)
if (DATA.projects.length) {
$("projects").hidden = false;
$("nav-projects").hidden = false;
$("project-list").innerHTML = DATA.projects.map(p => `
    <div class="project">
    ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}">` : ""}
    <div class="body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <div class="chips">${(p.tools || []).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <div class="links">
        ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">View demo →</a>` : ""}
        ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">View code →</a>` : ""}
        </div>
    </div>
    </div>`).join("");
}

// Footer
$("copyright").textContent = `© ${new Date().getFullYear()} ${DATA.name}`;
$("credit").textContent = DATA.photoCredit || "";