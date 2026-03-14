# 🇮🇳 GovScheme — AI-Powered Government Scheme Tracker

## How to Open in VS Code

1. Open VS Code
2. Go to **File → Open Folder** and select the `govscheme` folder
3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions panel
4. Right-click on `index.html` → **"Open with Live Server"**
5. The website will open at `http://127.0.0.1:5500/index.html`

---

## Project Structure

```
govscheme/
├── index.html          ← Login / Sign Up page
├── pages/
│   └── dashboard.html  ← Main Dashboard (after login)
├── css/
│   ├── auth.css        ← Login page styles
│   └── dashboard.css   ← Dashboard styles
├── js/
│   ├── auth.js         ← Login/Signup logic
│   └── dashboard.js    ← Dashboard logic + AI chatbot
└── README.md
```

---

## Features

### 🔐 Auth Page
- Login with username + password
- Sign Up with full profile (Name, Email, DOB, Phone, Address, Username, Password, Marital Status, Gender, Income, Occupation, State)
- Guest Access mode
- Data stored in browser localStorage

### 📊 Dashboard
- **Dashboard Overview** — Fund distribution stats, bar charts, donut chart, recent scheme updates
- **Registered People** — Table of all signed-up citizens, search, export to CSV, view individual profiles
- **Schemes Available** — 12 real Indian government schemes (PM-KISAN, Ayushman Bharat, PM Mudra Yojana, Beti Bachao, PM Awas Yojana, and more)
- **My Eligibility** — Auto-detects which schemes you qualify for based on profile
- **Notifications** — Latest scheme updates and news
- **My Profile** — Full profile view

### 🤖 AI Chatbot (GovBot)
- Answers questions about all Indian government schemes
- Checks your personal eligibility
- Smart keyword detection
- Quick suggestion buttons

---

## Demo Login

| Username | Password | Role |
|----------|----------|------|
| admin    | admin123 | Admin |
| (Sign Up)| (create) | User |

---

## Tech Stack
- Pure HTML5 + CSS3 + Vanilla JavaScript
- No frameworks or libraries (except Google Fonts + Font Awesome CDN)
- Data stored in localStorage
- No backend required