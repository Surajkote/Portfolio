# Suraj S Kote — Personal Portfolio

A production-ready personal portfolio website built with **React + Vite**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Tech Stack

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion (scroll, entrance, card expand)
- **Icons**: Lucide React
- **Fonts**: Space Grotesk (headings) + Inter (body) via Google Fonts
- **Chatbot**: Groq API (llama3-70b-8192) via Vercel serverless proxy
- **Deployment**: Vercel

## 📁 Project Structure

```
/
├── api/
│   └── chat.js              # Vercel serverless function (Groq proxy)
├── public/
│   ├── favicon.svg
│   └── suraj.jpg            # ← Place your profile photo here
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ChatBubble.jsx
│   │   └── ScrollProgress.jsx
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Chatbot.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── vercel.json
├── tailwind.config.js
└── vite.config.js
```

## ⚡ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your profile photo

Place your photo at:
```
public/suraj.jpg
```

### 3. Set up environment variables

```bash
cp .env.example .env
# Edit .env and add your GROQ_API_KEY
```

### 4. Run locally

```bash
npm run dev
```

The chatbot's `/api/chat` route is a Vercel serverless function. Locally, you can test it via:
- `vercel dev` (requires Vercel CLI) — recommended for full chatbot functionality
- Or run without chatbot and deploy to Vercel for full functionality

## 🌐 Deploying to Vercel

1. Push to GitHub
2. Import repo in Vercel dashboard
3. Add `GROQ_API_KEY` to Vercel Environment Variables
4. Deploy — all routes configured in `vercel.json`

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Your Groq API key from [console.groq.com](https://console.groq.com) |

## 🎨 Design System

- **Background**: `#0D0D0D`
- **Surface**: `#1A1A2E`
- **Primary**: `#6366F1` (Indigo 500)
- **Secondary**: `#22D3EE` (Cyan 400)
- **Typography**: Space Grotesk (headings) + Inter (body)

## 📞 Contact

- Email: surajkote2020@gmail.com
- LinkedIn: [suraj-s-kote-73ba51369](https://www.linkedin.com/in/suraj-s-kote-73ba51369/)
- Phone: +91 90199 99084
