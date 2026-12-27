/**
 * EduPortal — Student Management Portal (DecodeLabs Project 1)
 * Pure Vanilla JavaScript: CRUD, Search/Filter, Validation, localStorage
 */

const STORAGE_KEY = "decodelabs_eduportal_students_v1";

const DEPARTMENTS = ["CSE", "IT", "AI&DS", "ECE", "MECH", "CIVIL"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const SAMPLE_STUDENTS = [
  {
    id: "stu-1",
    name: "Aarav Sharma",
    regNo: "2023CSE001",
    email: "aarav.sharma@college.edu",
    phone: "9876543210",
    department: "CSE",
    year: "4th Year",
    gender: "Male",
    createdAt: 1735200000000,
  },
  {
    id: "stu-2",
    name: "Meera Nair",
    regNo: "2024AIDS014",
    email: "meera.nair@college.edu",
    phone: "9845012345",
    department: "AI&DS",
    year: "3rd Year",
    gender: "Female",
    createdAt: 1735190000000,
  },
  {
    id: "stu-3",
    name: "Rohan Verma",
    regNo: "2025ECE008",
    email: "rohan.verma@college.edu",
    phone: "9790123456",
    department: "ECE",
    year: "2nd Year",
    gender: "Male",
    createdAt: 1735180000000,
  },
  {
    id: "stu-4",
    name: "Priya Kulkarni",
    regNo: "2026IT022",
    email: "priya.k@college.edu",
    phone: "9820198765",
    department: "IT",
    year: "1st Year",
    gender: "Female",
    createdAt: 1735170000000,
  },
  {
    id: "stu-5",
    name: "Karthik Subramanian",
    regNo: "2023MECH011",
    email: "karthik.s@college.edu",
    phone: "9443156789",
    department: "MECH",
    year: "4th Year",
    gender: "Male",
    createdAt: 1735160000000,
  },
  {
    id: "stu-6",
    name: "Ananya Iyer",
    regNo: "2026CSE019",
    email: "ananya.iyer@college.edu",
    phone: "9884076543",
    department: "CSE",
    year: "1st Year",
    gender: "Female",
    createdAt: 1735150000000,
  },
];

// ==========================================================================
// State & localStorage Persistence
// ==========================================================================
function loadStudents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(SAMPLE_STUDENTS);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : structuredClone(SAMPLE_STUDENTS);
  } catch {
    return structuredClone(SAMPLE_STUDENTS);
  }
}

let students = loadStudents();

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    showToast("Could not save to localStorage.", true);
  }
}

// ==========================================================================
// DOM References
// ==========================================================================
const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const menuToggle = document.getElementById("menuToggle");
const sidebarClose = document.getElementById("sidebarClose");
const navItems = document.querySelectorAll(".nav-item");
const viewSections = document.querySelectorAll(".view-section");

const globalSearchInput = document.getElementById("globalSearchInput");
const quickAddBtn = document.getElementById("quickAddBtn");
const heroRegisterBtn = document.getElementById("heroRegisterBtn");
const viewAllStudentsBtn = document.getElementById("viewAllStudentsBtn");
const directoryAddBtn = document.getElementById("directoryAddBtn");
const resetDemoBtn = document.getElementById("resetDemoBtn");

// Dashboard Elements
const statTotalStudents = document.getElementById("statTotalStudents");
const statTotalDepts = document.getElementById("statTotalDepts");
const statFinalYear = document.getElementById("statFinalYear");
const statFirstYear = document.getElementById("statFirstYear");
const deptStatsList = document.getElementById("deptStatsList");
const yearStatsList = document.getElementById("yearStatsList");
const recentTableWrap = document.getElementById("recentTableWrap");
const recentStudentsBody = document.getElementById("recentStudentsBody");
const recentEmptyMsg = document.getElementById("recentEmptyMsg");

// Directory Elements
const dirSearchInput = document.getElementById("dirSearchInput");
const filterDept = document.getElementById("filterDept");
const filterYear = document.getElementById("filterYear");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const emptyResetBtn = document.getElementById("emptyResetBtn");
const directoryCount = document.getElementById("directoryCount");
const studentCardsGrid = document.getElementById("studentCardsGrid");
const studentTableCard = document.getElementById("studentTableCard");
const studentTableBody = document.getElementById("studentTableBody");
const directoryEmptyState = document.getElementById("directoryEmptyState");

// Registration Form Elements
const registerForm = document.getElementById("registerForm");
const regName = document.getElementById("regName");
const regNumber = document.getElementById("regNumber");
const regEmail = document.getElementById("regEmail");
const regPhone = document.getElementById("regPhone");
const regDept = document.getElementById("regDept");
const regYear = document.getElementById("regYear");
const regGender = document.getElementById("regGender");
const regResetBtn = document.getElementById("regResetBtn");

// Edit Modal Elements
const editModal = document.getElementById("editModal");
const editForm = document.getElementById("editForm");
const closeEditModal = document.getElementById("closeEditModal");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const editId = document.getElementById("editId");
const editName = document.getElementById("editName");
const editNumber = document.getElementById("editNumber");
const editEmail = document.getElementById("editEmail");
const editPhone = document.getElementById("editPhone");
const editDept = document.getElementById("editDept");
const editYear = document.getElementById("editYear");
const editGender = document.getElementById("editGender");

const toast = document.getElementById("toast");
let toastTimer = null;

// ==========================================================================
// Helpers
// ==========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
}

// ==========================================================================
// Navigation & Responsive Sidebar
// ==========================================================================
function openSidebar() {
  sidebar.classList.add("is-open");
  sidebarBackdrop.classList.remove("hidden");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sidebar.classList.remove("is-open");
  sidebarBackdrop.classList.add("hidden");
  menuToggle.setAttribute("aria-expanded", "false");
}

function switchView(viewName) {
  navItems.forEach((btn) => {
    const isTarget = btn.dataset.view === viewName;
    btn.classList.toggle("is-active", isTarget);
    if (isTarget) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  viewSections.forEach((section) => {
    section.classList.toggle("hidden", section.id !== `view-${viewName}`);
  });

  if (viewName === "dashboard") {
    renderDashboard();
  }

  closeSidebar();
}

menuToggle.addEventListener("click", openSidebar);
sidebarClose.addEventListener("click", closeSidebar);
sidebarBackdrop.addEventListener("click", closeSidebar);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sidebar.classList.contains("is-open")) {
    closeSidebar();
    menuToggle.focus();
  }
});

navItems.forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

quickAddBtn.addEventListener("click", () => switchView("register"));
heroRegisterBtn.addEventListener("click", () => switchView("register"));
directoryAddBtn.addEventListener("click", () => switchView("register"));
viewAllStudentsBtn.addEventListener("click", () => switchView("students"));

// ==========================================================================
// Dashboard Rendering
// ==========================================================================
function renderStatBars(container, labels, getCount, total, filterType) {
  container.innerHTML = labels
    .map((label) => {
      const count = getCount(label);
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return `
        <button type="button" class="stat-row" data-filter-type="${escapeHtml(filterType)}" data-filter-value="${escapeHtml(label)}">
          <div class="stat-row-top">
            <span>${escapeHtml(label)}</span>
            <span>${count} (${pct}%)</span>
          </div>
          <div class="stat-track" aria-hidden="true">
            <div class="stat-fill" style="width: ${pct}%"></div>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderDashboard() {
  const total = students.length;
  const activeDepts = new Set(students.map((s) => s.department).filter(Boolean)).size;
  const finalYr = students.filter((s) => s.year === "4th Year").length;
  const firstYr = students.filter((s) => s.year === "1st Year").length;

  statTotalStudents.textContent = String(total);
  statTotalDepts.textContent = String(activeDepts);
  statFinalYear.textContent = String(finalYr);
  statFirstYear.textContent = String(firstYr);

  const allDepts = [...new Set([...DEPARTMENTS, ...students.map((s) => s.department).filter(Boolean)])];

  renderStatBars(
    deptStatsList,
    allDepts,
    (dept) => students.filter((s) => s.department === dept).length,
    total,
    "dept"
  );

  renderStatBars(
    yearStatsList,
    YEARS,
    (yr) => students.filter((s) => s.year === yr).length,
    total,
    "year"
  );

  const recent = [...students]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 5);

  recentTableWrap.classList.toggle("hidden", recent.length === 0);
  recentEmptyMsg.classList.toggle("hidden", recent.length > 0);
  recentStudentsBody.innerHTML = recent
    .map(
      (s) => `
      <tr>
        <td>
          <strong>${escapeHtml(s.name)}</strong><br />
          <span class="reg-text">${escapeHtml(s.email)}</span>
        </td>
        <td>${escapeHtml(s.regNo)}</td>
        <td><span class="badge">${escapeHtml(s.department)}</span></td>
        <td>${escapeHtml(s.year)}</td>
        <td>${escapeHtml(s.gender)}</td>
      </tr>
    `
    )
    .join("");
}

// ==========================================================================
// Student Directory Rendering (Search & Filter)
// ==========================================================================
function getFilteredStudents() {
  const query = dirSearchInput.value.trim().toLowerCase();
  const dept = filterDept.value;
  const year = filterYear.value;

  return students.filter((s) => {
    const matchesQuery =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.regNo.toLowerCase().includes(query);
    const matchesDept = dept === "all" || s.department === dept;
    const matchesYear = year === "all" || s.year === year;
    return matchesQuery && matchesDept && matchesYear;
  });
}

function renderDirectory() {
  const filtered = getFilteredStudents();
  const noun = filtered.length === 1 ? "student" : "students";
  directoryCount.textContent = `Showing ${filtered.length} ${noun}`;

  const isEmpty = filtered.length === 0;
  directoryEmptyState.classList.toggle("hidden", !isEmpty);
  studentTableCard.classList.toggle("hidden", isEmpty);

  // Mobile/Narrow Cards
  studentCardsGrid.innerHTML = filtered
    .map(
      (s) => `
      <article class="student-card">
        <div class="card-top">
          <div>
            <h3>${escapeHtml(s.name)}</h3>
            <p class="reg-text">Reg. No: ${escapeHtml(s.regNo)}</p>
          </div>
          <span class="badge">${escapeHtml(s.department)}</span>
        </div>
        <div class="card-details">
          <p>${escapeHtml(s.year)} &middot; ${escapeHtml(s.gender)}</p>
          <p>${escapeHtml(s.email)}</p>
          <p>${escapeHtml(s.phone)}</p>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" data-action="edit" data-id="${escapeHtml(s.id)}">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(s.id)}">Delete</button>
        </div>
      </article>
    `
    )
    .join("");

  // Tablet/Desktop Table
  studentTableBody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td><strong>${escapeHtml(s.regNo)}</strong></td>
        <td>${escapeHtml(s.name)}</td>
        <td>
          <div>${escapeHtml(s.email)}</div>
          <div class="reg-text">${escapeHtml(s.phone)}</div>
        </td>
        <td><span class="badge">${escapeHtml(s.department)}</span></td>
        <td>${escapeHtml(s.year)}</td>
        <td>${escapeHtml(s.gender)}</td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-outline btn-sm" data-action="edit" data-id="${escapeHtml(s.id)}">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${escapeHtml(s.id)}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderAll() {
  renderDashboard();
  renderDirectory();
}

// ==========================================================================
// Validation & CRUD Operations
// ==========================================================================
function validateStudentFields(values, errMap, ignoreId = null) {
  Object.values(errMap).forEach((el) => {
    el.textContent = "";
  });

  let valid = true;

  if (values.name.length < 2) {
    errMap.name.textContent = "Enter a valid student name (min 2 characters).";
    valid = false;
  }

  if (!values.regNo) {
    errMap.regNo.textContent = "Register number is required.";
    valid = false;
  } else {
    const duplicate = students.some(
      (s) => s.regNo.toLowerCase() === values.regNo.toLowerCase() && s.id !== ignoreId
    );
    if (duplicate) {
      errMap.regNo.textContent = "This Register Number already exists.";
      valid = false;
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errMap.email.textContent = "Enter a valid email address.";
    valid = false;
  }

  if (!/^\d{10}$/.test(values.phone.replace(/[\s-]/g, ""))) {
    errMap.phone.textContent = "Enter a valid 10-digit phone number.";
    valid = false;
  }

  if (errMap.dept && !values.department) {
    errMap.dept.textContent = "Select a department.";
    valid = false;
  }

  if (errMap.year && !values.year) {
    errMap.year.textContent = "Select a year.";
    valid = false;
  }

  if (errMap.gender && !values.gender) {
    errMap.gender.textContent = "Select a gender.";
    valid = false;
  }

  return valid;
}

// Add Student
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const values = {
    name: regName.value.trim(),
    regNo: regNumber.value.trim().toUpperCase(),
    email: regEmail.value.trim(),
    phone: regPhone.value.trim(),
    department: regDept.value,
    year: regYear.value,
    gender: regGender.value,
  };

  const errMap = {
    name: document.getElementById("errRegName"),
    regNo: document.getElementById("errRegNumber"),
    email: document.getElementById("errRegEmail"),
    phone: document.getElementById("errRegPhone"),
    dept: document.getElementById("errRegDept"),
    year: document.getElementById("errRegYear"),
    gender: document.getElementById("errRegGender"),
  };

  if (!validateStudentFields(values, errMap)) {
    showToast("Please fix the highlighted errors.", true);
    return;
  }

  students.unshift({
    id: `stu-${Date.now()}`,
    ...values,
    createdAt: Date.now(),
  });

  saveStudents();
  registerForm.reset();
  renderAll();
  switchView("students");
  showToast(`Registered ${values.name} successfully!`);
});

regResetBtn.addEventListener("click", () => {
  ["errRegName", "errRegNumber", "errRegEmail", "errRegPhone", "errRegDept", "errRegYear", "errRegGender"].forEach(
    (id) => {
      document.getElementById(id).textContent = "";
    }
  );
});

// Edit & Delete Actions (Event Delegation)
function handleStudentAction(e) {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;

  const { action, id } = btn.dataset;
  const student = students.find((s) => s.id === id);
  if (!student) return;

  if (action === "edit") {
    editId.value = student.id;
    editName.value = student.name;
    editNumber.value = student.regNo;
    editEmail.value = student.email;
    editPhone.value = student.phone;
    editDept.value = student.department;
    editYear.value = student.year;
    editGender.value = student.gender;
    ["errEditName", "errEditNumber", "errEditEmail", "errEditPhone"].forEach((errId) => {
      document.getElementById(errId).textContent = "";
    });
    editModal.showModal();
    editName.focus();
  } else if (action === "delete") {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name} (${student.regNo})?`
    );
    if (!confirmed) return;

    students = students.filter((s) => s.id !== id);
    saveStudents();
    renderAll();
    showToast(`Deleted ${student.name}`);
  }
}

studentCardsGrid.addEventListener("click", handleStudentAction);
studentTableBody.addEventListener("click", handleStudentAction);

// Save Edited Student
editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const id = editId.value;

  const values = {
    name: editName.value.trim(),
    regNo: editNumber.value.trim().toUpperCase(),
    email: editEmail.value.trim(),
    phone: editPhone.value.trim(),
    department: editDept.value,
    year: editYear.value,
    gender: editGender.value,
  };

  const errMap = {
    name: document.getElementById("errEditName"),
    regNo: document.getElementById("errEditNumber"),
    email: document.getElementById("errEditEmail"),
    phone: document.getElementById("errEditPhone"),
  };

  if (!validateStudentFields(values, errMap, id)) {
    showToast("Please fix the highlighted errors.", true);
    return;
  }

  students = students.map((s) => (s.id === id ? { ...s, ...values } : s));
  saveStudents();
  editModal.close();
  renderAll();
  showToast(`Updated ${values.name}`);
});

closeEditModal.addEventListener("click", () => editModal.close());
cancelEditBtn.addEventListener("click", () => editModal.close());

// ==========================================================================
// Search, Filter & Reset Listeners
// ==========================================================================
globalSearchInput.addEventListener("input", () => {
  dirSearchInput.value = globalSearchInput.value;
  if (globalSearchInput.value.trim()) {
    switchView("students");
  }
  renderDirectory();
});

dirSearchInput.addEventListener("input", () => {
  globalSearchInput.value = dirSearchInput.value;
  renderDirectory();
});

filterDept.addEventListener("change", renderDirectory);
filterYear.addEventListener("change", renderDirectory);

function resetFilters() {
  globalSearchInput.value = "";
  dirSearchInput.value = "";
  filterDept.value = "all";
  filterYear.value = "all";
  renderDirectory();
}

clearFiltersBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);

resetDemoBtn.addEventListener("click", () => {
  if (!window.confirm("Restore the default sample student records?")) return;
  students = structuredClone(SAMPLE_STUDENTS);
  saveStudents();
  resetFilters();
  renderAll();
  showToast("Demo student records restored");
});

function handleStatBarClick(e) {
  const row = e.target.closest("button[data-filter-type]");
  if (!row) return;

  const { filterType, filterValue } = row.dataset;
  resetFilters();
  if (filterType === "dept") {
    filterDept.value = filterValue;
  } else if (filterType === "year") {
    filterYear.value = filterValue;
  }
  switchView("students");
  renderDirectory();
}

deptStatsList.addEventListener("click", handleStatBarClick);
yearStatsList.addEventListener("click", handleStatBarClick);

// Initial Render
renderAll();
