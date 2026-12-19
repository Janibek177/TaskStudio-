const dict = {
  ru: {
    active: "активных",
    search: "Поиск задач...",
    all: "Все",
    inWork: "В работе",
    done: "Готово",
    work: "Работа",
    study: "Учёба",
    code: "Код",
    personal: "Личное",
    high: "Высокий",
    medium: "Средний",
    low: "Низкий",
    newTask: "Новая задача",
    editTask: "Редактировать",
    titlePh: "Название задачи",
    cancel: "Отмена",
    save: "Сохранить",
    settings: "Настройки",
    theme: "Тема",
    dark: "Тёмная",
    light: "Светлая",
    lang: "Язык",
    empty: "Задач пока нет"
  },
  en: {
    active: "active",
    search: "Search tasks...",
    all: "All",
    inWork: "Active",
    done: "Done",
    work: "Work",
    study: "Study",
    code: "Code",
    personal: "Personal",
    high: "High",
    medium: "Medium",
    low: "Low",
    newTask: "New task",
    editTask: "Edit task",
    titlePh: "Task title",
    cancel: "Cancel",
    save: "Save",
    settings: "Settings",
    theme: "Theme",
    dark: "Dark",
    light: "Light",
    lang: "Language",
    empty: "No tasks yet"
  },
  uz: {
    active: "faol",
    search: "Vazifalarni qidirish...",
    all: "Barchasi",
    inWork: "Jarayonda",
    done: "Bajarildi",
    work: "Ish",
    study: "O'qish",
    code: "Kod",
    personal: "Shaxsiy",
    high: "Yuqori",
    medium: "O'rta",
    low: "Past",
    newTask: "Yangi vazifa",
    editTask: "Tahrirlash",
    titlePh: "Vazifa nomi",
    cancel: "Bekor qilish",
    save: "Saqlash",
    settings: "Sozlamalar",
    theme: "Mavzu",
    dark: "Tungi",
    light: "Kunduzgi",
    lang: "Til",
    empty: "Vazifalar hali yo'q"
  }
};

const splash = document.getElementById("splash");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const doneCount = document.getElementById("doneCount");
const searchInput = document.getElementById("searchInput");
const taskOverlay = document.getElementById("taskOverlay");
const settingsOverlay = document.getElementById("settingsOverlay");
const taskForm = document.getElementById("taskForm");
const modalTitle = document.getElementById("modalTitle");
const editId = document.getElementById("editId");
const titleInput = document.getElementById("titleInput");
const catInput = document.getElementById("catInput");
const prioInput = document.getElementById("prioInput");
const dateInput = document.getElementById("dateInput");

let tasks = JSON.parse(localStorage.getItem("ts_tasks")) || [
  { id: 1, title: "UI TaskStudio", cat: "code", prio: "high", date: "2026-12-20", done: false },
  { id: 2, title: "Algebra", cat: "study", prio: "medium", date: "2026-12-21", done: false },
  { id: 3, title: "Plan", cat: "personal", prio: "low", date: "", done: true }
];

let statusFilter = "all";
let catFilter = "all";
let lang = localStorage.getItem("ts_lang") || "ru";
let theme = localStorage.getItem("ts_theme") || "dark";

setTimeout(() => splash.classList.add("hide"), 1250);

function applyTheme() {
  document.body.classList.toggle("light", theme === "light");
  document.querySelectorAll("[data-theme]").forEach(b => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}

function applyLang() {
  const t = dict[lang];
  searchInput.placeholder = t.search;
  document.getElementById("tabAll").textContent = t.all;
  document.getElementById("tabActive").textContent = t.inWork;
  document.getElementById("tabDone").textContent = t.done;
  document.getElementById("catAll").textContent = t.all;
  document.getElementById("catWork").textContent = t.work;
  document.getElementById("catStudy").textContent = t.study;
  document.getElementById("catCode").textContent = t.code;
  document.getElementById("catPersonal").textContent = t.personal;
  document.getElementById("optWork").textContent = t.work;
  document.getElementById("optStudy").textContent = t.study;
  document.getElementById("optCode").textContent = t.code;
  document.getElementById("optPersonal").textContent = t.personal;
  document.getElementById("optHigh").textContent = t.high;
  document.getElementById("optMedium").textContent = t.medium;
  document.getElementById("optLow").textContent = t.low;
  titleInput.placeholder = t.titlePh;
  document.getElementById("closeModal").textContent = t.cancel;
  document.getElementById("saveBtn").textContent = t.save;
  document.getElementById("setTitle").textContent = t.settings;
  document.getElementById("themeLabel").textContent = t.theme;
  document.getElementById("themeDark").textContent = t.dark;
  document.getElementById("themeLight").textContent = t.light;
  document.getElementById("langLabel").textContent = t.lang;
  document.getElementById("closeSettings").textContent = t.done;
  document.querySelectorAll("[data-lang]").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  render();
}

function save() {
  localStorage.setItem("ts_tasks", JSON.stringify(tasks));
}

function render() {
  const t = dict[lang];
  const q = searchInput.value.toLowerCase();
  const filtered = tasks.filter(item => {
    const matchStatus = statusFilter === "all" || (statusFilter === "done" ? item.done : !item.done);
    const matchCat = catFilter === "all" || item.cat === catFilter;
    const matchSearch = item.title.toLowerCase().includes(q);
    return matchStatus && matchCat && matchSearch;
  });

  const active = tasks.filter(item => !item.done).length;
  const percent = tasks.length ? Math.round(((tasks.length - active) / tasks.length) * 100) : 0;
  counter.textContent = `${active} ${t.active}`;
  doneCount.textContent = `${percent}%`;

  if (!filtered.length) {
    taskList.innerHTML = `<div class="empty">${t.empty}</div>`;
    return;
  }

  taskList.innerHTML = filtered.map(item => `
    <div class="card ${item.done ? "done" : ""}">
      <button class="check" onclick="toggleTask(${item.id})">${item.done ? "✓" : ""}</button>
      <div class="info">
        <div class="title">${item.title}</div>
        <div class="meta">
          <span class="tag">${t[item.cat] || item.cat}</span>
          <span class="tag ${item.prio}">${t[item.prio]}</span>
          ${item.date ? `<span class="date">${item.date}</span>` : ""}
        </div>
      </div>
      <div class="btns">
        <button class="icon-btn" onclick="openEdit(${item.id})">✎</button>
        <button class="icon-btn del" onclick="removeTask(${item.id})">✕</button>
      </div>
    </div>
  `).join("");
}

function toggleTask(id) {
  const task = tasks.find(x => x.id === id);
  if (task) task.done = !task.done;
  save();
  render();
}

function removeTask(id) {
  tasks = tasks.filter(x => x.id !== id);
  save();
  render();
}

function openModal(isEdit = false) {
  const t = dict[lang];
  modalTitle.textContent = isEdit ? t.editTask : t.newTask;
  taskOverlay.classList.add("open");
}

function closeModal() {
  taskOverlay.classList.remove("open");
  taskForm.reset();
  editId.value = "";
}

function openEdit(id) {
  const item = tasks.find(x => x.id === id);
  if (!item) return;
  editId.value = item.id;
  titleInput.value = item.title;
  catInput.value = item.cat;
  prioInput.value = item.prio;
  dateInput.value = item.date;
  openModal(true);
}

document.getElementById("openModal").onclick = () => openModal(false);
document.getElementById("closeModal").onclick = closeModal;
taskOverlay.onclick = e => { if (e.target === taskOverlay) closeModal(); };

document.getElementById("openSettings").onclick = () => settingsOverlay.classList.add("open");
document.getElementById("closeSettings").onclick = () => settingsOverlay.classList.remove("open");
settingsOverlay.onclick = e => { if (e.target === settingsOverlay) settingsOverlay.classList.remove("open"); };

document.querySelectorAll("[data-theme]").forEach(btn => {
  btn.onclick = () => {
    theme = btn.dataset.theme;
    localStorage.setItem("ts_theme", theme);
    applyTheme();
  };
});

document.querySelectorAll("[data-lang]").forEach(btn => {
  btn.onclick = () => {
    lang = btn.dataset.lang;
    localStorage.setItem("ts_lang", lang);
    applyLang();
  };
});

taskForm.onsubmit = e => {
  e.preventDefault();
  const id = editId.value;
  const data = {
    title: titleInput.value.trim(),
    cat: catInput.value,
    prio: prioInput.value,
    date: dateInput.value
  };
  if (id) {
    const item = tasks.find(x => x.id == id);
    if (item) Object.assign(item, data);
  } else {
    tasks.unshift({ id: Date.now(), ...data, done: false });
  }
  save();
  render();
  closeModal();
};

searchInput.oninput = render;

document.querySelectorAll("#statusTabs .tab").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#statusTabs .tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    statusFilter = btn.dataset.status;
    render();
  };
});

document.querySelectorAll("#catTabs .chip").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("#catTabs .chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    catFilter = btn.dataset.cat;
    render();
  };
});

applyTheme();
applyLang();