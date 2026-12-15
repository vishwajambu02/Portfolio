<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:F5F0E6,50:D2B48C,100:8B5E3C&height=200&section=header&text=Vishwa%20Jambu&fontSize=50&fontColor=3E2723&animation=fadeIn&fontAlignY=36" width="100%" alt="Vishwa Jambu" />

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=8B5E3C&center=true&vCenter=true&width=600&lines=Full-Stack+Web+Developer;B.Tech+CSE+Student+at+Parul+University;Available+for+Internships" alt="Full-Stack Web Developer, B.Tech CSE student, available for internships" />

<br/>

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-Visit-8B5E3C?style=for-the-badge&logo=render&logoColor=white)](https://portfolio-gqcj.onrender.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-6F4E37?style=for-the-badge)](https://www.linkedin.com/in/vishwa-jambu-7a007039b/)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-3E2723?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vishwajambu02)
[![Email](https://img.shields.io/badge/Email-Write-A67B5B?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vishwajambu66@gmail.com)

</div>

---

## 👋 About

I'm a Computer Science & Engineering student at Parul University, Vadodara, with a focus on full-stack web development. I'm looking for a software development internship. This repository holds the source code of my personal portfolio website.

## ✨ Features

- 🎬 Animated splash screen in a beige, brown and cream theme
- ⌨️ Auto-typing role, scroll animations and hover effects
- 📱 Responsive layout with a mobile menu
- 📄 View and download my resume
- 🧩 Skills shown with icons
- 🚀 Projects with screenshots, live demos and source code
- 📊 Admin dashboard screenshots for RepoReview and NewsCore
- 🎓 Education, certifications and achievements
- ✉️ Contact form powered by Web3Forms, with messages delivered to my inbox

## 🛠️ Skills

**Languages**

<img src="https://skillicons.dev/icons?i=js,py,java,c,cpp,html,css" alt="JavaScript, Python, Java, C, C++, HTML, CSS" />

**Frontend and Backend**

<img src="https://skillicons.dev/icons?i=react,tailwind,vite,nodejs,express,flask" alt="React, Tailwind CSS, Vite, Node.js, Express, Flask" />

**Databases, Cloud and Tools**

<img src="https://skillicons.dev/icons?i=postgres,mysql,mongodb,firebase,git,github,vscode,aws" alt="PostgreSQL, MySQL, MongoDB, Firebase, Git, GitHub, VS Code, AWS (Beginner)" />

## 📌 Projects

| Project | Description | Links |
|---|---|---|
| 🔍 **RepoReview** | GitHub repo reviewer, built with Flask, PostgreSQL, the GitHub REST API and the Gemini API. Scores a project out of 100 for recruiters, with a "fix these first" list, email OTP login and an admin dashboard | [Demo](https://reporevieww.onrender.com/) · [Code](https://github.com/vishwajambu02/RepoReview) |
| 📰 **NewsCore** | AI-powered news aggregator, built independently with Flask, PostgreSQL and the Gemini API. Includes AI summaries, email OTP login and an admin dashboard | [Demo](https://newscore-tejh.onrender.com/) · [Code](https://github.com/vishwajambu02/NewsCore) |

More projects are on my [GitHub](https://github.com/vishwajambu02?tab=repositories).

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Website | HTML, CSS, vanilla JavaScript |
| Contact form | [Web3Forms](https://web3forms.com) |
| Hosting | Render (Static Site) |
| Version control | Git and GitHub |

## 📁 Folder Structure

```
Portfolio/
├── index.html
├── resume.pdf
├── css/
│   ├── style.css       # main design and contact form
│   └── projects.css    # projects section
├── js/
│   └── script.js       # animations, menu and contact form
└── images/             # photo, screenshots and skill icons
```

## 💻 Run Locally

```bash
git clone https://github.com/vishwajambu02/Portfolio.git
cd Portfolio
```

Then open `index.html` in your browser.

> The contact form will not send messages locally, because the Web3Forms key is only injected during the Render build. To test it, temporarily replace `__WEB3FORMS_KEY__` in `index.html` with your own key, and do not commit it.

## 🌐 Deployment

Hosted as a **Static Site** on Render.

The contact form uses Web3Forms. The access key is stored as a Render environment variable named `WEB3FORMS_KEY` and is injected into `index.html` at build time, replacing the `__WEB3FORMS_KEY__` placeholder. Build command on Render:

```bash
find . -name "index.html" -not -path "./node_modules/*" -exec sed -i "s/__WEB3FORMS_KEY__/$WEB3FORMS_KEY/g" {} +
```

Publish directory: `.`

## 📬 Contact

Have an internship or a project in mind? Use the contact form on the [live portfolio](https://portfolio-gqcj.onrender.com) or email me at [vishwajambu66@gmail.com](mailto:vishwajambu66@gmail.com).

<div align="center">

⭐ If you like this portfolio, consider giving it a star!

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8B5E3C,50:D2B48C,100:F5F0E6&height=110&section=footer" width="100%" alt="" />

</div>
