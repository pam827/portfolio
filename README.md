# Okun Pamilerin — Portfolio Website

A modern, responsive portfolio website built with React + Vite.

## 🎨 Design
- **Color Palette**: Deep Navy + Electric Amber (dark mode default)
- **Fonts**: Syne (display) + DM Sans (body)
- **Theme**: Dark/Light toggle
- **Unique Tagline**: "From Idea to Live Website — I Make It Happen."

## 🚀 Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5174**

## 📁 Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Hero/        # Landing hero section
│   │   ├── About/       # About me section
│   │   ├── Skills/      # Skills with progress bars
│   │   ├── Projects/    # Project showcase
│   │   ├── Services/    # Services offered
│   │   ├── Contact/     # Contact form
│   │   ├── Footer/      # Footer
│   │   └── shared/      # Navbar
│   ├── context/         # Theme context
│   ├── App.jsx
│   └── main.jsx
└── backend/
    └── contact.php      # PHP contact form handler
```

## ✏️ How to Customize

### Update your info:
- **Hero**: `src/components/Hero/Hero.jsx` — update stats
- **About**: `src/components/About/About.jsx` — add your photo, update bio
- **Projects**: `src/components/Projects/Projects.jsx` — update GitHub links
- **Contact**: `src/components/Contact/Contact.jsx` — update email & social links
- **Footer**: `src/components/Footer/Footer.jsx`

### Add your photo:
In `About.jsx`, replace the emoji placeholder with:
```jsx
<img src="/your-photo.jpg" alt="Pamilerin" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '24px' }} />
```
Put your photo in the `public/` folder.

### Connect contact form:
1. Put `backend/contact.php` on your server
2. Update the fetch URL in `Contact.jsx` to point to your PHP file
3. Update the email address in `contact.php`

## 🎯 Unique Tagline
**"From Idea to Live Website — I Make It Happen."**

## 💡 Design Variations
1. **Current** — Deep navy dark theme with amber accents (premium/agency feel)
2. **Alternative 1** — Pure black with neon green accents (hacker/tech feel)
3. **Alternative 2** — Off-white cream with dark charcoal (editorial/clean feel)

## 📈 Tips to Get Clients in Lagos
1. Share your portfolio on LinkedIn with Nigerian dev communities
2. Join Lagos tech WhatsApp/Telegram groups
3. Post your projects on Twitter/X with #LagosTech #NigerianDev
4. Add portfolio link to your GitHub bio
5. List on Nigerian freelance platforms (Workpay, Findwork.ng)
