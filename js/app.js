const PDF_BASE = "assets/pdfs/";

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function getFileUrl(subjectId, file) {
  return PDF_BASE + subjectId + "/" + file;
}

function getViewerUrl(fullUrl) {
  return "https://docs.google.com/viewer?url=" + encodeURIComponent(fullUrl) + "&embedded=true";
}

function isDirectOpenable(file) {
  return /\.(pdf|jpg|jpeg|png|webp|gif)$/i.test(file);
}

function getResourceFolder(type) {
  if (type === "questionBank") return "question-bank/";
  if (type === "mcqsBank") return "mcqs-bank/";
  if (type === "dateSheet") return "date-sheet/";
  return "";
}

function renderHome() {
  const subjectsGrid = document.getElementById("subjects-grid");
  if (!subjectsGrid) return;

  subjectsGrid.innerHTML = SUBJECTS.map(s => `
    <a class="subject-card" href="subject.html?id=${s.id}">
      <div class="subject-icon">${s.icon}</div>
      <div class="subject-info">
        <h3>${s.name}</h3>
        <p>${s.fullName}</p>
      </div>
    </a>
  `).join("");

  const resourcesGrid = document.getElementById("resources-grid");
  if (resourcesGrid) {
    const items = [
      { ...RESOURCES.questionBank, link: "resource.html?type=questionBank" },
      { ...RESOURCES.mcqsBank, link: "resource.html?type=mcqsBank" },
      { ...RESOURCES.dateSheet, link: "resource.html?type=dateSheet" }
    ];
    resourcesGrid.innerHTML = items.map(r => `
      <a class="resource-card" href="${r.link}">
        <div class="resource-icon">${r.icon}</div>
        <h3>${r.title}</h3>
        <p>${r.files.length} file(s)</p>
      </a>
    `).join("");
  }
}

function renderSubject() {
  const subjectId = getParam("id");
  const subject = SUBJECTS.find(s => s.id === subjectId);
  if (!subject) {
    document.getElementById("subject-content").innerHTML = "<p>Subject not found.</p>";
    return;
  }

  document.getElementById("subject-title").textContent = subject.name;
  document.getElementById("subject-fullname").textContent = subject.fullName;

  const weekData = WEEK_DATA[subjectId] || {};
  const weeks = Object.keys(weekData).sort((a, b) => a - b);

  document.getElementById("weeks-list").innerHTML = weeks.map(w => `
    <div class="week-card">
      <h3>${weeks.length === 1 ? "All Files" : "Week " + w}</h3>
      <ul>
        ${weekData[w].map(f => {
          const fullUrl = window.location.origin + "/" + getFileUrl(subjectId, f.file);
          const href = isDirectOpenable(f.file) ? getFileUrl(subjectId, f.file) : getViewerUrl(fullUrl);
          return `<li><a href="${href}" target="_blank">📄 ${f.title}</a></li>`;
        }).join("")}
      </ul>
    </div>
  `).join("");
}

function renderResource() {
  const type = getParam("type");
  const resource = RESOURCES[type];
  if (!resource) {
    document.getElementById("resource-content").innerHTML = "<p>Resource not found.</p>";
    return;
  }

  document.getElementById("resource-title").textContent = resource.title;
  document.getElementById("resource-icon").textContent = resource.icon;

  const folder = getResourceFolder(type);

  document.getElementById("resource-list").innerHTML = resource.files.map(f => {
    const fullPath = PDF_BASE + folder + f.file;
    const fullUrl = window.location.origin + "/" + fullPath;
    const href = isDirectOpenable(f.file) ? fullPath : getViewerUrl(fullUrl);
    return `
      <a class="file-card" href="${href}" target="_blank">
        <span>${isDirectOpenable(f.file) ? "📄" : "📊"}</span>
        <span>${f.title}</span>
      </a>
    `;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "subject") renderSubject();
  if (page === "resource") renderResource();
});