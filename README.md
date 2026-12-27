# EduPortal — Student Management Portal

A responsive, framework-free **Student Management Portal** built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for the **DecodeLabs Full Stack Development Internship — Project 1**.

---

## 1. Project Overview

**EduPortal** is a single-page college administration dashboard designed to manage student enrollment and academic records without any frontend frameworks or backend dependencies. It focuses on semantic HTML5 structure, mobile-first responsive CSS3 architecture, accessible controls, and client-side data persistence using `localStorage`.

---

## 2. Features

### Administration Dashboard
- **Live KPI Cards:** Displays **Total Students**, **Departments**, **Final Year (4th Yr)** count, and **First Year (1st Yr)** count.
- **Department Statistics:** Visual progress bars showing student counts and percentages across `CSE`, `IT`, `AI&DS`, `ECE`, `MECH`, and `CIVIL`. Clicking any department bar opens the Student Directory filtered to that department.
- **Year-Wise Statistics:** Visual breakdown across `1st Year`, `2nd Year`, `3rd Year`, and `4th Year`. Clicking any year bar filters the Student Directory to that academic year.
- **Recently Added Students:** Displays the 5 most recently registered students with a quick **View All** button.

### Student Directory & Management (CRUD)
- **View All Records:** Displays container-queried student cards on mobile devices and a full data table on tablet and desktop screens.
- **Search & Filter:** Live search by **Student Name** or **Register Number** (from both the top global search bar and the directory search input), plus **Department** and **Year** dropdown filters and a **Reset** button.
- **Edit Student:** Opens an accessible `<dialog>` modal pre-filled with the student's details, validates changes, and saves updates immediately.
- **Delete Student:** Prompts for confirmation (`window.confirm`) before removing a record.
- **Reset Demo Data:** Restores the 6 built-in sample student records after confirmation.

### Student Registration Form
- Captures **Student Name**, **Register Number**, **Email**, **Phone Number**, **Department**, **Year**, and **Gender**.
- Validates required fields, minimum name length, unique Register Number, valid email format, and 10-digit phone numbers.
- Displays inline field-level error messages and toast notifications for success/error feedback.

---

## 3. Technologies Used

- **HTML5:** Semantic landmarks (`<aside>`, `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dialog>`), skip-to-content link, and ARIA attributes.
- **CSS3:** CSS Grid, Flexbox, Container Queries (`@container`), `clamp()` fluid typography, CSS custom properties, and mobile-first media queries.
- **Vanilla JavaScript (ES6+):** DOM manipulation, event delegation, form validation, filtering, and `localStorage` persistence.
- **Typography & Palette:** `Montserrat` (weights `600`, `700`) and `Roboto` (weight `400`) via Google Fonts; **Mocha Mousse** (`#A5856F`), **Ethereal Blue** (`#A0D4E0`), and **Moonlit Grey** (`#F2F0EA`).

---

## 4. Project Folder Structure

```text
Decode-Labs-Project-1/
├── screenshots/            # Folder for portal screenshots
│   └── README.md           # Instructions for adding screenshots
├── index.html              # Semantic HTML5 structure, views, forms, and edit modal
├── style.css               # Mobile-first CSS3, Grid/Flexbox, Container Queries, and theme
├── script.js               # CRUD logic, validation, search/filter, and localStorage
└── README.md               # Project documentation
```

---

## 5. How to Download and Run

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/Rahesh-2007/Decode-Labs-Project-1.git
   cd Decode-Labs-Project-1
   ```
2. **Run locally:**
   - Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, or Safari), **or**
   - Use a local static server such as VS Code **Live Server**.

No build tools, package managers, or backend servers are required.

---

## 6. Responsive Design Details

- **Mobile-First Base (`< 768px`):** Single-column layout, collapsible off-canvas sidebar drawer (with backdrop and `Escape` key support), and container-queried student cards (`@container directory (min-width: 540px)`).
- **Tablet (`min-width: 768px`):** 4-column KPI grid, 2-column statistics layout, 2-column form grid, and switches the Student Directory from cards to a responsive data table.
- **Desktop (`min-width: 1024px`):** Fixed/sticky 260px administration sidebar alongside the main workspace.
- **Fluid Typography:** Uses CSS `clamp()` for body text, headings, KPI values, and subtitles.

---

## 7. `localStorage` Functionality

- Student records are stored in the browser under the `localStorage` key `decodelabs_eduportal_students_v1`.
- On first load (when no saved data exists), the app initializes with 6 realistic sample student records.
- Every **Add**, **Edit**, **Delete**, and **Reset Demo Data** action updates `localStorage` automatically so records persist across page reloads.

---

## 8. Screenshots

Add screenshots of the portal to the `screenshots/` folder using the filenames below:

1. Open `index.html` in your browser.
2. Capture screenshots for:
   - **Dashboard:** Save as `screenshots/dashboard.png`
   - **Student Directory:** Save as `screenshots/student-directory.png`
   - **Student Registration Form:** Save as `screenshots/registration.png`
3. Once saved, uncomment the image tags below in `README.md` to display them on GitHub:

```markdown
![Dashboard View](screenshots/dashboard.png)
![Student Directory View](screenshots/student-directory.png)
![Student Registration Form](screenshots/registration.png)
```

---

## 9. Internship Project Information

- **Organization:** DecodeLabs
- **Program:** Full Stack Development Industrial Training (Batch 2026)
- **Project:** Project 1 — Responsive Frontend Interface (Fundamentals: HTML5, CSS3, Vanilla JS)
