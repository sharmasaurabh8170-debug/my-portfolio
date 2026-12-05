# Saurabh Sharma — Cinematic 3D Portfolio

A modern, cinematic developer portfolio built with **React, Vite, Three.js, and Framer Motion**.

Designed to showcase my development journey, technical skills, and projects through immersive 3D visuals, smooth animations, and a clean, modular architecture.

## ✨ Features

- Interactive 3D sculpture powered by Three.js and React Three Fiber.
- Smooth entrance animations and scroll-based reveals using Framer Motion.
- Custom cinematic design with charcoal, silver, red, and metallic gold accents.
- Responsive layouts for desktop, tablet, and mobile devices.
- Modular React architecture with independently maintained components and sections.
- Dedicated sections for About, Skills, Projects, Experience, and Contact.
- Animated navigation and scroll progress indicator.
- Custom CSS styling and responsive layouts.
- Reduced-motion support for accessibility.

## 🛠️ Tech Stack

### Frontend

- React 18
- JavaScript
- HTML5
- CSS3

### 3D & Animation

- Three.js
- React Three Fiber
- Drei
- Framer Motion

### Tools & Development

- Vite
- Lucide React
- npm
- Git & GitHub

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd saurabh-sharma-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated production files will be available in the `dist/` directory.

## 📁 Project Structure

```text
src/
│
├── animations/
│   └── useScrollProgress.js
│
├── components/
│   ├── Intro/
│   ├── Navbar/
│   ├── Footer/
│   ├── Reveal.jsx
│   └── Scene3D.jsx
│
├── sections/
│   ├── Hero/
│   ├── About/
│   ├── Skills/
│   ├── Projects/
│   ├── Experience/
│   └── Contact/
│
├── data/
│   └── portfolio.js
│
├── assets/
│
├── styles/
│   ├── global.css
│   ├── variables.css
│   └── responsive.css
│
├── App.jsx
└── main.jsx
```

## 🎨 Customization

Most portfolio content is managed from a central data file:

`src/data/portfolio.js`

Update the following information before publishing:

- Name and professional role.
- Introduction and education details.
- Skills and technologies.
- Project descriptions and technology stacks.
- Live project URLs.
- GitHub repository URLs.
- Email address.
- GitHub and LinkedIn profile links.

You can also add your portrait to `src/assets/` and configure the corresponding image path if needed.

**Note:** Project links are intentionally left blank until the correct URLs are added.

## 🌐 Deployment

This project can be deployed using:

- Vercel
- Netlify
- GitHub Pages

Build the project before deployment:

```bash
npm run build
```

Deploy the generated `dist/` directory according to your hosting provider's instructions.

## 👨‍💻 About Me

I'm Saurabh Sharma, a Bachelor of Computer Applications (BCA) student interested in frontend development and software engineering.

I enjoy learning by building projects, exploring modern technologies, solving problems, and turning ideas into practical digital experiences.

I'm continuously working on strengthening my programming fundamentals and growing as a software developer.

## 📬 Connect

- GitHub: Add your profile URL
- LinkedIn: Add your profile URL
- Email: Add your email address

---

**Built with curiosity, creativity, and code.**

© 2026 Saurabh Sharma. All rights reserved.


## Spatial UI update

This version adds a spatial / glassmorphism visual layer on top of the existing modular React portfolio:
- Ambient depth, translucent surfaces, soft lighting and floating card treatments.
- Project showcase cards retain alternating desktop layouts, full screenshot visibility, live-preview and source-code links.
- Contact section now highlights internship and part-time availability and links to Gmail, LinkedIn and GitHub.
- Responsive spatial layouts are included for tablet and mobile, with reduced-motion and keyboard-focus support.
- Added the missing `portfolio.intro` copy used by the About section.

A resume download was not added because the supplied project archive did not contain a resume file. Add your final PDF under `public/` before wiring a download button.
