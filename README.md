# 🌿 Herbgiya Plant Management System

## Complete React Application with Full Source Code

A comprehensive, production-ready plant management system built with React, featuring user authentication, plant database management, community moderation with AI analysis, and administrative controls.

---

## 📁 Project Structure

```
herbgiya-complete/
│
├── src/
│   ├── components/
│   │   ├── Login.jsx                 ← Login page component
│   │   ├── Login.css                 ← Login page styles
│   │   ├── Layout.jsx                ← Main layout with sidebar
│   │   ├── Layout.css                ← Layout styles
│   │   ├── Dashboard.jsx             ← Dashboard with statistics
│   │   ├── Dashboard.css             ← Dashboard styles
│   │   ├── PlantManagement.jsx       ← Plant CRUD operations
│   │   ├── PlantManagement.css       ← Plant management styles
│   │   ├── CommunityMonitor.jsx      ← AI moderation system
│   │   ├── CommunityMonitor.css      ← Community monitor styles
│   │   ├── UserManagement.jsx        ← User administration
│   │   ├── UserManagement.css        ← User management styles
│   │   ├── EditPlant.jsx             ← Plant editor form
│   │   └── EditPlant.css             ← Edit plant styles
│   │
│   ├── App.jsx                       ← Main app with routing
│   ├── App.css                       ← App-specific styles
│   ├── main.jsx                      ← React entry point
│   └── index.css                     ← Global styles & variables
│
├── public/                           ← Static assets folder
├── index.html                        ← HTML template
├── package.json                      ← Dependencies & scripts
├── vite.config.js                    ← Vite configuration
└── README.md                         ← This file
```

---

## ✨ Features

### 🔐 **Authentication System**
- Beautiful login interface with split-screen design
- Form validation
- Session management
- "Remember me" functionality

### 📊 **Dashboard**
- Real-time statistics cards
- Recent scans table with verification status
- Activity feed showing system events
- Top identified plants weekly rankings
- Responsive data tables

### 🌿 **Plant Management**
- Complete CRUD operations
- Search and filter functionality
- Plant database with scientific names
- Quick edit and delete actions

### 👥 **Community Monitor**
- AI-powered content moderation
- Automatic flagging system
- Risk scoring (Low, Medium, High)
- Detection categories:
  - Toxicity & aggressive language
  - Misinformation & false claims
  - Commercial content & spam
  - Policy violations
- Admin actions: Approve, Edit, Reject

### 👤 **User Management**
- User listing with status tracking
- Search functionality
- User profile management
- Quick actions (Edit/Delete)

### ✏️ **Plant Information Editor**
- Comprehensive plant data forms
- Medical uses and benefits
- Preparation methods with steps
- Dosage recommendations
- Safety warnings
- Image upload interface

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation Steps

1. **Download the project files**
   - Extract all files to a folder called `herbgiya-complete`

2. **Open Terminal/Command Prompt in the project folder**
   - **Windows**: Open folder → Click address bar → Type `cmd` → Press Enter
   - **Mac**: Open folder → Right-click (with Option) → Services → New Terminal at Folder

3. **Install dependencies**
   ```bash
   npm install
   ```
   Wait 2-5 minutes while packages download (you'll see lots of text)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Browser should automatically open to `http://localhost:3000`
   - Or manually navigate to: `http://localhost:3000`

6. **Login**
   - Enter any email and password
   - Click "Login" to access the dashboard

---

## 📝 Available Scripts

```bash
# Start development server (Hot reload enabled)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Stop the server
Press Ctrl + C in terminal
```

---

## 🎨 Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI library |
| React Router | 6.20.0 | Client-side routing |
| Vite | 5.0.8 | Build tool & dev server |
| CSS3 | - | Styling |
| Google Fonts | - | Typography (Outfit, DM Serif Display) |

---

## 🎯 Application Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/login` | Login | Authentication page |
| `/dashboard` | Dashboard | Main dashboard with statistics |
| `/plant-management` | PlantManagement | Manage plant database |
| `/community-monitor` | CommunityMonitor | Review flagged posts |
| `/user-management` | UserManagement | Manage users |
| `/edit-plant/:id` | EditPlant | Edit plant information |

---

## 🎨 Design System

### Color Palette
```css
Primary Green:    #2d5f3f
Primary Dark:     #1e4029
Primary Light:    #3a7d51
Accent Green:     #48c774
Success:          #10b981
Warning:          #f59e0b
Danger:           #ef4444
Info:             #3b82f6
```

### Typography
- **Headings**: Outfit (600-700 weight)
- **Body**: Outfit (400-500 weight)
- **Branding**: DM Serif Display

### Design Principles
- Natural botanical theme
- Clean, modern interface
- Smooth animations and transitions
- Mobile-first responsive design
- High contrast for accessibility

---

## 📱 Responsive Breakpoints

```css
Desktop:  > 968px   (Full sidebar, multi-column grids)
Tablet:   ≤ 968px   (Horizontal sidebar, adjusted grids)
Mobile:   ≤ 480px   (Icon-only nav, single column)
```

---

## 🔧 Customization Guide

### Change Colors

Edit `src/index.css` - look for the `:root` section:

```css
:root {
  --color-primary: #2d5f3f;     /* Change main color */
  --color-accent: #48c774;      /* Change accent color */
  /* ... more variables */
}
```

### Change Text Content

Each component has its own `.jsx` file with all text content:

- Login text → `src/components/Login.jsx`
- Dashboard stats → `src/components/Dashboard.jsx`
- Navigation labels → `src/components/Layout.jsx`

### Modify Styles

Each component has its own `.css` file:

- Login styles → `src/components/Login.css`
- Dashboard styles → `src/components/Dashboard.css`
- Global styles → `src/index.css`

### Add New Pages

1. Create new component files in `src/components/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Layout.jsx`

---

## 🐛 Troubleshooting

### "npm is not recognized"
- Node.js not installed or not in PATH
- **Fix**: Install Node.js from nodejs.org and restart terminal

### "Cannot find module"
- Dependencies not installed
- **Fix**: Run `npm install` in project folder

### "Port 3000 already in use"
- Another app is using port 3000
- **Fix**: Change port in `vite.config.js` to 3001, or close other apps

### Blank white page
- JavaScript error preventing load
- **Fix**: Press F12 → Check Console tab for errors

### Changes not appearing
- File not saved or hot reload failed
- **Fix**: Save file (Ctrl+S), refresh browser (Ctrl+R)

See `TROUBLESHOOTING.md` for complete troubleshooting guide.

---

## 📦 Build for Production

1. **Create production build:**
   ```bash
   npm run build
   ```

2. **Find optimized files:**
   - Look in the `dist/` folder
   - All files are minified and optimized

3. **Deploy:**
   - Upload `dist/` folder contents to your hosting service
   - Recommended hosts: Vercel, Netlify, GitHub Pages

---

## 🌐 Deployment Options

### Vercel (Recommended)
1. Sign up at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Deploy automatically on every push

### Netlify
1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop your `dist/` folder
3. Site goes live instantly

### GitHub Pages
1. Run `npm run build`
2. Push `dist/` contents to `gh-pages` branch
3. Enable GitHub Pages in repository settings

---

## 📚 Learning Resources

- **React Documentation**: https://react.dev/learn
- **React Router Guide**: https://reactrouter.com/
- **Vite Guide**: https://vitejs.dev/guide/
- **CSS Tricks**: https://css-tricks.com/
- **MDN Web Docs**: https://developer.mozilla.org/

---

## 🎓 Understanding the Code

### Component Structure
Each component follows this pattern:
```jsx
import React, { useState } from 'react';
import './ComponentName.css';

const ComponentName = () => {
  // State management
  const [data, setData] = useState([]);
  
  // Functions
  const handleAction = () => {
    // Logic here
  };
  
  // Render
  return (
    <div className="component-name">
      {/* JSX content */}
    </div>
  );
};

export default ComponentName;
```

### Routing Flow
1. User visits URL
2. Router in `App.jsx` checks authentication
3. If authenticated → Show Layout + requested page
4. If not authenticated → Redirect to Login

### State Management
- Authentication state in `App.jsx`
- Component-specific state in each component
- Props passed from parent to child components

---

## 🔐 Security Notes

**Important**: This is a demo application with simulated authentication.

For production use, you need to:
- [ ] Connect to a real backend API
- [ ] Implement secure authentication (JWT, OAuth)
- [ ] Add input validation and sanitization
- [ ] Implement HTTPS
- [ ] Add CSRF protection
- [ ] Secure API endpoints
- [ ] Implement proper session management

---

## 🆘 Getting Help

1. **Check the guides:**
   - `QUICK-START.md` - Fast setup checklist
   - `SETUP-GUIDE.md` - Detailed step-by-step guide
   - `TROUBLESHOOTING.md` - Common problems & solutions

2. **Search online:**
   - Stack Overflow: https://stackoverflow.com/questions/tagged/react
   - React Discord: https://discord.gg/react

3. **Check browser console:**
   - Press F12
   - Look for error messages
   - They usually tell you exactly what's wrong

---

## 📄 License

This project is created for educational and demonstration purposes.

---

## 🙏 Credits

- **Design**: Inspired by modern botanical applications
- **Icons**: Hand-coded SVG icons
- **Fonts**: Google Fonts (Outfit, DM Serif Display)
- **Built with**: React, Vite, React Router

---

## ✅ Checklist for New Users

- [ ] Downloaded and extracted all files
- [ ] Installed Node.js (v18+)
- [ ] Opened terminal in project folder
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] Opened browser to localhost:3000
- [ ] Logged in successfully
- [ ] Explored all pages

---

## 🎉 You're All Set!

The application is now running on your computer. Explore the code, make changes, and learn!

**Need help?** Check the troubleshooting guide or open an issue.

**Happy coding!** 🌿

---

Last updated: February 2026
