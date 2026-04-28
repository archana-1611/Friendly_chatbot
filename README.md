# ✨ Aura AI - Your Friendly Virtual Assistant ✨

Welcome to **Aura AI**, a modern, sleek, and incredibly polite AI chatbot web application. Aura is designed to hold smart, conversational dialogues while brightening up your day with positive energy. 

---

## 🎨 Premium Features
- **🔮 Immersive Glassmorphic UI**: Experience a state-of-the-art dashboard wrapped in rich gradients, shadows, and glass panels.
- **🌓 Theme Control**: Comfortably switch between **Light Mode** and a curated deep blue **Dark Mode**.
- **🧬 Ambient Backdrop**: Animated floating vector shapes continuously interact in the background.
- **💡 Real-Time Connection**: Powered by high-efficiency LLMs directly streaming messages with native typing simulations.

---

## 🛠️ Technical Architecture
Built using pure aesthetic front-end components alongside heavy lifting optimizations:
- **Frontend Engine**: HTML5, Custom CSS variables, Vanilla JS (Modules).
- **Build Wrapper**: Vite Dev Server (Client-side hydration).
- **Engine Brain**: Google Gemini API REST endpoints.

---

## 🚀 Step-by-Step Setup Guide

### 1. Install the Dependencies
Ensure that you have Node.js installed on your device. Navigate to your root project folder and fetch the required tooling:
```bash
npm install
```

### 2. Provide the Security Tokens
Look for a hidden `.env` file created directly inside the base path. Replace the variables using your proprietary dashboard key:
```env
VITE_GEMINI_API_KEY=AIzaSyYourPersonalStringHere
```

### 3. Kick Off the Application
Initiate execution to generate temporary localhost paths securely:
```bash
npm run dev
```

> [!IMPORTANT]
> **Quota Rate Limits warning:** 
> 🚨 Currently the application routes toward the experimental **`gemini-2.5-flash`** API. Standard free allocations only support up to **20 prompts per day**. If conversations freeze into 429 errors, rewrite endpoints targeting `"gemini-1.5-flash"`.

---
*Enjoy connecting dynamically! ❤️*
