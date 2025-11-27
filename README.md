# 🛡️ Spam-Killer Discord Bot

A smart Discord moderation bot that **automatically detects and deletes scam/spam messages** using a lightweight TensorFlow AI model, while allowing normal links and conversations.

Built with:
- Node.js  
- discord.js v14  
- TensorFlow.js  

---

## 🚀 Features

- ✅ AI-based spam/scam detection  
- ✅ Smart link filtering (does NOT delete all links)  
- ✅ Trusted domain whitelist (ChatGPT, Claude, Gemini, GitHub, YouTube, etc.)  
- ✅ Instantly deletes scam messages  
- ✅ Logs all deleted messages in `#spam-logs`  
- ✅ Auto-creates `spam-logs` channel if it doesn't exist  
- ✅ No database required  
- ✅ Works with modern Node.js (tested on Node 25)

---

## 📁 Project Structure

```
spam-killer/
├── src/
│   ├── bot.js
│   ├── detector.js
│   ├── logger.js
│   ├── config.js
│   └── ml/
│       └── tfModel.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/spam-killer.git
cd spam-killer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add Discord token

Create a file called `.env` in the root folder:

```env
DISCORD_TOKEN=YOUR_DISCORD_BOT_TOKEN
```

⚠️ **Never commit this file to GitHub.**

### 4. Start the bot

```bash
npm start
```

---

## 🤖 Discord Bot Setup

**Required Bot Permissions:**

When inviting the bot, enable:
- ✅ View Channels
- ✅ Read Message History
- ✅ Send Messages
- ✅ Manage Messages
- ✅ Manage Channels

---

## 🧠 Spam Detection Logic

Spam-Killer uses a TensorFlow model that analyzes:
- Scam keywords (free, nitro, claim, giveaway, etc.)
- Suspicious links
- Message urgency style
- Domain trust level

You can change the detection sensitivity inside:

```javascript
// src/config.js
export const SPAM_AI_CONFIG = {
  scoreThreshold: 0.7
};
```

- **Lower value** → More aggressive deletion
- **Higher value** → Safer, fewer deletes

---

## ✅ Safe Links Allowed

The bot allows links from trusted domains, including:
- `https://chat.openai.com`
- `https://claude.ai`
- `https://gemini.google.com`
- `https://copilot.microsoft.com`
- `https://github.com`
- `https://youtube.com`
- `https://discord.com`
- `https://reddit.com`

Untrusted links combined with scam wording will be flagged.

---

## 🛑 Example Spam Messages That WILL Be Deleted

- `Get free nitro now 🔥 http://sketchy-link.ru`
- `Limited time giveaway, claim fast!!!`
- `Click here to get free knife skins`

---

## ✅ Example Safe Messages That WON'T Be Deleted

- `Here's my GitHub repo: https://github.com/username/project`
- `Check this GPT response: https://chat.openai.com/`
- `Watch this: https://youtube.com/watch?v=xxx`

---

## 📌 Important Notes

- Bot ignores messages from other bots.
- Bot cannot delete messages older than 14 days (Discord limitation).
- Bot role must be above regular members.
- Discord may require you to enable **Message Content Intent** in Developer Portal.

---

## 📜 License

MIT License – Use, modify, break, rebuild.