# 🤖 Gemini Auto Reply Bot

An AI-powered auto-reply bot that monitors messages from a specific contact and automatically responds using **Google Gemini**, **Playwright**, and **Node.js**.

---

## ✨ Features

- 🔍 Detects messages from a specific contact  
- 🤖 Generates intelligent replies using Google Gemini  
- 🧠 Context-aware responses  
- 🌐 Browser automation using Playwright  
- ⚡ Built with Node.js  
- 🔒 Works for personal automation use cases  

---

## 🛠 Tech Stack

- **Node.js** – Backend server  
- **Playwright** – Browser automation  
- **Google Gemini API** – AI message generation  

---

## 📌 How It Works

1. Playwright monitors the chat interface https://web.whatsapp.com
2. When a message arrives from the target contact:
   - The message is extracted.  
3. The message is sent to **Gemini API**.  
4. Gemini generates a reply.  
5. Playwright sends the reply automatically.  
