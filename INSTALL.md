# 🚀 INSTALLATION INSTRUCTIONS

## Complete Step-by-Step Guide to Run Herbgiya

Follow these steps **in order**. Each step must be completed before moving to the next.

---

## ⚠️ BEFORE YOU START

**You will need:**
- A computer (Windows, Mac, or Linux)
- Internet connection
- 500MB free disk space
- 15-20 minutes

**You do NOT need:**
- Programming knowledge
- Database setup
- Server configuration

---

## STEP 1: Install Node.js

### Why?
Node.js allows you to run JavaScript applications on your computer.

### How to Install:

#### Windows Users:

1. Open your web browser
2. Go to: **https://nodejs.org/**
3. You'll see two big green buttons
4. Click the **LEFT button** (it says "LTS" - Recommended)
5. Download will start (file is about 30MB)
6. Once downloaded, **double-click the file**
7. Click **Next** → **Next** → **Next** → **Install**
8. Wait for installation (2-3 minutes)
9. Click **Finish**
10. **Restart your computer** (important!)

#### Mac Users:

1. Open your web browser
2. Go to: **https://nodejs.org/**
3. Click the **LTS** button (left side)
4. Download will start (file is about 30MB)
5. Once downloaded, **double-click the .pkg file**
6. Follow the installer
7. Enter your Mac password when asked
8. Click **Install**
9. Wait for installation (2-3 minutes)
10. Click **Close**

### ✅ Verify Installation:

**Windows:**
1. Press `Windows Key + R`
2. Type: `cmd`
3. Press Enter
4. In the black window, type: `node --version`
5. Press Enter
6. You should see something like: `v20.11.0`

**Mac:**
1. Press `Command + Space`
2. Type: `terminal`
3. Press Enter
4. Type: `node --version`
5. Press Enter
6. You should see something like: `v20.11.0`

**✅ If you see a version number, SUCCESS! Move to Step 2.**
**❌ If you see "not recognized" or "command not found", restart your computer and try again.**

---

## STEP 2: Get the Project Files

### Option A: Download as ZIP (Easier)

1. All the project files should be in a folder
2. Create a new folder on your **Desktop**
3. Name it: `herbgiya-app`
4. Copy ALL files into this folder
5. Make sure you have:
   - `package.json`
   - `index.html`
   - `vite.config.js`
   - A folder called `src` with many files inside

### ✅ Your folder should look like this:

```
herbgiya-app/
├── src/
│   ├── components/
│   │   └── (many .jsx and .css files)
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── index.html
├── vite.config.js
└── README.md
```

---

## STEP 3: Open Terminal in Your Project Folder

This is where most people get stuck. Follow carefully:

### Windows Method 1 (EASIEST):

1. Open **File Explorer**
2. Navigate to your `herbgiya-app` folder on Desktop
3. Click in the **address bar** at the top (where it shows the path)
4. Type: `cmd`
5. Press **Enter**
6. A black window appears - this is Command Prompt ✅

### Windows Method 2:

1. Press `Windows Key + R`
2. Type: `cmd`
3. Press Enter
4. Type: `cd Desktop\herbgiya-app`
5. Press Enter

### Mac Method 1 (EASIEST):

1. Open **Finder**
2. Navigate to your `herbgiya-app` folder on Desktop
3. Right-click the folder
4. Hold down the **Option key** (Alt)
5. Click "**Copy "herbgiya-app" as Pathname**"
6. Press `Command + Space`
7. Type: `terminal`
8. Press Enter
9. Type: `cd ` (with a space after cd)
10. Press `Command + V` to paste
11. Press Enter ✅

### ✅ How to know you're in the right place:

Type this command:
- **Windows**: `dir`
- **Mac**: `ls`

Press Enter.

You should see a list that includes:
- package.json
- index.html
- src

**✅ If you see these files, SUCCESS! Move to Step 4.**
**❌ If you don't see these files, you're in the wrong folder. Go back and try again.**

---

## STEP 4: Install Project Dependencies

### What is this?
Your project needs some extra tools (React, Router, etc.). This command downloads them.

### How to do it:

1. Make sure you're still in the Terminal/Command Prompt from Step 3
2. Type **exactly**: `npm install`
3. Press **Enter**
4. **Wait** (this takes 2-5 minutes)

### What you'll see:

```
npm install
# Lots of text scrolling...
# Lines with "added", "packages", etc.
# Finally stops at a blinking cursor
```

### ✅ Success looks like:

```
added 234 packages, and audited 235 packages in 45s
```

**You might see some warnings in yellow - THAT'S OKAY, ignore them.**

**✅ If you see "added X packages", SUCCESS! Move to Step 5.**

### ❌ Common Problems:

**Problem**: "npm is not recognized"
**Solution**: Node.js not installed. Go back to Step 1.

**Problem**: "EACCES" or "permission denied" (Mac)
**Solution**: Type: `sudo npm install` and enter your Mac password

**Problem**: Takes forever / stuck
**Solution**: Press Ctrl+C to cancel, then try again. Check your internet connection.

---

## STEP 5: Run the Application

### This is the moment of truth!

1. Make sure you're still in the Terminal/Command Prompt
2. Type **exactly**: `npm run dev`
3. Press **Enter**
4. **Wait 5-10 seconds**

### What you'll see:

```
VITE v5.0.8  ready in 523 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### ✅ Success!

Your browser should **automatically open** to the login page!

**If browser doesn't open automatically:**
1. Open your browser manually
2. Type in address bar: `localhost:3000`
3. Press Enter

### 🎉 YOU SHOULD NOW SEE THE LOGIN PAGE!

---

## STEP 6: Use the Application

### Login:

1. Enter **any email** (example: `admin@herbgiya.com`)
2. Enter **any password** (example: `password123`)
3. Click **Login**
4. You'll be taken to the Dashboard ✅

### Explore:

Use the sidebar on the left to navigate:
- **Dashboard** - See statistics and activity
- **User** - Manage users
- **Community Monitor** - Review flagged posts
- **Plant Management** - Manage plant database

### Stop the Application:

When you're done:
1. Go back to the Terminal/Command Prompt
2. Press: `Ctrl + C`
3. Type: `Y` if asked
4. The application stops

### Start Again Later:

1. Open Terminal in your project folder (Step 3)
2. Type: `npm run dev`
3. Press Enter
4. Done!

---

## 📸 VISUAL CHECKLIST

```
✅ Node.js installed          → Can run: node --version
✅ Files in correct folder    → Can see: package.json when you type dir/ls
✅ Dependencies installed     → Ran: npm install successfully
✅ App running               → Ran: npm run dev
✅ Browser shows login page  → Can see: "Welcome back!"
```

---

## 🆘 EMERGENCY TROUBLESHOOTING

### Nothing works?

**Nuclear Option - Start Fresh:**

1. Delete the entire `herbgiya-app` folder
2. Create a new empty folder on Desktop: `herbgiya-app`
3. Copy ALL files again
4. Start from Step 3

### Still stuck?

1. **Copy the error message** you're seeing
2. **Search Google**: "react vite [your error]"
3. Someone has definitely had the same problem!

---

## 🎓 YOU DID IT!

If you made it here and see the login page, **CONGRATULATIONS!** 🎉

You now have a fully functioning React application running on your computer!

### What's Next?

- Explore all the pages
- Try editing some text in the code files
- Read the `README.md` for more information
- Check `TROUBLESHOOTING.md` if you have issues

### Tips for Success:

1. **Always save files** before testing (Ctrl+S or Command+S)
2. **Keep Terminal open** while using the app
3. **Watch Terminal** for error messages
4. **Use browser DevTools** (F12) to see errors
5. **Make small changes** and test frequently

---

## 🚀 Quick Reference

```bash
# One-time setup
npm install

# Start app (every time you want to use it)
npm run dev

# Stop app
Ctrl + C

# Navigate to project folder (Windows)
cd Desktop\herbgiya-app

# Navigate to project folder (Mac)
cd Desktop/herbgiya-app

# Check Node version
node --version

# List files in current folder
dir        # Windows
ls         # Mac/Linux
```

---

## ✅ Final Checklist

Before asking for help, make sure:

- [ ] Node.js is installed (run `node --version`)
- [ ] You're in the correct folder (can see package.json)
- [ ] You ran `npm install` successfully
- [ ] No other app is using port 3000
- [ ] You saved all files
- [ ] You restarted Terminal after installing Node.js

---

**Remember: Every developer started exactly where you are now. You've got this!** 💪

---

Need more help? Check the other guide files:
- `QUICK-START.md` - Quick checklist
- `SETUP-GUIDE.md` - Detailed explanations
- `TROUBLESHOOTING.md` - Common problems and solutions
- `README.md` - Full documentation
